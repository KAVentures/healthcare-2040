// Run node future-kernel.mjs to reproduce the JSON summary.
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)};
const all=15,ms=Array.from({length:16},(_,i)=>i),bits=m=>[0,1,2,3].filter(i=>m&(1<<i)),edges=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function graph(g){const req=[0,0,0,0],children=[0,0,0,0];for(let j=0;j<6;j++)if(g&(1<<j)){const [i,k]=edges[j];req[k]|=1<<i;children[i]|=1<<k;}return {req,children};}
const closed=(x,req)=>bits(x).every(i=>(x&req[i])===req[i]);
function interleavings(x,y,c,req){
 // New effects are applied in ascending order, compensations in descending order.
 // No receiver rejection: examine all shuffles of these two fixed safe-in-isolation orders.
 const f=bits(y&~x),r=bits(c).reverse();let nodes=0,leaves=0,failures=0;
 function walk(a,i,j,bad){nodes++;bad=bad||!closed(a,req);if(i===f.length&&j===r.length){leaves++;failures+=Number(bad);return;}
 if(i<f.length)walk(a|(1<<f[i]),i+1,j,bad);
 if(j<r.length)walk(a&~(1<<r[j]),i,j+1,bad);
 }
 walk(x,0,0,false);return {safe:failures===0,nodes,leaves,failures};
}
function local(I,U,R,C,children){
 return !(C&~(I&R))&&bits(C).every(i=>!(children[i]&U&~C));
}
function greatest(I,U,R,children){let c=0;for(let i=3;i>=0;i--)if((I&R&(1<<i))&&!(children[i]&U&~c))c|=1<<i;return c;}
const totals={graphs:0,historyPairs:0,candidateInterleavings:0,traceNodes:0,traceLeaves:0,unsafeTraceLeaves:0,localComparisons:0,groups:0,groupCandidateComparisons:0,greatestChecks:0,staticKernelTooPermissive:0,maxBlocked:0};
const results=[],examples=[];
for(let g=0;g<64;g++){
const {req,children}=graph(g),hist=ms.filter(x=>closed(x,req)),pairs=[];
for(const x of hist)for(const y of hist)if((x&y)===x){
 let good=0;
 for(const c of ms){if(c&~x)continue;const v=interleavings(x,y,c,req);totals.candidateInterleavings++;totals.traceNodes+=v.nodes;totals.traceLeaves+=v.leaves;totals.unsafeTraceLeaves+=v.failures;
 const gate=local(x,y,all,c,children);check(gate===v.safe,"interleaving/local equivalence");totals.localComparisons++;
 if(v.safe)good|=1<<c;
 }
 pairs.push({x,y,good});totals.historyPairs++;
}
const groups=new Map();
 // Observe selected initial and final bits. Group pairs by their observed projections.
 // These structured supports do not enumerate all possible pair families.
 for(const ox of ms)for(const oy of ms)for(const p of pairs){
 const k=[ox,oy,p.x&ox,p.y&oy].join(":");let z=groups.get(k);
 if(!z){z={I:all,U:0,UX:0,good:65535,pairs:0};groups.set(k,z);}
 z.I&=p.x;z.U|=p.y;z.UX|=p.x;z.good&=p.good;z.pairs++;
 }
const row={g,req,pairs:pairs.length,groups:groups.size,staticKernelTooPermissive:0};
for(const [k,z] of groups){
 totals.groups++;
 for(const c of ms){check(local(z.I,z.U,all,c,children)===!!(z.good&(1<<c)),"group reference");totals.groupCandidateComparisons++;}
 for(const irr of ms){
 const R=all^irr,actual=greatest(z.I,z.U,R,children),staticSet=greatest(z.I,z.UX,R,children);
 let oracle=0;for(const c of ms)if(!(c&irr)&&(z.good&(1<<c)))oracle|=c;
 check(actual===oracle&&local(z.I,z.U,R,actual,children),"greatest set");
 check((actual&staticSet)===actual,"future set inclusion");totals.greatestChecks++;
 if(actual!==staticSet){
 totals.staticKernelTooPermissive++;row.staticKernelTooPermissive++;
 totals.maxBlocked=Math.max(totals.maxBlocked,bits(staticSet&~actual).length);
 if(examples.length<12)examples.push({graph:g,req,observation:k,pairs:z.pairs,intersection:z.I,initialUnion:z.UX,futureUnion:z.U,irreversible:irr,staticSet,actual});
 }
 }
}
totals.graphs++;results.push(row);
}
return {status:"exhaustive pair histories and structured observation groups for bounded forward/compensation interleavings",totals,results,examples};
}
console.log(JSON.stringify(experiment(),null,2));
