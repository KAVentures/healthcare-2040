import fs from 'node:fs';
import {run,audit} from './model.mjs';
const result=run();
const csv=rows=>[Object.keys(rows[0]).join(','),...rows.map(row=>Object.values(row).join(','))].join('\n')+'\n';
fs.writeFileSync(new URL('./regenerated_summary.json',import.meta.url),JSON.stringify({summary:result.stats,audit:audit()},null,2)+'\n');
fs.writeFileSync(new URL('./fixtures/designs.csv',import.meta.url),csv(result.designs));
fs.writeFileSync(new URL('./fixtures/heldout.csv',import.meta.url),csv(result.sample));
console.log(result.stats.contexts,result.stats.policyEvaluations);
