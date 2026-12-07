import assert from "node:assert/strict";
import { evaluate } from "./model.mjs";

let checks=0;
function ck(value,message){checks++;assert.ok(value,message);}
function close(a,b){return a===null||b===null?a===b:Math.abs(a-b)<1e-10;}
function equalRange(actual,expected,message){
  ck(actual===null&&expected===null||Array.isArray(actual)&&Array.isArray(expected)&&close(actual[0],expected[0])&&close(actual[1],expected[1]),message);
}
const reg=(roster,threshold=1)=>({arms:["A","B"],referenceArm:"A",endpoint:"synthetic fixed-horizon function",horizon:"week 18",min:0,max:2,threshold,roster});
const roster=[{id:"a",arm:"A"},{id:"b",arm:"A"},{id:"c",arm:"A"},{id:"d",arm:"A"},{id:"e",arm:"B"},{id:"f",arm:"B"}];
const obs=[{id:"a",status:"alive-observed",score:2},{id:"b",status:"alive-missing"},{id:"c",status:"dead"},{id:"e",status:"alive-observed",score:0},{id:"f",status:"dead"}];
const report=evaluate(reg(roster),obs);
equalRange(report.summaries.A.aliveFraction,[.5,.75],"vital unknown retained");
equalRange(report.summaries.A.survivorMean,[2/3,2],"survivor range");
equalRange(report.summaries.A.aliveAndMeets,[.25,.75],"whole-roster composite");
equalRange(report.summaries.B.survivorMean,[0,0],"complete survivor result");
equalRange(report.contrasts.B.aliveAndMeets,[-.75,-.25],"contrast orientation");
ck(report.summaries.A.vitalUnknown===1,"absent observation is unknown");
ck(report.summaries.A.observedCoverage===.25,"coverage");
ck(report.summaries.A.observedAmongKnownAlive===.5,"living denominator");
equalRange(evaluate(reg(roster,0),obs).summaries.A.aliveAndMeets,[.5,.75],"minimum threshold known alive succeeds");
equalRange(evaluate(reg(roster,2),obs).summaries.A.aliveAndMeets,[.25,.75],"maximum threshold");
const dead=evaluate(reg([{id:"a",arm:"A"}]),[{id:"a",status:"dead"}]);
ck(dead.summaries.A.survivorMean===null,"all dead means undefined survivor score");
ck(dead.summaries.B.aliveAndMeets===null,"empty arm undefined");
ck(dead.contrasts.B.survivorMean===null,"undefined contrast");
const possible=evaluate(reg([{id:"a",arm:"A"}]),[]);
equalRange(possible.summaries.A.survivorMean,[0,2],"conditional possible survivor");
ck(possible.summaries.A.denominatorMayBeEmpty,"possible zero survivors");
const invalid=[
 ()=>evaluate(reg(roster),[{id:"ghost",status:"dead"}]),
 ()=>evaluate(reg(roster),[{id:"a",status:"dead"},{id:"a",status:"dead"}]),
 ()=>evaluate(reg(roster),[{id:"a",status:"dead",score:0}]),
 ()=>evaluate(reg(roster),[{id:"a",status:"alive-observed",score:3}]),
 ()=>evaluate(reg(roster),[{id:"a",status:"alive-observed",score:NaN}]),
 ()=>evaluate(reg(roster),[{id:"a",status:"alive-observed",score:"1"}]),
 ()=>evaluate(reg(roster),[{id:"a",status:"alive"}]),
 ()=>evaluate(reg([{id:"a",arm:"A"},{id:"a",arm:"B"}]),[]),
 ()=>evaluate(reg([{id:"a",arm:"C"}]),[]),
 ()=>evaluate({...reg(roster),threshold:3},obs),
 ()=>evaluate({...reg(roster),min:2,max:2},obs),
 ()=>evaluate({...reg(roster),referenceArm:"C"},obs),
 ()=>evaluate({...reg(roster),arms:["A","A"]},obs),
 ()=>evaluate({...reg(roster),horizon:""},obs)
];
for(const f of invalid){checks++;assert.throws(f);}
const evidence=["o0","o2","alive","dead","unknown"];
function possibilities(k){
  if(k==="o0")return [0];
  if(k==="o2")return [2];
  if(k==="alive")return [0,1,2];
  if(k==="dead")return [null];
  return [null,0,1,2];
}
let configurations=0,truthAssignments=0;
for(const a of evidence)for(const b of evidence)for(const c of evidence)for(const threshold of [0,1,2]){
  configurations++;
  const kinds=[a,b,c];
  const rows=kinds.map((kind,i)=>({id:String(i),arm:"A"}));
  const observations=kinds.map((kind,i)=>kind.startsWith("o")?{id:String(i),status:"alive-observed",score:Number(kind[1])}:{id:String(i),status:kind==="alive"?"alive-missing":kind==="dead"?"dead":"vital-unknown"});
  const result=evaluate(reg(rows,threshold),observations).summaries.A;
  const means=[],alive=[],composite=[];
  for(const x of possibilities(a))for(const y of possibilities(b))for(const z of possibilities(c)){
    truthAssignments++;
    const v=[x,y,z].filter(n=>n!==null);
    if(v.length)means.push(v.reduce((sum,n)=>sum+n,0)/v.length);
    alive.push(v.length/3);
    composite.push(v.filter(n=>n>=threshold).length/3);
  }
  const bounds=v=>v.length?[Math.min(...v),Math.max(...v)]:null;
  equalRange(result.survivorMean,bounds(means),"enumerated survivor mean");
  equalRange(result.aliveFraction,bounds(alive),"enumerated survival");
  equalRange(result.aliveAndMeets,bounds(composite),"enumerated composite");
  ck(result.denominatorMayBeEmpty===alive.includes(0),"possible empty survivor set");
}
console.log(JSON.stringify({checks,configurations,truthAssignments}));
