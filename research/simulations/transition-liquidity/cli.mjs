import {readFileSync} from "node:fs";
import {solve,scenario,summarize,grid,csv,verify} from "./model.mjs";
const examples=JSON.parse(readFileSync(new URL("./examples.json",import.meta.url),"utf8"));
const mode=process.argv[2]||"summary";
if(mode==="verify")console.log(verify());
else if(mode==="summary")process.stdout.write(csv(examples.map(summarize)));
else if(mode==="sensitivity")process.stdout.write(csv(grid()));
else if(mode==="trajectories")process.stdout.write(csv(examples.flatMap(s=>{const r=solve(scenario(s));return r.trace.map((z,i)=>({scenario:s.id,...z,transfer:r.witness?r.witness[i].transfer_B_to_A:null,balance_A:r.witness?r.witness[i].balance_A:null,balance_B:r.witness?r.witness[i].balance_B:null}))})));
else throw Error("unknown mode");
