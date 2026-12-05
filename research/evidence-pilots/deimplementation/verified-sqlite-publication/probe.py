"""Synthetic end-to-end proof verification + SQLite publication experiment."""
import itertools, json, math, os, sqlite3, subprocess, sys, tempfile
from fractions import Fraction
from functools import lru_cache
from pathlib import Path


def need(ok, msg):
    if not ok:
        raise ValueError(msg)


def integer(x):
    return type(x) is int


def setup_design(raw):
    need(type(raw) is dict and raw.get('schema') == 1, 'schema')
    gs, ws, cap, a = (raw[k] for k in ('groups','weights','cap','a'))
    need(1 <= len(gs) <= 8 and len(gs) == len(ws), 'group count')
    need(integer(cap) and 0 <= cap <= 16 and integer(a) and 2 <= a <= 10000, 'budget/risk')
    need(raw['mix'] in ('uniform','low') and raw['mode'] in ('predictable','all-prefix'), 'method')
    need(all(type(raw[k]) is str and 0 < len(raw[k]) <= 128 for k in ('scope','reference')), 'identity')
    opts = []
    for g,w in zip(gs,ws):
        N,n,x,r = (g[k] for k in ('N','n','x','r'))
        need(all(integer(i) for i in (N,n,x,r,w)) and 0 <= n <= N <= 24 and 0 <= x <= n and 0 <= r <= n and 0 <= w <= 100, 'group')
        local = []
        for z in range(max(0,x-r),min(n,x+r)+1):
            e = abs(z-x)
            if e > cap: continue
            for k in range(z,N-n+z+1):
                Z = (n+1)*math.comb(n,z)
                p = Fraction(Z*math.comb(N-n,k-z),math.comb(N,k))
                if raw['mix'] == 'low': p *= Fraction(2,1+(Z if z==0 else 0))
                local.append((e,w*k,p))
        opts.append(local)
    need(cap <= sum(g['r'] for g in gs), 'noncanonical cap')
    den = a*(math.prod(g['N']+1 for g in gs) if raw['mode']=='all-prefix' else 1)
    key = json.dumps(raw,separators=(',',':'),ensure_ascii=False)
    return key,opts,cap,den


def checker(raw,c):
    key,opts,cap,den = setup_design(raw)
    need(type(c) is dict and c.get('schema')==1 and c.get('design')==key, 'design')
    need(all(integer(c.get(k)) and c[k]>=0 for k in ('revision','lower','upper')), 'numeric fields')
    need(type(c.get('exact')) is bool, 'exact flag')
    cut = c.get('cut')
    need(type(cut) is list and 0 < len(cut) <= 10000, 'cut size')
    def path(p):
        need(type(p) is list and len(p)<=len(opts), 'path')
        e=s=0; ratio=Fraction(1)
        for i,j in enumerate(p):
            need(integer(j) and 0<=j<len(opts[i]), 'option')
            de,ds,dp=opts[i][j]; e+=de; s+=ds; ratio*=dp
        need(e<=cap,'budget')
        return e,s,ratio
    e,L,p=path(c.get('witness'))
    need(len(c['witness'])==len(opts) and den*p>1 and L==c['lower'], 'witness')
    @lru_cache(None)
    def suffix(i,b):
        if i==len(opts): return Fraction(1),0
        pairs=[(p*suffix(i+1,b-e)[0],s+suffix(i+1,b-e)[1]) for e,s,p in opts[i] if e<=b]
        return max(p for p,s in pairs),max(s for p,s in pairs)
    leaves=set()
    for p in cut:
        path(p); t=tuple(p); need(t not in leaves,'duplicate'); leaves.add(t)
    visited=set(); U=L
    def walk(t,e,s,p):
        nonlocal U
        if t in leaves:
            visited.add(t); q,m=suffix(len(t),cap-e)
            if den*p*q>1: U=max(U,s+m)
            return
        need(len(t)<len(opts),'missing leaf')
        # Reject absent trie prefixes before exploring their descendants.
        need(any(v[:len(t)]==t for v in leaves),'missing subtree')
        for j,(de,ds,dp) in enumerate(opts[len(t)]):
            if e+de<=cap: walk(t+(j,),e+de,s+ds,p*dp)
    walk((),0,0,Fraction(1))
    need(visited==leaves,'overlapping cut')
    need(U==c['upper'] and c['exact']==(U==L),'upper/exact')
    return L,U


