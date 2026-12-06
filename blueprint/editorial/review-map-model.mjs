// Deterministic manuscript structure audit. Not scientific verification.
export const EDITIONS = ["policymakers", "healthcare-professionals", "public"];
const knownId = (prefix, id) => typeof id === "string" && new RegExp("^" + prefix + "\\d+$").test(id);
const escapeCell = value => String(value).replaceAll("|", "\\|");
const slug = value => value.toLowerCase().replace(/[^\p{L}\p{N}\p{M} _-]/gu, "").replace(/ /g, "-");

// Ignore fenced Markdown examples. Heading and reference parsing is deliberately
// restricted to the repository's documented ATX headings / named footnotes.
function linesOutsideFences(body) {
  let fence = null;
  const result = [];
  for (const [i, line] of body.split(/\r?\n/).entries()) {
    const marker = line.match(/^ {0,3}(\x60{3,}|~{3,})(.*)$/);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = null;
      continue;
    }
    if (marker) { fence = marker[1]; continue; }
    result.push({ line, number: i + 1 });
  }
  return result;
}

export function inspectBook(body, sourceIDs) {
  const headings = [], used = new Map(), definitions = new Map(), errors = [];
  const anchors = new Set();
  for (const {line, number} of linesOutsideFences(body)) {
    const heading = line.match(/^(#{1,6})[ \t]+(.+?)\s*$/);
    if (heading) {
      const title = heading[2].replace(/[ \t]+#+[ \t]*$/, "");
      const base = slug(title);
      let anchor = base, n = 0;
      while (anchors.has(anchor)) anchor = base + "-" + (++n);
      anchors.add(anchor);
      headings.push({ title, level: heading[1].length, anchor, line: number });
    }
    const def = line.match(/^\[\^([^\]]+)\]:[ \t]*(.*)$/);
    if (def) {
      const id = def[1].toLowerCase();
      if (definitions.has(id)) errors.push({kind:"duplicate-definition", id, line:number});
      definitions.set(id, number);
      if (/^hc-e\d+$/.test(id)) {
        const source = id.slice(3).toUpperCase();
        if (!sourceIDs.has(source)) errors.push({kind:"unknown-source",id,line:number});
        const expected = "../../evidence/SOURCES.md#" + source.toLowerCase();
        const links = [...def[2].matchAll(/\]\(([^)\s]+)\)/g)].map(m=>m[1]);
        if (!links.includes(expected)) errors.push({kind:"missing-canonical-link",id,line:number});
      }
      continue;
    }
    for (const match of line.matchAll(/\[\^([^\]]+)\](?!:)/g)) {
      const id = match[1].toLowerCase();
      if (!used.has(id)) used.set(id, number);
    }
  }
  for (const [id,line] of used) if (!definitions.has(id)) errors.push({kind:"unresolved-footnote",id,line});
  for (const [id,line] of definitions) if (!used.has(id)) errors.push({kind:"unused-definition",id,line});
  return {headings, errors, words:body.trim() ? body.trim().split(/\s+/).length : 0, definitions:definitions.size};
}

export function resolveHeading(reference, headings) {
  if (typeof reference !== "string" || !reference.trim()) throw Error("missing chapter reference");
  if (/^[\d, –-]+$/.test(reference)) {
    const nums = new Set();
    for (const piece of reference.split(",")) {
      const match = piece.trim().match(/^(\d+)(?:\s*[–-]\s*(\d+))?$/);
      if (!match) throw Error("invalid chapter range: " + reference);
      const start = Number(match[1]), end = Number(match[2] ?? match[1]);
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 1 || end < start || end - start > 100) throw Error("invalid chapter bounds: " + reference);
      for (let n=start; n<=end; n++) nums.add(n);
    }
    return [...nums].map(n=>{
      const found=headings.filter(h=>h.level===2 && h.title.startsWith(n+". "));
      if(found.length!==1) throw Error("ambiguous or missing numbered chapter " + n);
      return found[0];
    });
  }
  const exact=headings.filter(h=>h.title===reference);
  if(exact.length===1)return exact;
  if(exact.length>1)throw Error("ambiguous exact heading: "+reference);
  const legacy=reference.replace(/ \(before [^)]+\)$/,"");
  const found=headings.filter(h=>h.title===legacy);
  if(found.length!==1)throw Error("ambiguous or missing heading: "+reference);
  return found;
}

