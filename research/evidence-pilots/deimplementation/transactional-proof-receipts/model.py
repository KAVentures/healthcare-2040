"""Synthetic audit receipt journal; no clinical data or production authorization."""
import hashlib
import itertools
import json
import math
import os
import sqlite3
import subprocess
import sys
import tempfile
from fractions import Fraction
from functools import lru_cache
from pathlib import Path


MAX_BYTES = 2_000_000
MAX_EVENTS = 128
MAX_CUT = 10_000


def require(ok, message):
    if not ok:
        raise ValueError(message)


def integer(v, lo, hi):
    return type(v) is int and lo <= v <= hi


def ascii_text(v, limit):
    return type(v) is str and 0 < len(v) <= limit and all(32 <= ord(c) <= 126 for c in v)


def fields(v, expected):
    require(type(v) is dict and set(v) == set(expected.split()), 'schema fields')


def encode(v, depth=0):
    require(depth <= 16, 'depth')
    if type(v) is bool:
        return 'true' if v else 'false'
    if type(v) is int:
        require(integer(v, 0, 2**53-1), 'integer')
        return str(v)
    if type(v) is str:
        require(ascii_text(v, MAX_BYTES), 'string')
        return json.dumps(v, ensure_ascii=True)
    if type(v) is list:
        return '[' + ','.join(encode(x, depth+1) for x in v) + ']'
    require(type(v) is dict and all(ascii_text(k, 128) for k in v), 'object')
    return '{' + ','.join(json.dumps(k)+':'+encode(v[k], depth+1) for k in sorted(v)) + '}'


def decode(wire):
    require(ascii_text(wire, MAX_BYTES), 'wire bytes')
    depth = 0
    quoted = escaped = False
    for c in wire:
        if quoted:
            if escaped: escaped = False
            elif c == '\\': escaped = True
            elif c == '"': quoted = False
        elif c == '"': quoted = True
        elif c in '[{':
            depth += 1
            require(depth <= 16, 'depth')
        elif c in ']}':
            depth -= 1
            require(depth >= 0, 'depth')
    require(not quoted and depth == 0, 'unterminated')
    def pairs(items):
        result = {}
        for k, v in items:
            require(k not in result, 'duplicate member')
            result[k] = v
        return result
    v = json.loads(wire, object_pairs_hook=pairs)
    require(encode(v) == wire, 'noncanonical')
    return v


def prepare(d):
    fields(d, 'schema scope reference groups weights cap a mix mode')
    require(d['schema'] == 2 and ascii_text(d['scope'],128) and ascii_text(d['reference'],128), 'identity')
    gs, ws, cap = d['groups'], d['weights'], d['cap']
    require(type(gs) is list and type(ws) is list and 1 <= len(gs) <= 8 and len(gs)==len(ws), 'groups')
    require(integer(cap,0,16) and integer(d['a'],2,10000) and d['mix'] in ('uniform','low') and d['mode'] in ('predictable','all-prefix'), 'design')
    opts = []
    for g,w in zip(gs,ws):
        fields(g, 'N n x r'); N,n,x,r = (g[k] for k in ('N','n','x','r'))
        require(integer(N,0,24) and integer(n,0,N) and integer(x,0,n) and integer(r,0,n) and integer(w,0,100), 'group')
        local=[]
        for z in range(max(0,x-r),min(n,x+r)+1):
            e=abs(z-x)
            if e>cap: continue
            for k in range(z,N-n+z+1):
                Z=(n+1)*math.comb(n,z)
                p=Fraction(Z*math.comb(N-n,k-z),math.comb(N,k))
                if d['mix']=='low': p*=Fraction(2,1+(Z if z==0 else 0))
                local.append((e,w*k,p))
        opts.append(local)
    require(cap<=sum(g['r'] for g in gs),'cap')
    den=d['a']*(math.prod(g['N']+1 for g in gs) if d['mode']=='all-prefix' else 1)
    return opts,cap,den


