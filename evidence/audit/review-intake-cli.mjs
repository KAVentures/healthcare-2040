import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {validateReview,verifyReview} from "./review-intake.mjs";

const mode=process.argv[2];
if(mode==="verify"){
 console.log(verifyReview()+" synthetic review-intake assertions passed");
}else if(mode==="check"){
 const file=process.argv[3];
 if(!file)throw Error("Provide a reviewer record JSON path");
 const root=resolve(process.argv[4]||".");
 const claims=JSON.parse(readFileSync(resolve(root,"evidence/claims.json"),"utf8")).claims;
 const record=JSON.parse(readFileSync(file,"utf8"));
 const errors=validateReview(record,claims);
 if(errors.length){console.error(JSON.stringify(errors,null,2));process.exitCode=1;}
 else console.log("Structure accepted for editorial consideration only; no scientific status changed.");
}else{
 console.error("Expected verify or check <record.json> [repository-root]");
 process.exitCode=2;
}
