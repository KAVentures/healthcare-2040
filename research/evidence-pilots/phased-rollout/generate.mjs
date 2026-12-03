import {mkdirSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {evaluate,gridRows} from './model.mjs';
const root=fileURLToPath(new URL('./grid/',import.meta.url));mkdirSync(root,{recursive:true});
const fields=["target","oracleFE","actualFE","observedFE","crudeObserved","concurrentObserved","lower","upper","support","weightSum","minWeight","timingBias","spilloverShift","missingShift"],parameters=["sequences","shape","secular","spill","missing","uptake","trend","volume"];
for(const s of [2,3,4,5])for(const group of [['constant','ramp'],['delayed','fade']]){const lines=[[...parameters,...fields].join(',')];for(const shape of group)for(const p of gridRows(s,shape)){const v=evaluate(p);lines.push([...parameters.map(k=>p[k]),...fields.map(k=>v[k].toFixed(6))].join(','));}writeFileSync(root+s+'-'+group.join('-')+'.csv',lines.join('\n')+'\n');}
