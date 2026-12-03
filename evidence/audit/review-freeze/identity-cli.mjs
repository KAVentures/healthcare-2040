import {readFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {resolve} from "node:path";
import {identityIndex,scanIdentityDefinitions,summarizeIdentities} from "./identity-audit.mjs";
const root=resolve(process.argv[2]??".");
const scope=JSON.parse(readFileSync(new URL("./expanded-review-20261203/SCOPE.json",import.meta.url),"utf8"));
if(!/^[a-f0-9]{40}$/.test(scope.base))throw Error("Invalid pinned revision");
const read=path=>{
 if(typeof path!=="string"||path.startsWith("/")||path.includes("\\")||path.split("/").some(p=>!p||p===".."||p==="."))throw Error("Invalid path");
 return execFileSync("git",["-C",root,"show",scope.base+":"+path],{encoding:"utf8",maxBuffer:32*1024*1024});
};
const index=identityIndex(read("evidence/SOURCES.md"));
const rows=scope.paths.flatMap(path=>scanIdentityDefinitions(path,read(path),index));
const result=summarizeIdentities(rows);
console.log(JSON.stringify({base:scope.base,documents:scope.paths.length,...result,externalVerification:false},null,2));
