import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {solveComponents,verifyComponents} from './components.mjs';
test('large disconnected graph and global cap',()=>{const p={left:Array(64).fill('R'),right:Array(64).fill('R'),edges:Array.from({length:64},(_,i)=>[i,i]),forced:[],M:90,outside:0};const z=solveComponents(p);assert.equal(z.components,64);assert.equal(z.bounds.recoveredMin,64);assert.equal(z.bounds.recoveredMax,90);assert.equal(z.tuples.length,27);});
test('incompatible required edge preserved',()=>{const p={left:['N','R'],right:['A'],edges:[[0,0]],forced:[[0,0]],M:3,outside:0};assert.equal(solveComponents(p).bounds.status,'incompatible');});
test('saved component experiment reproduces',()=>{const x=JSON.parse(fs.readFileSync(new URL('./component-summary.json',import.meta.url),'utf8'));assert.deepEqual(verifyComponents(),x);});
