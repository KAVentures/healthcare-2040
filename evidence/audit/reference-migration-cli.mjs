#!/usr/bin/env node
// Dry-run by default; only write explicitly named Markdown paths.
// This is a conservative structural migration, NOT scientific verification.
import { readFileSync, readdirSync, writeFileSync, lstatSync, realpathSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { buildRegistry, migrate } from './reference-migration.mjs';
const args=process.argv.slice(2);
const mode=args.shift()||'check';
const root=realpathSync(resolve(args.shift()||'.'));
if(!['check','apply'].includes(mode))throw Error('Usage: node reference-migration-cli.mjs check ROOT [paths...] | apply ROOT paths...');
if(mode==='apply'&&!args.length)throw Error('Apply requires explicit file paths; no wildcard bulk mutation.');
const ignored=new Set(['.git','node_modules','.venv','__pycache__','dist','build']);
const excluded=(p)=>p.startsWith('evidence/')||p.startsWith('.github/');
const normalize=(p)=>p.split(sep).join('/');
const hash=(s)=>createHash('sha256').update(s).digest('hex');
function validatePath(p){
 const absolute=resolve(root,p);
 if(!absolute.startsWith(root+sep)||!absolute.endsWith('.md')||excluded(normalize(relative(root,absolute))))throw Error('Path outside migration scope: '+p);
 if(realpathSync(absolute)!==absolute||!lstatSync(absolute).isFile())throw Error('Symlinks and nonfiles excluded: '+p);
 return absolute;
}
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>{
 if(e.isSymbolicLink()||ignored.has(e.name))return [];
 const p=join(dir,e.name);if(excluded(normalize(relative(root,p))))return [];
 return e.isDirectory()?walk(p):e.isFile()&&e.name.endsWith('.md')?[p]:[];
});}
const sources=readFileSync(join(root,'evidence/SOURCES.md'),'utf8');
const claims=readFileSync(join(root,'evidence/claims.json'),'utf8');
const registry=buildRegistry(sources,claims);
const files=(args.length?[...new Set(args.map(validatePath))]:walk(root)).sort();
const staged=[];
for(const p of files){const before=readFileSync(p,'utf8');const result=migrate(normalize(relative(root,p)),before,registry);staged.push({p,beforeHash:hash(before),...result});}
const blocked=staged.filter(s=>!['changed','existing','no-explicit-external-anchor'].includes(s.status));
if(mode==='apply'&&blocked.length)throw Error('Unresolved mappings block this batch; use check to inspect.');
if(mode==='apply'){
 if(hash(readFileSync(join(root,'evidence/SOURCES.md'),'utf8'))!==hash(sources)||hash(readFileSync(join(root,'evidence/claims.json'),'utf8'))!==hash(claims))throw Error('Registry changed during planning.');
 for(const s of staged){if(hash(readFileSync(s.p,'utf8'))!==s.beforeHash)throw Error('Input changed: '+s.path);}
 for(const s of staged)if(s.status==='changed')writeFileSync(s.p,s.content,'utf8');
}
const totals={documents:staged.length,changed:0,existing:0,withoutExplicitAnchor:0,blocked:blocked.length,occurrences:0,definitions:0,supplemental:0};
for(const s of staged){if(s.status==='changed'){totals.changed++;totals.occurrences+=s.occurrences;totals.definitions+=s.definitions;totals.supplemental+=s.supplemental;}else if(s.status==='existing')totals.existing++;else if(s.status==='no-explicit-external-anchor')totals.withoutExplicitAnchor++;}
console.log(JSON.stringify({mode,scope:'Markdown outside evidence infrastructure and .github',sourceRegistrySha256:hash(sources),claimLedgerSha256:hash(claims),totals,documents:staged.map(({p,content,...rest})=>rest)},null,2));
process.exitCode=blocked.length?1:0;
