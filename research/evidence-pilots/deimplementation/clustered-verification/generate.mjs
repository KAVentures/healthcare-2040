import fs from 'node:fs';
import {settingsGrid,auditGrid,coverageAudit,summarize} from './model.mjs';
const rows=settingsGrid(),audits=auditGrid();
const path=new URL('./',import.meta.url);
const csv=(r)=>[Object.keys(r[0]).join(','),...r.map(x=>Object.values(x).join(','))].join('\n')+'\n';
fs.writeFileSync(new URL('all_cluster_settings.csv',path),csv(rows));
fs.writeFileSync(new URL('all_audit_settings.csv',path),csv(audits));
fs.writeFileSync(new URL('regenerated_summary.json',path),JSON.stringify({summary:summarize(rows,audits),audit:coverageAudit()},null,2)+'\n');
console.log(rows.length,audits.length);
