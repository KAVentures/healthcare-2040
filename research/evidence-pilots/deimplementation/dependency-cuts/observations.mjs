function pop(x){let n=0;while(x){x&=x-1;n++;}return n;}

function weight(mask,weights){let n=0;for(let i=0;i<weights.length;i++)if(mask&(1<<i))n+=weights[i];return n;}

function outcomes(mask,roots,unknownLimit){
 const indexes=[];for(let i=0;i<roots;i++)if(mask&(1<<i))indexes.push(i);
 const o=[];
 function go(k,pass,fail,unknown){
  if(k===indexes.length){o.push({pass,fail,unknown});return;}
  const x=1<<indexes[k];go(k+1,pass|x,fail,unknown);go(k+1,pass,fail|x,unknown);
  if(pop(unknown)<unknownLimit)go(k+1,pass,fail,unknown|x);
 }
 go(0,0,0,0);return o;
}

function posterior(c,outcome,budget,errors,weights){
 const {pass,fail,unknown}=outcome;
 if([pass,fail,unknown].some(x=>!Number.isSafeInteger(x)||x<0||x>=2**c.roots)||(pass&fail)||(pass&unknown)||(fail&unknown)||!Number.isSafeInteger(errors)||errors<0||!Number.isSafeInteger(budget)||budget<0||!Array.isArray(weights)||weights.length!==c.targets||weights.some(x=>!Number.isSafeInteger(x)||x<1))throw Error("observation");
 let min=Infinity,max=-Infinity,union=0,intersection=(1<<c.targets)-1,compatible=0;
 for(const s of c.scenarios){
  if(s.cost>budget||pop((s.failed&pass)|(fail&~s.failed))>errors)continue;
  const w=weight(s.lost,weights);
  min=Math.min(min,w);max=Math.max(max,w);union|=s.lost;intersection&=s.lost;compatible++;
 }
 if(!compatible)return {status:"incompatible",compatible:0};
 return {status:"bounded",compatible,min,max,width:max-min,possibleUnavailable:union,certainUnavailable:intersection,ambiguousWeight:weight(union^intersection,weights)};
}

function evaluate(c,mask,budget,errors,unknownLimit,weights){
 let worstWidth=-1,worstAmbiguity=-1,worstUpper=-1,compatible=0,incompatible=0;
 for(const o of outcomes(mask,c.roots,unknownLimit)){
  const z=posterior(c,o,budget,errors,weights);
  if(z.status==="incompatible"){incompatible++;continue;}
  compatible++;worstWidth=Math.max(worstWidth,z.width);worstAmbiguity=Math.max(worstAmbiguity,z.ambiguousWeight);worstUpper=Math.max(worstUpper,z.max);
 }
 return {mask,worstWidth,worstAmbiguity,worstUpper,compatible,incompatible};
}

function optimize(c,budget,errors,unknownLimit,weights,costs,cap){
 if(!Array.isArray(costs)||costs.length!==c.roots||costs.some(x=>!Number.isSafeInteger(x)||x<1)||!Number.isSafeInteger(cap)||cap<0||!Number.isSafeInteger(unknownLimit)||unknownLimit<0)throw Error("budget");
 const rows=[];
 for(let m=0;m<2**c.roots;m++){
  const cost=weight(m,costs);if(cost>cap)continue;
  rows.push({...evaluate(c,m,budget,errors,unknownLimit,weights),cost});
 }
 rows.sort((a,b)=>a.worstWidth-b.worstWidth||a.worstAmbiguity-b.worstAmbiguity||a.cost-b.cost||a.mask-b.mask);
 return {best:rows[0],evaluations:rows.length,outcomes:rows.reduce((n,x)=>n+x.compatible+x.incompatible,0)};
}

function oracle(c,mask,budget,errors,unknownLimit,weights){
 const map=new Map();
 for(const s of c.scenarios){
  if(s.cost>budget)continue;
  // Enumerate possible responses from the world, not worlds from responses.
  for(let u=mask;;u=(u-1)&mask){
   if(pop(u)<=unknownLimit){
    const determinate=mask^u;
    for(let err=determinate;;err=(err-1)&determinate){
     if(pop(err)<=errors){
      const fail=(s.failed^err)&determinate,pass=determinate^fail,key=pass+":"+fail+":"+u;
      const a=map.get(key)??{min:Infinity,max:-Infinity,union:0,intersection:(1<<c.targets)-1};
      const w=weight(s.lost,weights);a.min=Math.min(a.min,w);a.max=Math.max(a.max,w);a.union|=s.lost;a.intersection&=s.lost;map.set(key,a);
     }
     if(!err)break;
    }
   }
   if(!u)break;
  }
 }
 return {worstWidth:Math.max(...[...map.values()].map(x=>x.max-x.min)),worstAmbiguity:Math.max(...[...map.values()].map(x=>weight(x.union^x.intersection,weights))),worstUpper:Math.max(...[...map.values()].map(x=>x.max)),compatible:map.size};
}

