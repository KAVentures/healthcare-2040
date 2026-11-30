import {settings,configs,simulate,verify,csv} from "./model.mjs";
const [mode="summary",setting]=process.argv.slice(2);
if(mode==="verify"){console.log(verify());}else if(mode==="summary"){process.stdout.write(csv(configs().flatMap(c=>simulate(c).summary.map(s=>({...c,...s})))))}else if(mode==="weekly"&&settings().some(s=>s.id===setting)){process.stdout.write(csv(configs().filter(c=>c.setting===setting).flatMap(c=>simulate(c).rows.map(r=>({scenario:c.id,...r})))))}else throw Error("Expected summary, weekly <setting> or verify");