def verify(d,c,limit=1_000_000):
    opts,cap,den=prepare(d)
    fields(c,'schema design revision cut witness lower upper exact')
    require(c['schema']==2 and c['design']==encode(d) and integer(c['revision'],0,MAX_EVENTS), 'certificate identity')
    require(all(integer(c[k],0,19200) for k in ('lower','upper')) and type(c['exact']) is bool,'bound types')
    require(type(c['cut']) is list and 1<=len(c['cut'])<=MAX_CUT and integer(limit,0,10_000_000),'limit')
    work=0
    def tick():
        nonlocal work
        require(work<limit,'work exhausted'); work+=1
    def path(v):
        require(type(v) is list and len(v)<=len(opts),'path')
        e=s=0; p=Fraction(1)
        for i,j in enumerate(v):
            tick(); require(integer(j,0,len(opts[i])-1),'option')
            de,ds,dp=opts[i][j]; e+=de; s+=ds; p*=dp
        require(e<=cap,'budget'); return e,s,p
    e,L,p=path(c['witness'])
    require(len(c['witness'])==len(opts) and den*p>1 and L==c['lower'],'witness')
    trie={}
    for v in c['cut']:
        path(v); t=trie
        for j in v:
            tick(); require(None not in t,'ancestor overlap'); t=t.setdefault(j,{})
        require(not t,'duplicate or overlap'); t[None]=True
    @lru_cache(None)
    def suffix(i,b):
        if i==len(opts): return Fraction(1),0
        A=None; M=-1
        for e,s,p in opts[i]:
            tick()
            if e>b: continue
            q,t=suffix(i+1,b-e); v=p*q
            A=v if A is None else max(A,v); M=max(M,s+t)
        return A,M
    U=L
    def walk(t,i,e,s,p):
        nonlocal U
        tick()
        if None in t:
            q,m=suffix(i,cap-e)
            if den*p*q>1: U=max(U,s+m)
            return
        require(i<len(opts),'missing leaf'); count=0
        for j,(de,ds,dp) in enumerate(opts[i]):
            tick()
            if e+de>cap: continue
            require(j in t,'missing branch'); count+=1
            walk(t[j],i+1,e+de,s+ds,p*dp)
        require(count==len(t) and count>0,'extra branch')
    walk(trie,0,0,0,Fraction(1))
    require(U==c['upper'] and c['exact']==(U==L),'upper/exact')
    return work


def fixture(seed):
    gs=[dict(N=3+(seed+i)%3,n=2,x=(seed+i)%2,r=1) for i in range(2+seed%2)]
    d=dict(schema=2,scope=f'synthetic-{seed}',reference='r1',groups=gs,weights=list(range(1,len(gs)+1)),cap=seed%3,a=20,mix='low' if seed%2 else 'uniform',mode='all-prefix' if seed%4==0 else 'predictable')
    opts,cap,den=prepare(d); feasible=[]
    for p in itertools.product(*(range(len(o)) for o in opts)):
        v=[o[j] for o,j in zip(opts,p)]
        if sum(x[0] for x in v)<=cap: feasible.append((p,sum(x[1] for x in v),math.prod(x[2] for x in v)))
    valid=[v for v in feasible if den*v[2]>1]; w=max(valid,key=lambda v:v[2]); best=max(valid,key=lambda v:v[1])
    def cert(rev,cut,w,U):
        return dict(schema=2,design=encode(d),revision=rev,cut=cut,witness=list(w[0]),lower=w[1],upper=U,exact=w[1]==U)
    return d,cert(0,[[]],w,max(v[1] for v in feasible)),cert(1,[list(v[0]) for v in feasible],best,best[1])


def request(d,c,id='op1',epoch=1,revision=0):
    return encode(dict(schema=2,design=encode(d),id=id,epoch=epoch,revision=revision,proof=c))


def parse_request(d,wire,limit=1_000_000):
    r=decode(wire); fields(r,'schema design id epoch revision proof')
    require(r['schema']==2 and r['design']==encode(d) and ascii_text(r['id'],128) and integer(r['epoch'],1,MAX_EVENTS+1) and integer(r['revision'],0,MAX_EVENTS-1),'request')
    verify(d,r['proof'],limit); require(r['proof']['revision']==r['revision']+1,'successor'); return r


def digest(previous,event):
    return hashlib.sha256(b'HC2040-receipt-v1\x00'+bytes.fromhex(previous)+event.encode('ascii')).hexdigest()


def connect(path):
    db=sqlite3.connect(path,isolation_level=None,timeout=5)
    db.execute('PRAGMA synchronous=FULL'); db.execute('PRAGMA foreign_keys=ON')
    return db