export function compileReview({sourceText, claims, registry, books}) {
  const errors=[], sourceIDs=new Set(), claimIDs=new Set(), themeIDs=new Set(), covered=new Set();
  for(const [,id] of sourceText.matchAll(/^## (E\d+)[ \t]*\r?$/gm)){
    if(sourceIDs.has(id))errors.push({kind:"duplicate-source",id});
    sourceIDs.add(id);
  }
  if(!sourceIDs.size)errors.push({kind:"empty-source-register"});
  for(const c of claims){
    if(!knownId("C",c.id)||claimIDs.has(c.id))errors.push({kind:"invalid-or-duplicate-claim",id:c.id});
    claimIDs.add(c.id);
  }
  if(!claimIDs.size)errors.push({kind:"empty-claim-register"});
  if(!Array.isArray(registry.themes)||!registry.themes.length)errors.push({kind:"empty-theme-register"});
  const editions={};
  for(const k of EDITIONS){
    if(registry.editions?.[k]!=="blueprint/"+k+"/BOOK.md")errors.push({kind:"unexpected-edition-path",edition:k});
    if(typeof books[k]!=="string"||!books[k].trim()){errors.push({kind:"missing-book",edition:k});continue;}
    const b=inspectBook(books[k],sourceIDs);
    editions[k]=b;
    errors.push(...b.errors.map(e=>({...e,edition:k})));
  }
  const rows=[];
  for(const t of registry.themes??[]){
    if(!knownId("T",t.id)||themeIDs.has(t.id))errors.push({kind:"invalid-or-duplicate-theme",id:t.id});
    themeIDs.add(t.id);
    if(typeof t.title!=="string"||!t.title.trim())errors.push({kind:"missing-theme-title",id:t.id});
    const cs=Array.isArray(t.claims)?t.claims:[];
    if(new Set(cs).size!==cs.length)errors.push({kind:"duplicate-theme-claim",id:t.id});
    for(const c of cs){
      if(!claimIDs.has(c))errors.push({kind:"unknown-theme-claim",theme:t.id,id:c});
      else covered.add(c);
    }
    const byEdition={};
    for(const k of EDITIONS){
      if(!editions[k])continue;
      try{byEdition[k]=resolveHeading(t.chapters?.[k],editions[k].headings);}
      catch(e){errors.push({kind:"unresolved-heading",theme:t.id,edition:k,message:e.message});}
    }
    rows.push({id:t.id,title:t.title,claims:cs.length,byEdition});
  }
  for(const id of claimIDs)if(!covered.has(id))errors.push({kind:"unmapped-claim",id});
  const summary={sources:sourceIDs.size,claims:claimIDs.size,themes:themeIDs.size,editionEntries:themeIDs.size*EDITIONS.length,headingReferences:rows.reduce((s,t)=>s+Object.values(t.byEdition).reduce((n,a)=>n+a.length,0),0),editions:Object.fromEntries(Object.entries(editions).map(([k,b])=>[k,{words:b.words,definitions:b.definitions}]))};
  return {errors,summary,rows};
}

export function mapRows(result) {
  if(result.errors.length)throw Error("invalid review structure");
  return result.rows.map(t=>"| "+t.id+": "+escapeCell(t.title)+" | "+t.claims+" | "+EDITIONS.map(k=>t.byEdition[k].map(h=>"["+escapeCell(h.title)+"](../"+k+"/BOOK.md#"+h.anchor+")").join("; ")).join(" | ")+" |");
}

// Check only generated row material and per-edition audit counts. The historical
// revision, surrounding prose and editorial interpretation remain human-owned.
export function checkMap(result, mapText) {
  if(result.errors.length)return [...result.errors];
  const errors=[];
  const observed=linesOutsideFences(mapText).map(x=>x.line).filter(l=>/^\| T\d+:/.test(l));
  const expected=mapRows(result);
  const actualById=new Map();
  for(const row of observed){
    const id=row.match(/^\| (T\d+):/)[1];
    if(actualById.has(id))errors.push({kind:"duplicate-map-row",id});
    actualById.set(id,row);
  }
  for(const row of expected){
    const id=row.match(/^\| (T\d+):/)[1];
    if(actualById.get(id)!==row)errors.push({kind:"stale-or-missing-map-row",id});
    actualById.delete(id);
  }
  for(const id of actualById.keys())errors.push({kind:"unexpected-map-row",id});
  for(const k of EDITIONS){
    const count=result.summary.editions[k].definitions;
    const prefix="| "+k+" | ";
    const stats=mapText.split(/\r?\n/).filter(l=>l.startsWith(prefix));
    const cells=stats[0]?.split("|").slice(1,-1).map(s=>s.trim())??[];
    // Historical whitespace counts include trailing newline as an extra token.
    // Accept that existing convention as well as a trimmed count.
    const expectedWords=result.summary.editions[k].words;
    const wordCount=Number(cells[1]);
    if(stats.length!==1||cells.length!==8||!(wordCount===expectedWords||wordCount===expectedWords+1)||Number(cells[2])!==count||cells.slice(3).some(x=>x!=="0"))errors.push({kind:"stale-or-invalid-map-counts",edition:k});
  }
  return errors;
}
