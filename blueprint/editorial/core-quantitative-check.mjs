// Check arithmetic and exact textual premises in five fictional policy examples.
const must=(v,m)=>{if(!v)throw Error(m);};
function locate(body,fragments){
 const lines=body.split(/\r?\n/),hits=lines.map((text,i)=>({text,line:i+1})).filter(x=>x.text.includes(fragments[0]));
 must(hits.length===1,"Nonunique or absent example: "+fragments[0]);const row=hits[0];for(const s of fragments)must(row.text.includes(s),"Premise changed on line "+row.line+": "+s);return row.line;
}
export function checkQuantitative({revision,body,note}){
 must(/^[a-f0-9]{40}$/.test(revision),"Exact commit required");
 const cases=[],assertions=[];const ck=(ok,label)=>{must(ok,label);assertions.push(label);};
 const record=(id,line,calculation,limits)=>cases.push({id,line,link:"https://github.com/KAVentures/healthcare-2040/blob/"+revision+"/blueprint/policymakers/BOOK.md#L"+line,calculation,limits,status:"illustrative arithmetic checked; independent appraisal pending"});
 let l=locate(body,["A synthetic capacity calculation makes the complementarity problem concrete.","each handle 100 appropriate episodes","Raising one stage to 160 leaves the capacity bound at 100","Raising both yields a bound of 160","small project that raises both by one"]);
 must(note.includes("each project costs 1")&&note.includes("demand 180, and budget two units"),"WP001 equal cost, budget or demand premise changed");
 const cap=xs=>Math.min(180,100+xs.reduce((s,x)=>s+x[0],0),100+xs.reduce((s,x)=>s+x[1],0));
 const A=[60,0],B=[0,60],C=[1,1],sets=[[],[A],[B],[C],[A,B],[A,C],[B,C]];
 ck(cap([])===100,"Baseline bottleneck");ck(cap([A])===100&&cap([B])===100,"Single-stage capacity");
 ck(cap([A,B])===160,"Complementary pair");ck(cap([C])===101&&cap([C,A])===101&&cap([C,B])===101,"Strict positive-gain greedy chooses C");
 ck(Math.max(...sets.map(cap))===160,"Enumerated feasible optimum");ck(cap([C])-100===1&&cap([A,B])-100===60,"Incremental gain ratio 1/60");
 record("Q01",l,"100 baseline, 100 single, 160 joint, 101 strict greedy, incremental ratio 1/60","WP001 specifies equal unit costs, demand 180, budget 2. Book needs those premises for a standalone comparison. Fluid bound, not a schedule or patient outcome.");
 l=locate(body,["A provider with 100,000 episodes costing 100 abstract units","ten million variable units","20% lower unit cost","25% higher volume","variable spending unchanged"]);
 ck(100000*100===10000000,"Baseline variable cost");ck(100000*125/100===125000&&100*80/100===80,"New volume and cost");ck(125000*80===10000000,"Variable spending unchanged");
 record("Q02",l,"100,000×100 = 10,000,000; 125,000×80 = 10,000,000","Constant unit variable cost per scenario; no estimate of real cost or outcomes.");
 l=locate(body,["Suppose five institutions each need 40 units of identical assessment","a common package costs 40","shared coordination costs 100","local adaptation costs ten per institution","Separate common work costs 200 units","shared work costs 190"]);
 ck(5*40===200,"Separate cost");ck(40+100+5*10===190,"Shared cost");ck(200-190===10,"Conditional saving");ck(190+11>200,"Residual work can reverse savings");
 record("Q03",l,"5×40=200; 40+100+5×10=190; difference 10","Equal quality and fully reusable common work; not an observed saving.");
 l=locate(body,["In a synthetic example, reaching 800 of 1,000 people","75% of them gives 600 completed episodes","600 but completing care for 90% gives 540"]);
 ck(800*75/100===600&&600*90/100===540,"Completion counts");ck(600/1000===0.6&&540/1000===0.54,"Population fractions");ck(90>75&&540<600,"Conditional gain and population decline coexist");
 record("Q04",l,"600/1,000 = 60%; 540/1,000 = 54%; conditional 75% to 90%","Equal eligible denominators and one episode per person; not empirical equity or causal evidence.");
 l=locate(body,["a regional cash benefit of SEK 1.2 million","municipal expenditure of SEK 0.7 million","joint cash benefit of SEK 0.5 million","payment between SEK 0.7 and 1.2 million"]);
 const benefit=1200000,cost=700000;ck(benefit-cost===500000,"Joint cash balance");
 for(const t of [700000,950000,1200000])ck(benefit-t>=0&&t-cost>=0&&(benefit-t)+(t-cost)===500000,"Both actors nonnegative, joint balance invariant at transfer "+t);
 ck(benefit-1200001<0&&699999-cost<0,"Outside endpoints fail one actor");
 record("Q05",l,"1,200,000−700,000=500,000; balances 1,200,000−t and t−700,000; both ≥0 iff 700,000≤t≤1,200,000","Cash only; excludes transaction costs, legal restrictions, quality and distributional effects. No Swedish empirical estimate.");
 return {schemaVersion:1,revision,notice:"Synthetic arithmetic checks only; no independent appraisal, clinical authorization or budget estimate.",assertions,cases};
}
export function verifyMutations(input){
 let n=0;for(const [field,from,to] of [["body","20% lower unit cost","25% lower unit cost"],["body","shared work costs 190","shared work costs 180"],["body","600 but completing care for 90% gives 540","600 but completing care for 90% gives 550"],["body","payment between SEK 0.7 and 1.2 million","payment between SEK 0.6 and 1.2 million"],["note","each project costs 1","each project costs 2"]]){
  const x={...input,[field]:input[field].replace(from,to)};must(x[field]!==input[field],"Mutation unchanged");let rejected=false;try{checkQuantitative(x)}catch{rejected=true;}must(rejected,"Mutation not rejected: "+from);n++;
 }return n;
}
