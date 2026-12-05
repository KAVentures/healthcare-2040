"""Check JS-produced proof cuts using Python exact rational arithmetic."""
import itertools, json, math
from pathlib import Path
from probe import setup_design, checker, need


def run(path):
    out=dict(designs=0,certificates=0,exact_certificates=0,nontrivial_cuts=0,oracle_assignments=0,interval_checks=0,monotonicity=0,mutations=0)
    last=None; oracle=None; previous=None
    for line in Path(path).read_text().splitlines():
        row=json.loads(line); d,c=row['design'],row['certificate']
        key=(row['seed'],row['mix'],row['mode'],row['requested_cap'])
        if key!=last:
            _,opts,cap,den=setup_design(d); oracle=-1
            for p in itertools.product(*(range(len(o)) for o in opts)):
                terms=[o[j] for o,j in zip(opts,p)]
                if sum(t[0] for t in terms)>cap: continue
                out['oracle_assignments']+=1
                if den*math.prod(t[2] for t in terms)>1: oracle=max(oracle,sum(t[1] for t in terms))
            need(oracle>=0,'empty oracle'); out['designs']+=1; last=key; previous=None
        low,up=checker(d,c); need(low<=oracle<=up,'oracle containment'); out['interval_checks']+=1
        if previous is not None:
            need(c['revision']==previous['revision']+1 and low>=previous['lower'] and up<=previous['upper'],'refinement monotonicity'); out['monotonicity']+=1
        previous=c; out['certificates']+=1
        if c['exact']: need(up==oracle,'false exact'); out['exact_certificates']+=1
        if c['cut']!=[[]]: out['nontrivial_cuts']+=1
        forged={**c,'upper':c['upper']+1}
        try: checker(d,forged)
        except ValueError: out['mutations']+=1
        else: raise AssertionError('forged upper accepted')
    return out


if __name__=='__main__':
    print(json.dumps(run(Path(__file__).with_name('exchange.jsonl')),indent=2))
