import {readFileSync} from "node:fs";
import {audit,verify,subsetGrid} from "./model.mjs";

const mode=process.argv[2]||"fixture";
try {
  if(mode==="verify")console.log(JSON.stringify(verify(),null,2));
  else if(mode==="subsets")console.log(JSON.stringify(subsetGrid(),null,2));
  else if(mode==="fixture"){
    const path=process.argv[3]||new URL("./fixture.json",import.meta.url);
    console.log(JSON.stringify(audit(JSON.parse(readFileSync(path,"utf8"))),null,2));
  }else throw Error("Unknown mode");
}catch(e){
  console.error(e.message);
  process.exitCode=1;
}
