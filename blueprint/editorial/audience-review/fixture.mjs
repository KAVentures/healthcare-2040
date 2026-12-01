// Fictional coded response records. No human participant data.
const plan={schema:1,studyId:"synthetic-reader-review",bankVersion:"2026-12-01-draft.1",
 manuscriptRevision:"0123456789012345678901234567890123456789",
 planned:[
 {id:"session-a",audience:"public",scenarios:["S01","S02","S05"]},
 {id:"session-b",audience:"public",scenarios:["S01","S03"]},
 {id:"session-c",audience:"professional",scenarios:["S02","S07","S11"]},
 {id:"session-d",audience:"professional",scenarios:["S04","S08"]},
 {id:"session-e",audience:"policy",scenarios:["S04","S08","S14"]},
 {id:"session-f",audience:"policy",scenarios:["S09","S18"]},
 {id:"session-g",audience:"public",scenarios:["S12"]}]};
const records={schema:1,studyId:plan.studyId,bankVersion:plan.bankVersion,manuscriptRevision:plan.manuscriptRevision,
 attendance:[
 {session:"session-a",state:"completed"},{session:"session-b",state:"no-show"},
 {session:"session-c",state:"partial"},{session:"session-d",state:"withdrawn"},
 {session:"session-e",state:"completed"},{session:"session-f",state:"declined"}],
 observations:[]};
function add(session,scenario,reviewer,comprehension,critical,access){
 records.observations.push({session,scenario,reviewer,comprehension,critical,access});
}
add("session-a","S01","coder-a","understood","absent","none-reported");
add("session-a","S01","coder-b","understood","absent","none-reported");
add("session-a","S02","coder-a","partial","absent","barrier-reported");
add("session-a","S02","coder-b","misunderstood","present","none-reported");
add("session-a","S05","coder-a","not-assessed","not-assessed","barrier-reported");
add("session-c","S02","coder-a","understood","absent","none-reported");
add("session-c","S07","coder-a","misunderstood","present","not-assessed");
add("session-c","S07","coder-b","misunderstood","present","not-assessed");
add("session-e","S04","coder-a","understood","absent","none-reported");
add("session-e","S08","coder-a","partial","absent","none-reported");
add("session-e","S08","coder-b","partial","absent","none-reported");
add("session-e","S14","coder-b","understood","absent","none-reported");
export {plan,records};