def initialize(path,d,g):
    verify(d,g); require(g['revision']==0,'genesis')
    with connect(path) as db:
        require(db.execute('PRAGMA journal_mode=DELETE').fetchone()[0]=='delete','journal mode')
        db.executescript('CREATE TABLE events(seq INTEGER PRIMARY KEY,body TEXT NOT NULL,hash TEXT NOT NULL); CREATE TABLE head(id INTEGER PRIMARY KEY CHECK(id=1),seq INTEGER NOT NULL,epoch INTEGER NOT NULL,body TEXT NOT NULL,hash TEXT NOT NULL); CREATE TABLE receipts(op TEXT PRIMARY KEY,wire TEXT NOT NULL,seq INTEGER NOT NULL REFERENCES events(seq)); BEGIN IMMEDIATE;')
        body=encode(g); require(ascii_text(body,MAX_BYTES),'genesis bytes')
        h=digest('0'*64,body); db.execute('INSERT INTO head VALUES(1,0,1,?,?)',(body,h)); db.execute('COMMIT')


def replay(db,d,g,anchor=None):
    verify(d,g); require(g['revision']==0,'genesis')
    epoch=1; current=g; h=digest('0'*64,encode(g)); receipts={}; seq=0
    if anchor is not None:
        require(type(anchor) is tuple and len(anchor)==2 and integer(anchor[0],0,MAX_EVENTS) and type(anchor[1]) is str and len(anchor[1])==64 and all(c in '0123456789abcdef' for c in anchor[1]),'anchor format')
        if anchor[0]==0: require(anchor[1]==h,'genesis anchor')
    for i,body,claimed in db.execute('SELECT seq,body,hash FROM events ORDER BY seq LIMIT ?', (MAX_EVENTS+1,)):
        require(i==seq+1 and i<=MAX_EVENTS,'event sequence'); seq=i
        e=decode(body); require(type(e) is dict,'event object'); h=digest(h,body); require(h==claimed,'event digest')
        if e.get('kind')=='fence': fields(e,'kind'); epoch+=1
        else:
            fields(e,'kind wire'); require(e['kind']=='publish','event kind'); r=parse_request(d,e['wire'])
            require(r['id'] not in receipts and r['epoch']==epoch and r['revision']==current['revision'],'event ticket')
            n=r['proof']; require(n['lower']>=current['lower'] and n['upper']<=current['upper'],'event interval')
            current=n; receipts[r['id']]=(e['wire'],seq)
        if anchor and seq==anchor[0]: require(h==anchor[1],'anchored fork')
    if anchor: require(seq>=anchor[0],'rollback')
    row=db.execute('SELECT seq,epoch,body,hash FROM head WHERE id=1').fetchone()
    require(row==(seq,epoch,encode(current),h),'head mismatch')
    actual={op:(wire,i) for op,wire,i in db.execute('SELECT op,wire,seq FROM receipts LIMIT ?', (MAX_EVENTS+1,))}
    require(actual==receipts,'receipt mismatch')
    return seq,epoch,current,h,receipts


def read(path,d,g,anchor=None):
    db=connect(path)
    try:
        db.execute('BEGIN'); result=replay(db,d,g,anchor); db.execute('COMMIT'); return result
    finally: db.close()


def submit(path,d,g,wire,point='none',limit=1_000_000,anchor=None):
    require(point in ('none','begin','event','receipt','head','commit'),'fault point')
    r=parse_request(d,wire,limit); db=connect(path)
    try:
        db.execute('BEGIN IMMEDIATE'); seq,epoch,current,h,receipts=replay(db,d,g,anchor)
        if r['id'] in receipts:
            require(receipts[r['id']][0]==wire,'id conflict'); db.execute('ROLLBACK'); return 'historical'
        if (r['epoch'],r['revision'])!=(epoch,current['revision']): db.execute('ROLLBACK'); return 'stale'
        n=r['proof']; require(n['lower']>=current['lower'] and n['upper']<=current['upper'] and seq<MAX_EVENTS,'interval or capacity')
        body=encode(dict(kind='publish',wire=wire)); require(ascii_text(body,MAX_BYTES),'event bytes'); h=digest(h,body)
        if point=='begin': os._exit(73)
        db.execute('INSERT INTO events VALUES(?,?,?)',(seq+1,body,h))
        if point=='event': os._exit(73)
        db.execute('INSERT INTO receipts VALUES(?,?,?)',(r['id'],wire,seq+1))
        if point=='receipt': os._exit(73)
        require(db.execute('UPDATE head SET seq=?,body=?,hash=? WHERE id=1 AND seq=? AND epoch=?',(seq+1,encode(n),h,seq,epoch)).rowcount==1,'CAS')
        if point=='head': os._exit(73)
        db.execute('COMMIT')
        if point=='commit': os._exit(73)
        return 'committed'
    finally: db.close()