def fixtures(seed):
    gs=[dict(N=3+(seed+i)%3,n=2,x=(seed+i)%2,r=1) for i in range(2+seed%2)]
    d=dict(schema=1,scope=f'synthetic-{seed}',reference='v1',groups=gs,weights=[1+i for i in range(len(gs))],cap=seed%3,a=20,mix='low' if seed%2 else 'uniform',mode='all-prefix' if seed%4==0 else 'predictable')
    key,opts,cap,den=setup_design(d)
    feasible=[]
    for p in itertools.product(*(range(len(o)) for o in opts)):
        os_=[o[j] for o,j in zip(opts,p)]
        if sum(o[0] for o in os_)<=cap: feasible.append((p,sum(o[1] for o in os_),math.prod(o[2] for o in os_)))
    retained=[v for v in feasible if den*v[2]>1]
    need(bool(retained),'nonempty')
    w=max(retained,key=lambda v:v[2]); best=max(retained,key=lambda v:v[1]); U=max(v[1] for v in feasible)
    def cert(rev,cut,w,upper):
        return dict(schema=1,design=key,revision=rev,cut=cut,witness=list(w[0]),lower=w[1],upper=upper,exact=w[1]==upper)
    old=cert(0,[[]],w,U); new=cert(1,[list(v[0]) for v in feasible],best,best[1]); checker(d,old); checker(d,new)
    return d,old,new


def connect(path):
    db=sqlite3.connect(path,isolation_level=None,timeout=5)
    db.execute('PRAGMA synchronous=FULL'); db.execute('PRAGMA foreign_keys=ON')
    return db


def initialize(path,journal,d,c):
    checker(d,c)
    with connect(path) as db:
        need(db.execute('PRAGMA journal_mode='+journal).fetchone()[0].upper()==journal,'journal')
        db.executescript('CREATE TABLE proof(rev INTEGER PRIMARY KEY,body TEXT NOT NULL); CREATE TABLE head(id INTEGER PRIMARY KEY CHECK(id=1),epoch INTEGER NOT NULL,rev INTEGER NOT NULL REFERENCES proof(rev)); BEGIN IMMEDIATE;')
        db.execute('INSERT INTO proof VALUES(?,?)',(0,json.dumps(c))); db.execute('INSERT INTO head VALUES(1,1,0)'); db.execute('COMMIT')


def read(db,d):
    row=db.execute('SELECT h.epoch,h.rev,p.body FROM head h JOIN proof p ON p.rev=h.rev WHERE h.id=1').fetchone()
    need(row is not None,'head missing'); epoch,rev,body=row
    need(len(body)<=2000000,'body too large'); c=json.loads(body); checker(d,c); need(c['revision']==rev,'revision mismatch')
    return epoch,c


def publish(path,d,c,epoch,revision,point='none'):
    checker(d,c)
    db=connect(path)
    try:
        db.execute('BEGIN IMMEDIATE')
        if point=='begin': os._exit(73)
        actual,old=read(db,d)
        if (actual,old['revision'])!=(epoch,revision) or c['revision']!=revision+1 or c['lower']<old['lower'] or c['upper']>old['upper']:
            db.execute('ROLLBACK'); return False
        db.execute('INSERT INTO proof VALUES(?,?)',(c['revision'],json.dumps(c)))
        if point=='body': os._exit(73)
        need(db.execute('UPDATE head SET rev=? WHERE id=1 AND epoch=? AND rev=?',(c['revision'],epoch,revision)).rowcount==1,'CAS')
        if point=='pointer': os._exit(73)
        db.execute('COMMIT')
        if point=='commit': os._exit(73)
        return True
    finally: db.close()


