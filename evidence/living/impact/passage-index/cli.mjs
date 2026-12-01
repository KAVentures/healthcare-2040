import {readFileSync,readdirSync,writeFileSync,realpathSync,lstatSync} from "node:fs";
import {resolve,relative,sep} from "node:path";
import {registry,indexDocuments,inventory,impact} from "./model.mjs";
const args=process.argv.slice(2);
const mode=args.shift()||"inventory";
const root=realpathSync(resolve(process.env.HC2040_ROOT||"."));
const json=p=>JSON.parse(readFileSync(resolve(root,p),"utf8"));
const read=p=>readFileSync(resolve(root,p),"utf8");
const reg=registry(read("evidence/SOURCES.md"),json("evidence/claims.json").claims,
 json("evidence/living/recommendations.json").recommendations,json("blueprint/editorial/chapter-registry.json").themes,json("evidence/audit/SOURCE_ALIASES.json"));
const excluded=new Set([".git",".github","node_modules",".venv","__pycache__","dist","build"]);
function walk(dir){
 return readdirSync(dir,{withFileTypes:true}).flatMap(e=>{
  if(excluded.has(e.name)||e.isSymbolicLink())return [];
  const full=resolve(dir,e.name);
  if(e.isDirectory())return walk(full);
  return e.isFile()&&e.name.endsWith(".md")?[relative(root,full).split(sep).join("/")]:[];
 });
}
const snapshotScope="evidence/living/impact/passage-index/SCOPE.json";
const snapshotPath="evidence/living/impact/passage-index/SELECTED_INVENTORY.json";
const unresolvedPath="evidence/living/impact/passage-index/SELECTED_UNRESOLVED.json";
const selected=["check-selected","generate-selected"].includes(mode);
const paths=selected?json(snapshotScope).paths:walk(root).filter(p=>!p.startsWith("evidence/"));
const safe=p=>{
 if(typeof p!=="string"||!p.endsWith(".md")||p.split("/").some(x=>!x||x===".."||x==="."))throw Error("Invalid scope path");
 const full=resolve(root,p);
 if(!full.startsWith(root+sep)||realpathSync(full)!==full||!lstatSync(full).isFile())throw Error("Unsafe or missing Markdown path "+p);
 return {path:p,content:read(p)};
};
const index=indexDocuments(paths.map(safe),reg);
const v=inventory(index,reg);
if(mode==="inventory"){if(args.length)throw Error("Unexpected arguments");console.log(JSON.stringify(v,null,2))}
else if(mode==="impact"){console.log(JSON.stringify(impact(index,reg,args),null,2))}
else if(mode==="issues"){
 if(args.length)throw Error("Unexpected arguments");
 console.log(JSON.stringify(index.flatMap(d=>d.issues.map(i=>({path:d.path,...i}))),null,2));
}else if(mode==="unresolved"){
 if(args.length)throw Error("Unexpected arguments");
 console.log(JSON.stringify(index.flatMap(d=>d.passages.filter(p=>p.unresolved.length).map(p=>({path:d.path,line:p.line,heading:p.heading,unresolved:p.unresolved,excerpt:p.excerpt}))),null,2));
}else if(selected){
 if(args.length)throw Error("Unexpected arguments");
 // Scope snapshots are deliberately separate from a complete checkout inventory.
 const report=JSON.stringify(v,null,2)+"\n";
 const unresolved=JSON.stringify(index.flatMap(d=>d.passages.filter(p=>p.unresolved.length).map(p=>({path:d.path,line:p.line,heading:p.heading,unresolved:p.unresolved,excerpt:p.excerpt}))),null,2)+"\n";
 if(mode==="generate-selected"){writeFileSync(resolve(root,snapshotPath),report);writeFileSync(resolve(root,unresolvedPath),unresolved);}
 else if(read(snapshotPath)!==report||read(unresolvedPath)!==unresolved)throw Error("Selected inventory or unresolved queue is stale");
 console.log(JSON.stringify({scope:paths.length,passages:v.passages,issues:v.issues,unresolved:v.unresolved},null,2));
}else throw Error("Expected inventory, impact, issues, unresolved, check-selected or generate-selected");
