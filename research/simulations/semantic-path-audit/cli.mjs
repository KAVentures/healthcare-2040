import {readFileSync} from "node:fs";
import {audit,compactGrid,csv,verify} from "./model.mjs";
const examples=JSON.parse(readFileSync(new URL("./examples.json",import.meta.url),"utf8"));
const mode=process.argv[2]||"summary";
if(mode==="verify")console.log(verify());
else if(mode==="summary")process.stdout.write(csv(examples.map(x=>{const {steps,...r}=audit(x.path,x.declared);return {id:x.id,...r}})));
else if(mode==="steps")process.stdout.write(csv(examples.flatMap(x=>audit(x.path,x.declared).steps.map(s=>({id:x.id,...s})))));
else if(mode==="closed"||mode==="open")process.stdout.write(csv(compactGrid(mode)));
else throw Error("unknown mode");