def run():
    out=dict(designs=0,proofs=0,crashes=0,integrity=0,stale=0,duplicate=0,corrupt=0,wrong_design=0,mutations=0,reader=0,publication_rejections=0,writer_races=0)
    for seed in range(1,5):
        d,old,new=fixtures(seed); out['designs']+=1; out['proofs']+=2
        for label in ('upper','lower','exact','witness','drop','duplicate','overlap','reference','option'):
            c=json.loads(json.dumps(new))
            if label in ('upper','lower'): c[label]+=1
            elif label=='exact': c[label]=not c[label]
            elif label=='witness': c[label]=[]
            elif label=='drop': c['cut'].pop()
            elif label=='duplicate': c['cut'].append(c['cut'][0])
            elif label=='overlap': c['cut'].append([])
            elif label=='reference': c['design']+='x'
            else: c['cut'][0][0]=9999
            try: checker(d,c)
            except ValueError: out['mutations']+=1
            else: raise AssertionError(label)
        for journal in ('DELETE','WAL'):
            for point in ('begin','body','pointer','commit'):
                with tempfile.TemporaryDirectory() as td:
                    p=str(Path(td)/'db'); initialize(p,journal,d,old)
                    child=subprocess.run([sys.executable,__file__,'child',p,str(seed),point],capture_output=True,timeout=10)
                    need(child.returncode==73,f'exit {child.returncode}: {child.stderr!r}')
                    with connect(p) as db:
                        got=read(db,d)[1]; expected=new if point=='commit' else old
                        need(got==expected,'recovery'); out['crashes']+=1
                        need(db.execute('PRAGMA integrity_check').fetchone()[0]=='ok' and db.execute('SELECT COUNT(*) FROM proof').fetchone()[0]==expected['revision']+1,'integrity'); out['integrity']+=1
            with tempfile.TemporaryDirectory() as td:
                p=str(Path(td)/'db'); initialize(p,journal,d,old)
                with connect(p) as db: db.execute('UPDATE head SET epoch=2')
                need(not publish(p,d,new,1,0),'stale'); out['stale']+=1
                if journal=='WAL':
                    with connect(p) as reader:
                        reader.execute('BEGIN'); need(read(reader,d)[1]==old,'old snapshot')
                        need(publish(p,d,new,2,0),'publish'); need(read(reader,d)[1]==old,'stable snapshot')
                        reader.execute('COMMIT'); need(read(reader,d)[1]==new,'new snapshot'); out['reader']+=1
                else: need(publish(p,d,new,2,0),'publish')
                need(not publish(p,d,new,2,0),'duplicate'); out['duplicate']+=1
                try: publish(p,d,{**new,'upper':new['upper']+1},2,1)
                except ValueError: out['publication_rejections']+=1
                else: raise AssertionError('malformed publication')
                with connect(p) as db:
                    try: read(db,{**d,'reference':'v2'})
                    except ValueError: out['wrong_design']+=1
                    else: raise AssertionError('wrong design')
                    forged={**new,'upper':new['upper']+1}; db.execute('UPDATE proof SET body=? WHERE rev=1',(json.dumps(forged),))
                    try: read(db,d)
                    except ValueError: out['corrupt']+=1
                    else: raise AssertionError('corruption')
            with tempfile.TemporaryDirectory() as td:
                p=str(Path(td)/'db'); initialize(p,journal,d,old)
                args=[sys.executable,__file__,'child',p,str(seed),'none']
                a=subprocess.Popen(args,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
                b=subprocess.Popen(args,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
                a.communicate(timeout=10); b.communicate(timeout=10)
                need(sorted([a.returncode,b.returncode])==[0,2],'writer race')
                with connect(p) as db:
                    need(read(db,d)[1]==new and db.execute('SELECT COUNT(*) FROM proof').fetchone()[0]==2,'race committed state')
                out['writer_races']+=1
    return dict(python=sys.version.split()[0],sqlite=sqlite3.sqlite_version,**out)


if __name__=='__main__':
    if len(sys.argv)>1 and sys.argv[1]=='child':
        d,old,new=fixtures(int(sys.argv[3])); sys.exit(0 if publish(sys.argv[2],d,new,1,0,sys.argv[4]) else 2)
    print(json.dumps(run(),indent=2))
