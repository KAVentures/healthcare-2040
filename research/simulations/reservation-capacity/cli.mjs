import {readFileSync} from 'node:fs';
import {POLICIES,run,compare,grid} from './model.mjs';
const mode=process.argv[2]||'summary';
const c={horizon:64,incident:8,duration:20,cohort:72,lag:3,forecast:4,shock:'correlated',ordinary:4,permission:'revoked'};
if(mode==='summary')console.log(JSON.stringify(grid(),null,2));
else if(mode==='verify'){
 const expected=JSON.parse(readFileSync(new URL('./summary.json',import.meta.url),'utf8'));
 const actual=grid();
 if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error('Committed summary differs from model');
 console.log('Verified '+actual.runs+' runs and '+actual.assertions+' in-model assertions; synthetic only.');
}else if(mode==='case'){
 const id=process.argv[3]||'reservation-ordinary-first';
 const config=process.argv[4]?JSON.parse(process.argv[4]):c;
 const result=run(config,id,true);
 console.log(JSON.stringify({result,comparison:compare(run(config,'local-only'),result)},null,2));
}else if(mode==='example'){
 const base=run(c,'local-only');
 console.log(JSON.stringify(POLICIES.map(p=>{const x=run(c,p.id);return {result:x,comparison:compare(base,x)}}),null,2));
}else throw Error('Expected summary, verify, case or example');
