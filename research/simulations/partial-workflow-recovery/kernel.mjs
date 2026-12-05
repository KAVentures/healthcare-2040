// Run node kernel.mjs to reproduce the JSON summary.
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)};
const all=15, masks=Array.from({length:16},(_,i)=>i), pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function closure(x,req){for(let i=0;i<4;i++)if((x&(1<<i))&&(x&req[i])!==req[i])return false;return true;}
function graph(g){const req=[0,0,0,0],children=[0,0,0,0];for(let j=0;j<6;j++)if(g&(1<<j)){const [i,k]=pairs[j];req[k]|=1<<i;children[i]|=1<<k;}return {req,children};}
const totals={graphs:0,supports:0,supportIrreversibilityPairs:0,candidateChecks:0,maximalSetChecks:0,orderChecks:0,blockedCertainReversiblePairs:0};
const results=[],examples=[];
for(let g=0;g<64;g++){
const {req,children}=graph(g),histories=masks.filter(x=>closure(x,req));
const count=1<<histories.length,union=new Uint8Array(count),inter=new Uint8Array(count),good=new Uint16Array(count);
inter[0]=all;good[0]=65535;
const perHistory=histories.map(x=>masks.reduce((v,c)=>((c&~x)===0&&closure(x&~c,req))?v|(1<<c):v,0));
const local={graph:g,req,children,validHistories:histories,supports:count-1,pairs:0,candidates:0,blockedCertainReversiblePairs:0};
for(let support=1;support<count;support++){
const low=support&-support,j=31-Math.clz32(low),prev=support^low;
union[support]=union[prev]|histories[j];inter[support]=inter[prev]&histories[j];good[support]=good[prev]&perHistory[j];
const U=union[support],I=inter[support];totals.supports++;
// The bitset reference intersects each possible history's feasible compensation sets.
// Compare each candidate with the equivalent local edge condition.
let eq=0;
for(const c of masks){
let ok=(c&~I)===0;
if(ok)for(let i=0;i<4;i++)if((c&(1<<i))&&(children[i]&U&~c)){ok=false;break;}
check(ok===!!(good[support]&(1<<c)),"universal condition");
if(ok)eq|=1<<c;
totals.candidateChecks++;local.candidates++;
}
check(eq===good[support],"bitset");
for(const irreversible of masks){
const rev=all^irreversible;let maximal=0,fromReference=0;
for(let i=3;i>=0;i--)if((I&rev&(1<<i))&&!(children[i]&U&~maximal))maximal|=1<<i;
for(const c of masks)if((good[support]&(1<<c))&&!(c&irreversible))fromReference|=c;
check(maximal===fromReference&&!!(good[support]&(1<<maximal))&&!(maximal&irreversible),"greatest set");
totals.maximalSetChecks++;totals.supportIrreversibilityPairs++;local.pairs++;

let blocked=I&rev&~maximal;
if(blocked){totals.blockedCertainReversiblePairs++;local.blockedCertainReversiblePairs++;if(examples.length<8)examples.push({graph:g,req,possibleHistories:histories.filter((_,k)=>support&(1<<k)),irreversible,union:U,intersection:I,maximal,blocked});}
// Check reverse-topological execution on every possible history when the
// support is singleton, and on a representative history in every support.
let active=histories[j];for(let i=3;i>=0;i--)if(maximal&(1<<i)){check(!!(active&(1<<i)),"present");active&=~(1<<i);check(closure(active,req),"intermediate invariant");totals.orderChecks++;}
}
}
totals.graphs++;results.push(local);
}
return {status:"exhaustive four-step topologically ordered dependency graph and history-support kernel verification",totals,results,examples};
}
console.log(JSON.stringify(experiment(),null,2));