function small(kind){
 const roots=4,targets=3,scenarios=[];
 for(let w=0;w<2;w++)for(let failed=0;failed<16;failed++){
  const p=kind===0?[[1,2],[4,8],[1,8]]:kind===1?[[1|4,2|4],[4,8],[1,2]]:kind===2?[[1],[1],[2,4]]:[[1|2,4|8],[1|4],[2|8]];
  if(w===1)p[0]=[1|8,2|8];
  let lost=0;
  for(let i=0;i<targets;i++)if(!p[i].some(x=>(x&failed)===0))lost|=1<<i;
  scenarios.push({world:w,failed,lost,cost:pop(failed)});
 }
 return {roots,targets,scenarios};
}

function verify(){
 let checks=0,worldChecks=0,monotone=0,allUnknown=0;
 for(let k=0;k<4;k++){
  const c=small(k);
  for(let m=0;m<16;m++)for(let b=0;b<=4;b++)for(let e=0;e<=2;e++)for(let u=0;u<=4;u++)for(const ws of [[1,1,1],[1,2,3]]){
   const z=evaluate(c,m,b,e,u,ws),o=oracle(c,m,b,e,u,ws);
   for(const key of Object.keys(o)){if(z[key]!==o[key])throw Error("world oracle "+key);checks++;}
   worldChecks++;
   if(z.worstUpper!==evaluate(c,0,b,e,u,ws).worstUpper)throw Error("observations do not repair");checks++;
   if(u>=pop(m)){
    const base=evaluate(c,0,b,e,u,ws);
    if(z.worstWidth!==base.worstWidth||z.worstAmbiguity!==base.worstAmbiguity)throw Error("all unknown");allUnknown++;checks++;
   }
   if(e<2){const next=evaluate(c,m,b,e+1,u,ws);if(next.worstWidth<z.worstWidth||next.worstAmbiguity<z.worstAmbiguity)throw Error("error monotonicity");monotone++;checks++;}
  }
 }
 return {checks,worldChecks,monotone,allUnknown};
}

function grid(){
 const s={contexts:0,plans:0,outcomes:0,widthImproved:0,identityImproved:0,zeroWidth:0,zeroAmbiguity:0,baselineWidth:0,optimizedWidth:0,baselineAmbiguity:0,optimizedAmbiguity:0,byError:{}};
 for(let k=0;k<4;k++){
  const c=small(k);
  for(const b of [0,1,2,3,4])for(const e of [0,1,2])for(const u of [0,1,2,4])for(const ws of [[1,1,1],[1,2,3],[3,1,1]])for(const cost of [[1,1,1,1],[1,2,1,2],[3,2,1,1]])for(const cap of [0,1,2,3,4,6]){
   const z=optimize(c,b,e,u,ws,cost,cap),base=evaluate(c,0,b,e,u,ws);
   s.contexts++;s.plans+=z.evaluations;s.outcomes+=z.outcomes;
   const q=s.byError[e]??(s.byError[e]={contexts:0,widthImproved:0,identityImproved:0});q.contexts++;
   if(z.best.worstWidth<base.worstWidth){s.widthImproved++;q.widthImproved++;}
   if(z.best.worstAmbiguity<base.worstAmbiguity){s.identityImproved++;q.identityImproved++;}
   if(z.best.worstWidth===0)s.zeroWidth++;
   if(z.best.worstAmbiguity===0)s.zeroAmbiguity++;
   s.baselineWidth+=base.worstWidth;s.optimizedWidth+=z.best.worstWidth;s.baselineAmbiguity+=base.worstAmbiguity;s.optimizedAmbiguity+=z.best.worstAmbiguity;
   if(z.best.worstWidth>base.worstWidth||z.best.worstAmbiguity>base.worstAmbiguity||z.best.worstUpper!==base.worstUpper)throw Error("information bounds");
  }
 }
 return s;
}

export {outcomes,posterior,evaluate,optimize,oracle,small,verify,grid};
