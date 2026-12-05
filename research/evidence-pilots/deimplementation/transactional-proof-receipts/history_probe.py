"""Selected five-event histories in disposable real rollback-journal databases."""
import json
import tempfile
from pathlib import Path
from model import (fixture, initialize, read, submit, fence, request, require,
                   rejected, connect, encode, digest, MAX_EVENTS)


def copy_db(source, target):
    with connect(source) as a, connect(target) as b:
        a.backup(b)


def token(state):
    return state[0], state[3]


def build(path, d, g, n, pattern, steps):
    initialize(path,d,g)
    snapshots=[read(path,d,g)]
    for i in range(steps):
        s=snapshots[-1]
        if pattern & (1<<i):
            fence(path,d,g,anchor=token(s))
        else:
            revision=s[2]['revision']
            wire=request(d,{**n,'revision':revision+1},f'op-{i}',s[1],revision)
            require(submit(path,d,g,wire,anchor=token(s))=='committed','publication')
        snapshots.append(read(path,d,g,token(s)))
    return snapshots


def run():
    counts=dict(histories=0,events=0,prefix_checks=0,backup_reads=0,rollback_reads=0,
                rollback_writes=0,rollback_fences=0,fork_reads=0,fork_writes=0,
                fork_fences=0,receipt_replays=0,integrity=0,malformed_anchors=0,
                mutations=0)
    for seed in range(1,3):
        d,g,n=fixture(seed)
        for pattern in (0, 5, 21, 31):
            with tempfile.TemporaryDirectory() as td:
                p=str(Path(td)/'current'); states=build(p,d,g,n,pattern,5)
                counts['histories']+=1; counts['events']+=5
                for s in states:
                    require(read(p,d,g,token(s))==states[-1],'anchored continuation'); counts['prefix_checks']+=1
                old=str(Path(td)/'old'); older=build(old,d,g,n,pattern,2)[-1]
                copy=str(Path(td)/'backup'); copy_db(old,copy)
                require(read(copy,d,g,token(older))==older,'backup'); counts['backup_reads']+=1
                A=token(states[-1]); rev=older[2]['revision']; w=request(d,{**n,'revision':rev+1},'new-op',older[1],rev)
                require(rejected(lambda:read(copy,d,g,A)),'rollback read'); counts['rollback_reads']+=1
                require(rejected(lambda:submit(copy,d,g,w,anchor=A)),'rollback write'); counts['rollback_writes']+=1
                require(rejected(lambda:fence(copy,d,g,anchor=A)),'rollback fence'); counts['rollback_fences']+=1
                require(read(copy,d,g,token(older))==older,'rollback mutation')
                alt=str(Path(td)/'fork'); other=build(alt,d,g,n,pattern^1,5)[-1]
                require(other[0]==states[-1][0] and other[3]!=states[-1][3],'fork setup')
                A=token(states[1]); rev=other[2]['revision']; w=request(d,{**n,'revision':rev+1},'new-op',other[1],rev)
                require(rejected(lambda:read(alt,d,g,A)),'fork read'); counts['fork_reads']+=1
                require(rejected(lambda:submit(alt,d,g,w,anchor=A)),'fork write'); counts['fork_writes']+=1
                require(rejected(lambda:fence(alt,d,g,anchor=A)),'fork fence'); counts['fork_fences']+=1
                require(read(alt,d,g,token(other))==other,'fork mutation')
                for _,(wire,_) in states[-1][4].items():
                    require(submit(p,d,g,wire,anchor=token(states[-1]))=='historical','historical receipt')
                    counts['receipt_replays']+=1
                require(read(p,d,g,token(states[-1]))==states[-1],'replay mutated head')
                with connect(p) as db:
                    require(db.execute('PRAGMA integrity_check').fetchone()[0]=='ok','integrity'); counts['integrity']+=1
        with tempfile.TemporaryDirectory() as td:
            p=str(Path(td)/'current'); states=build(p,d,g,n,0,3); A=token(states[-1])
            for bad in ((-1,A[1]), (0,'bad'), (True,A[1]), (MAX_EVENTS+1,A[1]), (), [A[0],A[1]]):
                require(rejected(lambda:read(p,d,g,bad)),'anchor shape'); counts['malformed_anchors']+=1
            for sql,args in (
                ('DELETE FROM receipts WHERE op=?',('op-0',)),
                ('UPDATE head SET epoch=epoch+1',()),
                ('UPDATE head SET hash=?',('0'*64,)),
                ('UPDATE events SET hash=? WHERE seq=1',('0'*64,)),
                ('UPDATE events SET body=? WHERE seq=2',(encode({'kind':'fence'}),)),
                ('DELETE FROM receipts',()),
            ):
                q=str(Path(td)/f'mutant-{counts["mutations"]}'); copy_db(p,q)
                with connect(q) as db: db.execute(sql,args)
                require(rejected(lambda:read(q,d,g,A)),'mutated journal'); counts['mutations']+=1
    return counts


if __name__=='__main__':
    print(json.dumps(run(),indent=2))
