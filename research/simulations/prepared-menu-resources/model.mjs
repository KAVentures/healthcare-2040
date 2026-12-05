// Fictional finite resource experiment. Run: node model.mjs > summary.json
function experiment(){
  const assert=(v,m)=>{if(!v)throw Error(m)};
  const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
  const bits=(m,n)=>Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i));
  const A=6,S=6,Y=4,weights=[2,2,3,1];
  function context(seed,noise,severity,branchBudget,prepBudget,cap,mode){
    // A0 is a fictional baseline, not a medical fallback recommendation.
    const modules=[0,1,3,6,12,9],branch=[0,2,3,4,4,3];
    const label=Array.from({length:S},(_,s)=>(s+seed)%Y);
    const cells=Array.from({length:Y},(_,y)=>bits((1<<S)-1,S).filter(s=>label[s]===y||(noise>=1&&(s+seed)%3===0&&(label[s]+1)%Y===y)||(noise===2&&(s+seed)%2===0&&(label[s]+2)%Y===y)));
    const loss=Array.from({length:S},(_,s)=>Array.from({length:A},(_,a)=>{
      if(!a)return 30+severity*(s%3)+seed%5;
      const match=(s+seed)%5===a-1, benefit=match?12+severity:((s*7+a*3+seed)%11)-3;
      return 30+severity*(s%3)+seed%5-benefit+Math.floor(branch[a]/2);
    }));
    const gate=Array.from({length:S},(_,s)=>Array.from({length:A},(_,a)=>a===0||((seed+3*s+5*a)%11>=severity)));
    const eligible=(s,a)=>gate[s][a]&&branch[a]<=branchBudget;
    const oracle=loss.map((row,s)=>Math.min(...row.filter((_,a)=>eligible(s,a))));
    const regret=(s,a)=>loss[s][a]-oracle[s];
    function preparation(mask){
      const ids=bits(mask,A);let union=0,add=0,maintenance=0;
      for(const a of ids){union|=modules[a];add+=weights.reduce((v,w,j)=>v+((modules[a]>>j)&1)*w,0);if(a)maintenance++;}
      return mode==="count"?0:(mode==="shared"?weights.reduce((v,w,j)=>v+((union>>j)&1)*w,0):add)+maintenance;
    }
    const matrix=cells.map(cell=>Array.from({length:A},(_,a)=>cell.every(s=>eligible(s,a))?Math.max(...cell.map(s=>regret(s,a))):Infinity));
    return {seed,noise,severity,branchBudget,prepBudget,cap,mode,cells,loss,gate,oracle,regret,eligible,preparation,matrix};
  }
  function solve(p){
    let best={value:Infinity,mask:0,actions:[]},considered=0;
    for(let mask=1;mask<(1<<A);mask++){
      if(pop(mask)>p.cap||p.preparation(mask)>p.prepBudget)continue;
      considered++;
      const actions=p.matrix.map(row=>bits(mask,A).reduce((a,b)=>row[b]<row[a]?b:a));
      const value=Math.max(...actions.map((a,y)=>p.matrix[y][a]));
      if(!Number.isFinite(value))continue;
      const used=actions.reduce((m,a)=>m|(1<<a),0);
      if(value<best.value||(value===best.value&&(p.preparation(used)<p.preparation(best.mask)||(p.preparation(used)===p.preparation(best.mask)&&used<best.mask))))best={value,mask:used,actions};
    }
    assert(Number.isFinite(best.value),"baseline lost");
    return {...best,considered};
  }
  function verify(p,w){
    const mask=w.actions.reduce((m,a)=>m|(1<<a),0);
    assert(mask===w.mask&&pop(mask)<=p.cap&&p.preparation(mask)<=p.prepBudget,"menu");
    let worst=0,edges=0;
    for(let y=0;y<Y;y++)for(const s of p.cells[y]){
      const a=w.actions[y];assert(p.eligible(s,a),"gate");const v=p.loss[s][a]-p.oracle[s];assert(v>=0,"oracle");worst=Math.max(worst,v);edges++;
    }
    assert(worst===w.value,"objective");return edges;
  }
  function brute(p){
    let best=Infinity,visits=0;
    function recurse(actions){
      if(actions.length===Y){
        visits++;
        const set=new Set(actions);if(set.size>p.cap)return;
        let mask=0;for(const a of set)mask|=1<<a;
        if(p.preparation(mask)>p.prepBudget)return;
        let value=0;
        for(let y=0;y<Y;y++)for(const s of p.cells[y]){
          const a=actions[y];if(!p.eligible(s,a))return;
          value=Math.max(value,p.loss[s][a]-p.oracle[s]);
        }
        best=Math.min(best,value);return;
      }
      for(let a=0;a<A;a++)recurse([...actions,a]);
    }
    recurse([]);return {best,visits};
  }
  const tally={contexts:0,policies:0,menuCandidates:0,witnessEdges:0,oracleCases:0,oracleAssignments:0,orderingChecks:0,countOptimistic:0,sharedImprovesAdditive:0,sharedMatchesCount:0,strictPrepPenaltyMax:0,moreCapacityHelps:0,moreMenusHelps:0,confusionWorsens:0};
  const strata={};const examples=[];
  for(let seed=0;seed<32;seed++)for(let severity=0;severity<4;severity++)for(const branch of [2,3,4])for(const prep of [2,4,6,8])for(const cap of [1,2,4])for(let noise=0;noise<3;noise++){
    tally.contexts++;
    const ps=["count","shared","additive"].map(mode=>context(seed,noise,severity,branch,prep,cap,mode));
    const ws=ps.map(solve);
    tally.policies+=ws.length;
    for(let i=0;i<ws.length;i++){
      tally.menuCandidates+=ws[i].considered;tally.witnessEdges+=verify(ps[i],ws[i]);
      if(seed===0&&severity<2){const q=brute(ps[i]);assert(q.best===ws[i].value,"oracle mismatch");tally.oracleCases++;tally.oracleAssignments+=q.visits;}
    }
    const [c,h,a]=ws.map(w=>w.value);assert(c<=h&&h<=a,"nested resource feasible sets");tally.orderingChecks+=2;
    if(c<h)tally.countOptimistic++;if(h<a)tally.sharedImprovesAdditive++;if(c===h)tally.sharedMatchesCount++;
    tally.strictPrepPenaltyMax=Math.max(tally.strictPrepPenaltyMax,h-c);
    const key=[noise,prep,cap].join(":");const row=strata[key]??={contexts:0,countOptimistic:0,sharedImprovesAdditive:0,maxGap:0};row.contexts++;row.countOptimistic+=Number(c<h);row.sharedImprovesAdditive+=Number(h<a);row.maxGap=Math.max(row.maxGap,h-c);
    if(c<h&&examples.length<8)examples.push({seed,severity,branch,prep,cap,noise,values:[c,h,a],menus:ws.map(w=>w.actions),sharedPrep:ps[1].preparation(ws[1].mask)});
    const p=ps[1];
    const compare=(n,pr,k)=>solve(context(seed,n,severity,branch,pr,k,"shared")).value;
    if(prep<8){const v=compare(noise,prep+2,cap);assert(v<=h,"resource monotonicity");tally.orderingChecks++;tally.moreCapacityHelps+=Number(v<h);}
    if(cap<4){const v=compare(noise,prep,cap===1?2:4);assert(v<=h,"cap monotonicity");tally.orderingChecks++;tally.moreMenusHelps+=Number(v<h);}
    if(noise<2){const v=compare(noise+1,prep,cap);assert(v>=h,"information monotonicity");tally.orderingChecks++;tally.confusionWorsens+=Number(v>h);}
  }
  return {status:"synthetic; executed assertions passed",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
