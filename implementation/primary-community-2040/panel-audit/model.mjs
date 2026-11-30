// Read-only synthetic ledger. No clinical action.
function check(x,msg){if(!x)throw Error(msg)}

function rate(a,b){return b?a/b:null}

function audit(input){
  check(input&&Array.isArray(input.people)&&Array.isArray(input.contacts)&&Array.isArray(input.obligations),"invalid collections");
  const isId=x=>typeof x==="string"&&x.trim().length>0,day=x=>Number.isInteger(x)&&x>=0;
  check(day(input.as_of),"invalid cutoff");
  const people=new Map(),contacts=new Map(),obs=new Map(),refs=new Set();
  for(const p of input.people){
    check(isId(p.id)&&!people.has(p.id)&&isId(p.group)&&day(p.joined)&&p.joined<=input.as_of,"invalid person");
    check(p.usual_provider===null||isId(p.usual_provider),"invalid provider");
    check(p.left===null||(day(p.left)&&p.left>p.joined),"invalid departure");people.set(p.id,p);
  }
  const eligibleDay=(p,d)=>day(d)&&d>=p.joined&&d<=input.as_of&&(p.left===null||d<p.left);
  for(const c of input.contacts){
    const p=people.get(c.person);
    check(p&&isId(c.id)&&!contacts.has(c.id)&&eligibleDay(p,c.day),"invalid contact");
    check(["digital","telephone","in_person","other"].includes(c.route)&&typeof c.eligible==="boolean","invalid route");
    check(c.provider===null||isId(c.provider),"invalid provider");contacts.set(c.id,c);
  }
  for(const o of input.obligations){
    const p=people.get(o.person);
    check(p&&isId(o.id)&&!obs.has(o.id)&&eligibleDay(p,o.opened),"invalid obligation");
    check(isId(o.owner)&&isId(o.source)&&day(o.due)&&o.due>=o.opened,"invalid source, owner or due");
    check(["open","unknown","completed","declined","withdrawn"].includes(o.status),"invalid status");
    if(["open","unknown"].includes(o.status))check(o.resolved===null&&o.evidence===null,"unresolved closure");
    else{check(day(o.resolved)&&o.resolved>=o.opened&&o.resolved<=input.as_of&&isId(o.evidence),"missing closure evidence");
      check(o.evidence!==o.source&&!refs.has(o.evidence),"reused or source-equal closure reference");refs.add(o.evidence)}
    obs.set(o.id,o);
  }
  const byPerson=new Map([...people.keys()].map(id=>[id,{contacts:[],obligations:[]}]));
  for(const c of contacts.values())byPerson.get(c.person).contacts.push(c);
  for(const o of obs.values())byPerson.get(o.person).obligations.push(o);
  function summarize(ps){
    const states=["open","unknown","completed","declined","withdrawn"];
    const rows=ps.map(p=>{
      const v=byPerson.get(p.id),os=v.obligations,cs=v.contacts,eligible=cs.filter(c=>c.eligible),known=eligible.filter(c=>c.provider!==null&&p.usual_provider!==null);
      return {contacts:cs.length,eligible:eligible.length,known:known.length,usual:known.filter(c=>c.provider===p.usual_provider).length,
        obligations:os.length,completed:os.filter(o=>o.status==="completed").length,noDigital:!cs.some(c=>c.route==="digital"),
        states:Object.fromEntries(states.map(k=>[k,os.filter(o=>o.status===k).length])),
        overdue:os.filter(o=>["open","unknown"].includes(o.status)&&o.due<input.as_of).length,late:os.filter(o=>o.status==="completed"&&o.resolved>o.due).length};
    });
    const sum=k=>rows.reduce((n,x)=>n+x[k],0),withObs=rows.filter(x=>x.obligations>0),withKnown=rows.filter(x=>x.known>0);
    return {people:rows.length,no_contact:rows.filter(x=>!x.contacts).length,no_digital_contact:rows.filter(x=>x.noDigital).length,
      no_known_obligation:rows.filter(x=>!x.obligations).length,people_with_obligations:withObs.length,
      contacts:sum("contacts"),eligible_contacts:sum("eligible"),known_provider_contacts:sum("known"),unknown_provider_contacts:sum("eligible")-sum("known"),
      people_with_no_eligible_contacts:rows.filter(x=>!x.eligible).length,people_with_known_provider_contacts:withKnown.length,
      usual_contacts:sum("usual"),encounter_weighted_usual:rate(sum("usual"),sum("known")),
      person_weighted_usual:rate(withKnown.reduce((n,x)=>n+x.usual/x.known,0),withKnown.length),
      obligations:sum("obligations"),states:Object.fromEntries(states.map(k=>[k,rows.reduce((n,x)=>n+x.states[k],0)])),
      overdue_unresolved:sum("overdue"),late_completed:sum("late"),obligation_completion:rate(sum("completed"),sum("obligations")),
      mean_person_completion:rate(withObs.reduce((n,x)=>n+x.completed/x.obligations,0),withObs.length),
      all_completed_person_fraction:rate(withObs.filter(x=>x.completed===x.obligations).length,withObs.length)};
  }
  const roster=[...people.values()],active=roster.filter(p=>p.left===null||p.left>input.as_of);
  return {notice:"Fictional declared state, not clinical or external verification.",as_of:input.as_of,cohort:summarize(roster),active_panel:summarize(active),
    departed_people:roster.length-active.length,groups:[...new Set(roster.map(p=>p.group))].sort().map(g=>({group:g,...summarize(roster.filter(p=>p.group===g))}))};
}

function bounds(total,observed,verified,unknown){
  check([total,observed,verified,unknown].every(x=>Number.isInteger(x)&&x>=0),"invalid counts");
  check(observed<=total&&verified+unknown<=observed,"inconsistent counts");
  return {lower:rate(verified,total),upper:rate(verified+unknown+total-observed,total)};
}

function verify(fixture){
 let n=0;const ck=(x,msg)=>{check(x,msg);n++};const r=audit(fixture);
 ck(r.cohort.people===6,"roster");ck(r.active_panel.people===5,"departure");ck(r.cohort.no_contact===2,"no contact");ck(r.cohort.obligations===12,"obligations");ck(r.cohort.states.completed===5,"completion");
 ck(r.cohort.states.declined===1&&r.cohort.states.withdrawn===1,"choice separated");ck(r.cohort.overdue_unresolved===4,"overdue");ck(r.cohort.late_completed===4,"late");
 ck(r.cohort.encounter_weighted_usual===.4,"encounter continuity");ck(Math.abs(r.cohort.person_weighted_usual-2/3)<1e-12,"person continuity");
 ck(r.groups.reduce((n,g)=>n+g.people,0)===r.cohort.people,"group sum");
 const reject=fn=>{const a=JSON.parse(JSON.stringify(fixture));fn(a);let bad=false;try{audit(a)}catch(e){bad=true}ck(bad,"negative case")};
 reject(a=>a.people.push(a.people[0]));reject(a=>a.contacts[0].person="missing");reject(a=>a.contacts[0].day=101);reject(a=>a.obligations[0].evidence=null);reject(a=>a.obligations[1].evidence=a.obligations[0].evidence);reject(a=>a.obligations[0].status="open");reject(a=>a.contacts.at(-1).day=80);reject(a=>a.obligations[0].due=0);
 const b=bounds(100,70,50,5);ck(b.lower===.5&&b.upper===.85,"bounds");ck(bounds(0,0,0,0).lower===null,"empty");return n;
}
export {audit,bounds,verify};
