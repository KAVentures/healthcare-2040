import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {solve,capacity,evaluate,roster,scenario,audit,run} from './model.mjs';
test('role constraints preserve ordinary and recovery reserves',()=>{const x={gross:[10,8,7],ordinary:[5,4,4],recovery:[2,1,2],mult:[1,1,1]};assert.deepEqual(capacity(x),[3,3,1]);const s=[{id:'a',N:2,min:1,p:.5,cost:[1,1,2]}];assert.equal(solve(s,[x],'robust').status,'infeasible');assert.equal(solve(s,[x],'pooled').status,'feasible');assert.equal(evaluate(s,[1],x).feasible,false);});
test('robust plan obeys declared challenges',()=>{const s=roster(0,1,0),sc=[scenario(0,0,0,0),scenario(0,0,3,3)];const p=solve(s,sc,'robust');if(p.status==='feasible')for(const x of sc)assert.ok(evaluate(s,p.n,x).feasible);});
test('invalid inputs',()=>{assert.throws(()=>solve([],[],'nominal'));assert.throws(()=>solve(roster(0,1,0),[scenario(0,0,0,0)],'bad'));});
test('finite audit and saved summary',()=>{const x=JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url),'utf8'));assert.equal(audit(),x.checks);assert.deepEqual(run().stats,x.stats);});
