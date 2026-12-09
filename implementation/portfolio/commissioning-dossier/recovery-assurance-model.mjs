// Synthetic cohort-accounting model. No patient data, clinical triage or scheduling recommendations.
const int=(x,label)=>{if(!Number.isSafeInteger(x)||x<0)throw new TypeError(label+" must be a nonnegative safe integer");return x;};
const add=(a,b)=>int(a+b,"count overflow");
const id=(s)=>{if(typeof s!=="string"||!s.trim())throw new TypeError("nonempty identifier required");return s;};
export function reconcile({cohorts,periods}){
  if(!Array.isArray(cohorts)||!Array.isArray(periods)||!periods.length)throw new TypeError("cohorts and periods required");
  const map=new Map(), buckets=new Map(), seen=new Set(), rows=[];
  let total=0, verified=0, lateVerified=0;
  for(const c of cohorts){
    const key=id(c.id), group=id(c.group);
    if(map.has(key))throw new Error("duplicate cohort");
    int(c.arrival,"arrival");int(c.deadline,"deadline");int(c.count,"count");
    if(c.deadline<c.arrival||c.arrival>=periods.length)throw new Error("invalid horizon or deadline");
    map.set(key,{...c,remaining:c.count});total=add(total,c.count);
    buckets.set(group,0);
  }
  for(let t=0;t<periods.length;t++){
    const p=periods[t];if(!Array.isArray(p.capacity)||!Array.isArray(p.receipts))throw new TypeError("capacity and receipts arrays required");
    const caps=new Map();
    for(const entry of p.capacity){
      const group=id(entry.group);if(!buckets.has(group)||caps.has(group))throw new Error("unknown or duplicate capacity group");
      caps.set(group,int(entry.count,"capacity"));
    }
    const used=new Map();let newlyVerified=0, unverified=0;
    for(const receipt of p.receipts){
      const rid=id(receipt.id);if(seen.has(rid))throw new Error("duplicate receipt");seen.add(rid);
      const c=map.get(id(receipt.cohort));if(!c||c.arrival>t)throw new Error("unknown or not-yet-arrived cohort");
      const n=int(receipt.count,"receipt count");
      if(n===0)throw new Error("empty receipt");
      if(receipt.status!=="verified"&&receipt.status!=="unverified")throw new Error("unknown receipt status");
      if(receipt.status==="unverified"){unverified=add(unverified,n);continue;}
      if(n>c.remaining)throw new Error("verified completion exceeds unresolved cohort");
      const next=add(used.get(c.group)||0,n);if(next>(caps.get(c.group)||0))throw new Error("verified completion exceeds available group capacity");
      used.set(c.group,next);c.remaining-=n;newlyVerified=add(newlyVerified,n);verified=add(verified,n);
      if(t>c.deadline)lateVerified=add(lateVerified,n);
    }
    let arrived=0, open=0, overdue=0, future=0;const byGroup=[];
    for(const group of buckets.keys()){
      let gOpen=0,gOverdue=0;
      for(const c of map.values()){
        if(c.group!==group)continue;
        if(c.arrival>t){future=add(future,c.count);continue;}
        arrived=add(arrived,c.count);gOpen=add(gOpen,c.remaining);
        if(c.deadline<=t)gOverdue=add(gOverdue,c.remaining);
      }
      open=add(open,gOpen);overdue=add(overdue,gOverdue);
      byGroup.push({group,open:gOpen,deadlineUnmet:gOverdue,unusedCapacity:(caps.get(group)||0)-(used.get(group)||0)});
    }
    if(add(verified,open)!==arrived||add(arrived,future)!==total)throw new Error("conservation violated");
    rows.push({period:t,arrived,newlyVerified,verified,open,deadlineUnmet:overdue,lateVerified,unverifiedReceiptCount:unverified,byGroup});
  }
  return {total,rows,open:rows.at(-1).open,deadlineUnmet:rows.at(-1).deadlineUnmet,lateVerified};
}
