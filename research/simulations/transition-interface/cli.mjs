import {configurations,simulate,grid,csv,verify} from "./model.mjs";
const mode=process.argv[2]||"summary";
if(mode==="verify"){console.log(verify());}else if(mode==="grid"){process.stdout.write(csv(grid()));}else if(["summary","weekly"].includes(mode)){const rows=configurations().flatMap(({id,config})=>simulate(config)[mode==="weekly"?"rows":"summary"].map(r=>({scenario:id,...r})));process.stdout.write(csv(rows));}else{throw Error("Expected summary, weekly, grid or verify");}
