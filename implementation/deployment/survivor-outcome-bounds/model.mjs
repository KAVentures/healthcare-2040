// Synthetic fixed-horizon outcome accounting; no clinical decisions or external data.
const invariant=(ok,message)=>{if(!ok)throw new Error(message);};
const finite=x=>typeof x==="number"&&Number.isFinite(x);
const safeText=x=>typeof x==="string"&&x.trim().length>0;
const rate=(a,b)=>b===0?null:a/b;
const statuses=new Set(["alive-observed","alive-missing","dead","vital-unknown"]);

export function evaluate(registration, observations){
  invariant(registration&&Array.isArray(registration.arms)&&registration.arms.length>=2,"at least two declared arms");
  const arms=registration.arms;
  invariant(arms.every(safeText)&&new Set(arms).size===arms.length,"distinct arm names");
  invariant(arms.includes(registration.referenceArm),"declared reference arm required");
  invariant(safeText(registration.endpoint)&&safeText(registration.horizon),"endpoint and horizon required");
  const {min,max,threshold}=registration;
  invariant(finite(min)&&finite(max)&&min<max&&finite(max-min),"finite nondegenerate score range");
  invariant(finite(threshold)&&threshold>=min&&threshold<=max,"threshold outside score range");
  invariant(Array.isArray(registration.roster)&&registration.roster.length>0,"frozen roster required");
  invariant(Array.isArray(observations),"observations array required");
  const roster=new Map(), reports=new Map(), groups=new Map(arms.map(id=>[id,{assigned:0,observed:0,aliveMissing:0,dead:0,vitalUnknown:0,observedMeets:0,observedMean:null}]));
  for(const row of registration.roster){
    invariant(row&&safeText(row.id)&&!roster.has(row.id),"duplicate or invalid roster identity");
    invariant(groups.has(row.arm),"unknown assigned arm");
    roster.set(row.id,row.arm);groups.get(row.arm).assigned++;
  }
  for(const row of observations){
    invariant(row&&roster.has(row.id)&&!reports.has(row.id),"unknown or duplicate observation identity");
    invariant(statuses.has(row.status),"invalid observation status");
    if(row.status==="alive-observed"){
      invariant(finite(row.score)&&row.score>=min&&row.score<=max,"observed score outside range");
    }else{
      invariant(!Object.prototype.hasOwnProperty.call(row,"score"),"score supplied without verified living observation");
    }
    reports.set(row.id,row);
  }
  for(const [id,arm] of roster){
    const g=groups.get(arm),row=reports.get(id);
    switch(row?.status??"vital-unknown"){
      case "alive-observed":
        g.observed++;
        g.observedMean=g.observed===1?row.score:g.observedMean+(row.score-g.observedMean)/g.observed;
        if(row.score>=threshold)g.observedMeets++;
        break;
      case "alive-missing":g.aliveMissing++;break;
      case "dead":g.dead++;break;
      case "vital-unknown":g.vitalUnknown++;break;
    }
  }
  const summaries=Object.fromEntries([...groups].map(([arm,g])=>{
    invariant(g.assigned===g.observed+g.aliveMissing+g.dead+g.vitalUnknown,"roster not conserved");
    const knownAlive=g.observed+g.aliveMissing,possibleAlive=knownAlive+g.vitalUnknown;
    const meanAt=extreme=>g.observed===0?extreme:
      g.observedMean+(extreme-g.observedMean)*((possibleAlive-g.observed)/possibleAlive);
    const survivorMean=possibleAlive?[meanAt(min),meanAt(max)]:null;
    const aliveAndMeets=g.assigned?[
      (g.observedMeets+(threshold===min?g.aliveMissing:0))/g.assigned,
      (g.observedMeets+g.aliveMissing+g.vitalUnknown)/g.assigned
    ]:null;
    return [arm,{...g,knownAlive,possibleAlive,denominatorMayBeEmpty:knownAlive===0,
      observedCoverage:rate(g.observed,g.assigned),observedAmongKnownAlive:rate(g.observed,knownAlive),
      vitalStatusCoverage:rate(g.assigned-g.vitalUnknown,g.assigned),
      aliveFraction:g.assigned?[knownAlive/g.assigned,possibleAlive/g.assigned]:null,
      survivorMean,aliveAndMeets}];
  }));
  const difference=(base,other,key)=>base[key]&&other[key]?[other[key][0]-base[key][1],other[key][1]-base[key][0]]:null;
  const base=summaries[registration.referenceArm];
  const contrasts=Object.fromEntries(arms.filter(id=>id!==registration.referenceArm).map(id=>[id,{
    aliveFraction:difference(base,summaries[id],"aliveFraction"),
    survivorMean:difference(base,summaries[id],"survivorMean"),
    aliveAndMeets:difference(base,summaries[id],"aliveAndMeets")
  }]));
  return {endpoint:registration.endpoint,horizon:registration.horizon,scale:{min,max,threshold,direction:"higher-is-better"},referenceArm:registration.referenceArm,summaries,contrasts,
    interpretation:"Logical fixed-roster bounds, not sampling confidence intervals or causal estimates. Survivor mean is conditional on a nonempty actual survivor set. Alive-and-meets is a distinct prespecified composite, not a score assigned to death."};
}