def fence(path,d,g,anchor=None):
    db=connect(path)
    try:
        db.execute('BEGIN IMMEDIATE'); seq,epoch,c,h,_=replay(db,d,g,anchor); require(seq<MAX_EVENTS,'capacity')
        body=encode(dict(kind='fence')); h=digest(h,body)
        db.execute('INSERT INTO events VALUES(?,?,?)',(seq+1,body,h)); db.execute('UPDATE head SET seq=?,epoch=?,hash=? WHERE id=1',(seq+1,epoch+1,h)); db.execute('COMMIT')
    finally: db.close()


def rejected(fn):
    try: fn()
    except (ValueError,TypeError,KeyError,sqlite3.Error): return True
    return False


def run():
    counts=dict(designs=0,proofs=0,wire_rejections=0,limit_checks=0,crashes=0,retries=0,integrity=0,conflicts=0,stale=0,history=0,rollback=0,tamper=0,races=0)
    for seed in range(1,5):
        d,g,n=fixture(seed); w=request(d,n); counts['designs']+=1
        for c in (g,n):
            used=verify(d,c); counts['proofs']+=1
            require(rejected(lambda:verify(d,c,used-1)) and verify(d,c,used)==used,'meter'); counts['limit_checks']+=2
        for bad in (w+' ', ' '+w, w.replace('"schema":2','"schema":2,"schema":2',1), w.replace('"schema":2','"schema":2.0',1),w.replace('"schema":2','"schema":-0',1),w+'\n','['*17+'0'+']'*17):
            require(rejected(lambda:decode(bad)),'wire'); counts['wire_rejections']+=1
        for point in ('begin','event','receipt','head','commit'):
            with tempfile.TemporaryDirectory() as td:
                p=str(Path(td)/'db'); initialize(p,d,g); initial=read(p,d,g); A=(initial[0],initial[3])
                child=subprocess.run([sys.executable,__file__,'child',p,str(seed),point],capture_output=True,timeout=10)
                require(child.returncode==73,f'child: {child.stderr!r}')
                expected=1 if point=='commit' else 0; got=read(p,d,g,A)
                require(got[0]==expected and got[2]==(n if expected else g),'recovery'); counts['crashes']+=1
                require(submit(p,d,g,w)==('historical' if expected else 'committed'),'retry'); counts['retries']+=1
                got=read(p,d,g,A); require(got[0]==1 and got[2]==n and len(got[4])==1,'exactly once')
                with connect(p) as db: require(db.execute('PRAGMA integrity_check').fetchone()[0]=='ok','integrity'); counts['integrity']+=1
        with tempfile.TemporaryDirectory() as td:
            p=str(Path(td)/'db'); initialize(p,d,g); require(submit(p,d,g,w)=='committed','commit')
            a=read(p,d,g); A=(a[0],a[3]); fence(p,d,g)
            require(submit(p,d,g,w)=='historical','historical'); counts['history']+=1
            require(rejected(lambda:submit(p,d,g,request(d,n,epoch=2))),'conflict'); counts['conflicts']+=1
            n2={**n,'revision':2}; require(submit(p,d,g,request(d,n2,'op2',1,1))=='stale','stale'); counts['stale']+=1
            require(submit(p,d,g,request(d,n2,'op2',2,1))=='committed','second'); b=read(p,d,g,A); require(b[0]==3 and b[2]==n2,'history'); counts['history']+=1
            require(rejected(lambda:read(p,d,g,(b[0]+1,b[3]))),'rollback'); counts['rollback']+=1
            require(rejected(lambda:read(p,d,g,(1,'0'*64))),'fork'); counts['rollback']+=1
            with connect(p) as db: db.execute('DELETE FROM receipts WHERE op=?',('op1',))
            require(rejected(lambda:read(p,d,g,A)),'receipt loss'); counts['tamper']+=1
        with tempfile.TemporaryDirectory() as td:
            p=str(Path(td)/'db'); initialize(p,d,g)
            args=[sys.executable,__file__,'child',p,str(seed),'none']; a=subprocess.Popen(args); b=subprocess.Popen(args)
            require(sorted([a.wait(timeout=10),b.wait(timeout=10)])==[0,2],'race'); require(read(p,d,g)[0]==1,'race head'); counts['races']+=1
    return dict(python=sys.version.split()[0],sqlite=sqlite3.sqlite_version,journal='DELETE',**counts)


if __name__=='__main__':
    if len(sys.argv)>1 and sys.argv[1]=='child':
        d,g,n=fixture(int(sys.argv[3])); status=submit(sys.argv[2],d,g,request(d,n),sys.argv[4]); sys.exit(0 if status=='committed' else 2)
    print(json.dumps(run(),indent=2))
