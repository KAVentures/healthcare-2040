import {demands,partition,robust,invariants,configs,run,verify} from "./model.mjs";
const all=[];let checks=0;for(const d of demands){const p=partition(d);checks+=p.checks;all.push(...p.rows);}checks+=invariants(all,robust(all));
const q=[...configs()].find(q=>q.id==="steady/medium/none/local/oldest/adverse/assist");if(!q)throw Error("missing adverse fixture");const x=run(q);if(!x.events.some(e=>e.stage==="V")||!x.events.some(e=>e.stage==="W"))throw Error("adverse verification or rework absent");console.log(checks+" grid assertions plus adverse fixture");
