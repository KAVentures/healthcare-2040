import fs from 'node:fs';
import {verificationGrid,dependencyGrid,numericAudit} from './model.mjs';
const v=verificationGrid(),d=dependencyGrid(),audit=numericAudit();
const out={verification:v.stats,distinctTailInputs:v.distinctTailInputs,dependency:d.stats,audit};
const csv=r=>[Object.keys(r[0]).join(','),...r.map(x=>Object.values(x).join(','))].join('\n')+'\n';
fs.writeFileSync(new URL('./regenerated_summary.json',import.meta.url),JSON.stringify(out,null,2)+'\n');
fs.writeFileSync(new URL('./fixtures/verification.csv',import.meta.url),csv(v.sample));
fs.writeFileSync(new URL('./fixtures/dependency.csv',import.meta.url),csv(d.sample));
console.log(v.stats.rows,d.stats.rows,audit.checks);
