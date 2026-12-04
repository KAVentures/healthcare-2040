import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ledger,ingest,reconstruct,projection,traces,experiment,audit} from './model.mjs';
test('gaps cannot be skipped',()=>{const t=traces()[0],l=ledger('ordered');ingest(l,t[3]);assert.equal(l.next,1);assert.equal(l.s.phase,'origin');for(const e of t.slice(0,3))ingest(l,e);assert.equal(l.next,5);});
test('reopen retains prior completion count and creates revision',()=>{const t=traces()[0],l=reconstruct('ordered',t);assert.equal(l.s.revision,1);assert.equal(l.s.completedCount,2);assert.equal(l.s.completion,'e8');});
test('conflict freezes automatic progress',()=>{const t=traces()[1],l=reconstruct('ordered',t.slice(0,2));const before=JSON.stringify(l.s);assert.equal(ingest(l,{...t[1],proof:false}),'conflict');assert.equal(projection(l).usable,false);for(const e of t.slice(2))ingest(l,e);assert.equal(JSON.stringify(l.s),before);});
test('reverse order converges',()=>{for(const t of traces())assert.deepEqual(reconstruct('ordered',[...t].reverse()).s,reconstruct('ordered',t).s);});
test('saved full experiment and audit reproducible',()=>{const s=JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url),'utf8'));assert.deepEqual(audit(),s.audit);assert.deepEqual(experiment(),s.experiment);});
