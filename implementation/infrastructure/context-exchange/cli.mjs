import {fixture,alter,contextCases,recoveryFixture} from "./fixtures.mjs";
import {evaluate} from "./evaluate.mjs";
import {encodeA,encodeB,migrationAudit} from "./migration.mjs";
import {recoverySnapshot,recoveryFidelity} from "./recovery.mjs";
const mode=process.argv[2]??"context";
if(mode==="context"){
 console.log(JSON.stringify(evaluate(fixture()),null,2));
}else if(mode==="challenges"){
 console.log(JSON.stringify({synthetic:true,rows:contextCases.map(([kind,expected,reason])=>{const x=evaluate(alter(kind));return {kind,expected,actual:x.allRequiredUsable,expectedReason:reason,actualReason:x.rows[0].reason}})},null,2));
}else if(mode==="migration"){
 const p=fixture(),changed=fixture();changed.responses[0].records[0].value.number=99;
 console.log(JSON.stringify({synthetic:true,equal:migrationAudit(encodeA(p),encodeB(p)),historicChange:migrationAudit(encodeA(p),encodeB(changed))},null,2));
}else if(mode==="recovery"){
 const raw=process.argv[3]??"20";
 if(!/^\d+$/.test(raw)||!Number.isSafeInteger(Number(raw)))throw Error("nonnegative integer cutoff required");
 const f=recoveryFixture(),cutoff=Number(raw);
 console.log(JSON.stringify({synthetic:true,cutoff,rows:recoverySnapshot(f.rows,f.events,cutoff),fidelity:recoveryFidelity(f.rows,f.events,[...f.rows].reverse(),[...f.events].reverse(),[cutoff])},null,2));
}else throw Error("usage: cli.mjs [context|challenges|migration|recovery] [cutoff]");
