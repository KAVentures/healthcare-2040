import {writeFileSync} from 'node:fs';
import {prepare, initial, advance, design} from '../replayable-audit-checkpoints/model.mjs';
const rows=[];
for(let seed=1;seed<=64;seed++)for(const mix of ['uniform','low'])for(const mode of ['predictable','all-prefix'])for(const cap of [0,1,3]){
 const D=prepare(design(seed,2+seed%3,6,mix,mode,cap));
 let c=initial(D);
 for(const steps of [0,1,4,12]){
  if(steps)c=advance(D,c,steps);
  rows.push(JSON.stringify({seed,mix,mode,requested_cap:cap,steps,design:D.d,certificate:c}));
 }
}
writeFileSync(new URL('./exchange.jsonl',import.meta.url),rows.join('\n')+'\n');
console.log(JSON.stringify({rows:rows.length}));
