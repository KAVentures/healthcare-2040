// Synthetic elapsed-time bounds with stipulated shared label-error cap.
function experiment(){
 const H=4,NEVER=5,ck=(v,m)=>{if(!v)throw Error(m)};
 // elapsed days from a common eligible start. All actual completion times are in 0..4, or >4.
 const types=[
  {id:"verified-early",times:[1],reported:null},
  {id:"verified-late",times:[4],reported:null},
  {id:"unresolved-through-cutoff",times:[5],reported:null},
  {id:"unknown",times:[0,1,2,3,4,5],reported:null},
  {id:"known-pending-at-2",times:[3,4,5],reported:null},
  {id:"reported-early",times:[0,1,2,3,4,5],reported:1},
  {id:"reported-late",times:[0,1,2,3,4,5],reported:4},
  {id:"reported-early-but-verified-pending-at-2",times:[3,4,5],reported:1}
 ];
 const cost=(r,t)=>+(r.reported!==null&&r.reported!==t);
 const vec=t=>[...Array.from({length:H+1},(_,i)=>+(t<=i)),Math.min(t,H)];
 function optimize(rs,E){
  const width=H+2;let d=new Map([[0,{lo:Array(width).fill(0),hi:Array(width).fill(0)}]]);
  for(const r of rs){const next=new Map();for(const [spent,v] of d)for(const t of r.times){
   const e=spent+cost(r,t);if(e>E)continue;const w=vec(t),old=next.get(e);
   const lo=v.lo.map((n,i)=>n+w[i]),hi=v.hi.map((n,i)=>n+w[i]);
   if(old){old.lo=old.lo.map((n,i)=>Math.min(n,lo[i]));old.hi=old.hi.map((n,i)=>Math.max(n,hi[i]));}
   else next.set(e,{lo,hi});
  }d=next;}
  if(!d.size)return null;
  const values=[...d.values()];
  return {lo:Array.from({length:width},(_,i)=>Math.min(...values.map(v=>v.lo[i]))),hi:Array.from({length:width},(_,i)=>Math.max(...values.map(v=>v.hi[i])))};
 }
 function reference(rs,E){
  let lo=null,hi=null,visits=0;
  function walk(i,spent,chosen){
   if(i===rs.length){visits++;const w=[...Array.from({length:H+1},(_,j)=>chosen.filter(t=>t<=j).length),chosen.reduce((s,t)=>s+(t>H?H:t),0)];
    if(!lo){lo=w.slice();hi=w.slice();}else for(let j=0;j<w.length;j++){lo[j]=Math.min(lo[j],w[j]);hi[j]=Math.max(hi[j],w[j]);}return;}
   const r=rs[i];for(const t of r.times){const e=spent+(r.reported===null||t===r.reported?0:1);if(e<=E)walk(i+1,e,[...chosen,t]);}
  }walk(0,0,[]);return {result:lo?{lo,hi}:null,visits};
 }
 const tally={tables:0,capChecks:0,feasible:0,incompatible:0,referenceWorlds:0,componentChecks:0,nestingChecks:0,areaEnvelopeChecks:0,areaEnvelopeStrict:0};
 for(let a=0;a<8;a++)for(let b=a;b<8;b++)for(let c=b;c<8;c++)for(let d=c;d<8;d++){
  const rs=[a,b,c,d].map(i=>types[i]);tally.tables++;let prev=null;
  for(let E=0;E<=4;E++){const x=optimize(rs,E),z=reference(rs,E);tally.capChecks++;tally.referenceWorlds+=z.visits;ck(JSON.stringify(x)===JSON.stringify(z.result),"exact bounds");
   if(!x){tally.incompatible++;continue;}tally.feasible++;tally.componentChecks+=2*(H+2);
   if(prev){ck(x.lo.every((n,i)=>n<=prev.lo[i]&&x.hi[i]>=prev.hi[i]),"nesting");tally.nestingChecks++;}
   prev=x;
   const lower=H*rs.length-x.hi.slice(0,H).reduce((s,n)=>s+n,0),upper=H*rs.length-x.lo.slice(0,H).reduce((s,n)=>s+n,0);
   ck(lower<=x.lo[H+1]&&upper>=x.hi[H+1],"pointwise envelope");tally.areaEnvelopeChecks++;
   if(lower<x.lo[H+1]||upper>x.hi[H+1])tally.areaEnvelopeStrict++;
  }
 }
 const rs=[types[0],types[4],types[5],types[7]];
 const worked=[0,1,2,4].map(E=>({E,result:optimize(rs,E)}));
 return {status:"synthetic elapsed-to-completion partial identification, not observed care",H,types,tally,worked:{records:rs.map(x=>x.id),caps:worked}};
}
console.log(JSON.stringify(experiment(),null,2));
