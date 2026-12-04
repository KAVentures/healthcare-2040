import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {solve,oracle,bounds,edges,audit,stress} from './model.mjs';
const zero=[0,0,0,0,0];
test('three copies from one origin are not distinct-origin corroboration',()=>{
 const p={records:[0,1,2].map(file=>({file,origin:0,label:'R'})),edges:edges(3,0),confirmed:edges(3,0),unique:true};
 const z=bounds(solve(p,zero),1,0);
 assert.equal(z.overstatementCertain,true);assert.deepEqual(z.ranges.twoFiles,[1,1]);assert.deepEqual(z.ranges.twoOrigins,[0,0]);
});
test('transitive missing pair cannot be ignored',()=>{
 const p={records:[0,1,2].map(file=>({file,origin:file,label:'R'})),edges:[[0,1],[1,2]],confirmed:[[0,1],[1,2]],unique:true};
 assert.equal(bounds(solve(p,zero),3,0).status,'incompatible');
 assert.equal(bounds(solve(p,[1,0,0,0,0]),3,0).ranges.affected[0],1);
});
test('within-file duplicates optional',()=>{
 const p={records:[{file:0,origin:0,label:'R'},{file:0,origin:0,label:'R'}],edges:[[0,1]],confirmed:[[0,1]],unique:true};
 assert.equal(bounds(solve(p,zero),2,0).status,'incompatible');
 assert.deepEqual(bounds(solve({...p,unique:false},zero),1,0).ranges.supported,[1,1]);
});
test('scope and budget refusal',()=>{
 const p={records:[{file:0,origin:0,label:'R'}],edges:[],confirmed:[],unique:true},s=solve(p,zero);
 assert.equal(bounds(s,1,null).ranges.affected[1],null);
 assert.throws(()=>bounds(s,1,0,[1,0,0,0,0]));
});
test('empty record set',()=>{const p={records:[],edges:[],confirmed:[],unique:true};assert.deepEqual(solve(p,zero).tuples,oracle(p,zero));assert.deepEqual(bounds(solve(p,zero),0,0).ranges.actualFraction,[null,null]);});
test('saved exhaustive verification and stress reproducible',()=>{
 const x=JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url),'utf8'));
 assert.deepEqual(audit(),x.audit);assert.deepEqual(stress(),x.stress);
});
