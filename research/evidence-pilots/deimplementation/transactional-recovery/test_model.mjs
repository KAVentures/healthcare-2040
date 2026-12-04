import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {store,transaction,deliver,assertDB,trace,experiment,audit} from './model.mjs';
test('before and after commit ambiguity',()=>{
 const d=store(),e=trace('o0')[0];
 assert.equal(transaction(d,e,0,'before').db,d);
 const a=transaction(d,e,0,'after');assert.equal(a.status,'unknown-after-commit');
 assert.equal(a.db.obligations.o0.phase,'open');
 const b=transaction(a.db,e,a.db.version,'none');assert.equal(b.status,'duplicate');
 assert.equal(b.db.obligations.o0.next,2);
});
test('stale writer rejected',()=>{const d=transaction(store(),trace('o0')[0],0,'none').db;assert.equal(transaction(d,trace('o1')[0],0,'none').status,'stale');});
test('unknown acknowledgement and idempotent retry',()=>{
 let d=store();for(const e of trace('o0'))d=transaction(d,e,d.version,'none').db;
 const a=deliver(d,{keys:{},count:0},'o0:e2','after','idempotent');
 const b=deliver(a.db,a.sink,'o0:e2','none','idempotent');
 assert.equal(b.sink.count,1);assert.equal(b.db.outbox['o0:e2'].status,'sent');
 assertDB(b.db);
});
test('distinct obligation keys',()=>{
 let d=store();for(const k of ['o0','o1'])for(const e of trace(k))d=transaction(d,e,d.version,'none').db;
 assert.equal(Object.keys(d.outbox).length,6);
});
test('focused and full saved experiment',()=>{
 const s=JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url),'utf8'));
 assert.equal(audit(),s.focused);assert.deepEqual(experiment(),s.experiment);
});
