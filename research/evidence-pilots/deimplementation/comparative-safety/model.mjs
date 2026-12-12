function integer(x,name,min=0){
  if(!Number.isSafeInteger(x)||x<min)throw new RangeError(name);
}

function prob(x,name,open=false){
  if(!Number.isFinite(x)||x<0||x>1||(open&&(x===0||x===1)))throw new RangeError(name);
}

function counts(n,k){
  integer(n,"n",1);
  integer(k,"k");
  if(k>n)throw new RangeError("events exceed cohort");
}

function cdf(k,n,p){
  counts(n,k);
  prob(p,"p");
  if(k===n||p===0)return 1;
  if(p===1)return 0;
  let term=n*Math.log1p(-p);
  let largest=term;
  let scaled=1;
  const odds=Math.log(p)-Math.log1p(-p);
  for(let i=1;i<=k;i++){
    term+=Math.log(n-i+1)-Math.log(i)+odds;
    if(term>largest){
      scaled=scaled*Math.exp(largest-term)+1;
      largest=term;
    }else{
      scaled+=Math.exp(term-largest);
    }
  }
  return Math.min(1,Math.exp(largest+Math.log(scaled)));
}

function upper(n,k,alpha=.025){
  counts(n,k);
  prob(alpha,"alpha",true);
  if(k===n)return 1;
  if(k===0)return -Math.expm1(Math.log(alpha)/n);
  let lo=0,hi=1;
  for(let i=0;i<53;i++){
    const p=(lo+hi)/2;
    if(cdf(k,n,p)>alpha)lo=p;
    else hi=p;
  }
  return hi;
}

function lower(n,k,alpha=.025){
  counts(n,k);
  prob(alpha,"alpha",true);
  if(k===0)return 0;
  if(k===n)return Math.exp(Math.log(alpha)/n);
  // Invert the complementary lower tail directly; avoid summing n-k terms.
  let lo=0,hi=1;
  for(let i=0;i<53;i++){
    const p=(lo+hi)/2;
    if(cdf(k-1,n,p)>1-alpha)lo=p;
    else hi=p;
  }
  return lo;
}

function arm(n,o,k,alpha=.025){
  counts(n,k);
  integer(o,"observed");
  if(o<k||o>n)throw new RangeError("invalid ascertainment");
  const missing=n-o;
  return {
    n,o,k,missing,
    logicalLower:k/n,
    logicalUpper:(k+missing)/n,
    lower:lower(n,k,alpha),
    upper:upper(n,k+missing,alpha),
    completeCaseUpper:o?upper(o,k,alpha):null
  };
}

function difference(a,b){
  return {
    logicalLower:a.logicalLower-b.logicalUpper,
    logicalUpper:a.logicalUpper-b.logicalLower,
    lower:a.lower-b.upper,
    upper:a.upper-b.lower
  };
}

function compare(a,b,alpha=.05){
  prob(alpha,"alpha",true);
  return difference(arm(a.n,a.o,a.k,alpha/2),arm(b.n,b.o,b.k,alpha/2));
}

function clusterLogZero(k,m,r,share){
  integer(k,"clusters",1);
  integer(m,"size",1);
  prob(r,"marginal risk");
  prob(share,"shared fraction");
  if(r===0)return 0;
  if(r===1)return -Infinity;
  const q=r*share;
  // q is probability of an all-member failure, conditional individual risk is p.
  const p=(r-q)/(1-q);
  return k*(Math.log1p(-q)+m*Math.log1p(-p));
}

function clusterUpper(k,m,share,alpha=.05){
  prob(alpha,"alpha",true);
  // Validation even at endpoints.
  clusterLogZero(k,m,0,share);
  let lo=0,hi=1;
  for(let i=0;i<53;i++){
    const r=(lo+hi)/2;
    if(clusterLogZero(k,m,r,share)>Math.log(alpha))lo=r;
    else hi=r;
  }
  return hi;
}

function lookPlan(alpha,looks,endpoints,groups){
  prob(alpha,"alpha",true);
  integer(looks,"looks",1);
  integer(endpoints,"endpoints",1);
  integer(groups,"groups",1);
  const claims=looks*endpoints*groups;
  integer(claims,"claims",1);
  return {claims,comparisonAlpha:alpha/claims,armAlpha:alpha/(2*claims)};
}

function statsGrid(){
  const output=[];
  for(const n of [100,300,1000,3000,10000]){
    const states=[];
    for(const missing of [0,.001,.005,.01,.025,.05]){
      for(const rate of [0,.001,.002,.005,.01]){
        const o=n-Math.floor(n*missing);
        const k=Math.floor(o*rate);
        states.push({missing,rate,...arm(n,o,k)});
      }
    }
    for(const a of states){
      for(const b of states){
        const d=difference(a,b);
        if(d.upper+1e-10<d.logicalUpper||d.lower-1e-10>d.logicalLower)throw Error("interval ordering");
        for(const margin of [.001,.002,.005,.01]){
          output.push({
            n,missingA:a.missing,missingB:b.missing,rateA:a.rate,rateB:b.rate,
            eventsA:a.k,eventsB:b.k,observedA:a.o,observedB:b.o,margin,
            logical:d.logicalUpper,confidence:d.upper,
            logicalPass:d.logicalUpper<=margin,confidencePass:d.upper<=margin
          });
        }
      }
    }
  }
  return output;
}

function clusterGrid(){
  const output=[];
  for(const k of [5,10,20,50,100,200]){
    for(const m of [1,5,10,25,50,100]){
      for(const share of [0,.1,.25,.5,1]){
        for(const looks of [1,2,4,8]){
          const plan=lookPlan(.05,looks,1,1);
          const u=clusterUpper(k,m,share,plan.comparisonAlpha);
          const naive=upper(k*m,0,plan.comparisonAlpha);
          if(u+1e-10<naive)throw Error("cluster bound ordering");
          for(const margin of [.001,.002,.005,.01]){
            output.push({k,m,share,looks,margin,u,naive,pass:u<=margin,naivePass:naive<=margin});
          }
        }
      }
    }
  }
  return output;
}

function summarize(){
  const s=statsGrid(),c=clusterGrid();
  return {
    comparative:{
      rows:s.length,
      logicalPass:s.filter(x=>x.logicalPass).length,
      confidencePass:s.filter(x=>x.confidencePass).length,
      logicalOnly:s.filter(x=>x.logicalPass&&!x.confidencePass).length,
      bySize:[100,300,1000,3000,10000].map(n=>{
        const a=s.filter(x=>x.n===n);
        return {n,rows:a.length,logicalPass:a.filter(x=>x.logicalPass).length,confidencePass:a.filter(x=>x.confidencePass).length};
      })
    },
    cluster:{
      rows:c.length,
      pass:c.filter(x=>x.pass).length,
      naivePass:c.filter(x=>x.naivePass).length,
      naiveOnly:c.filter(x=>x.naivePass&&!x.pass).length,
      byShare:[0,.1,.25,.5,1].map(share=>{
        const a=c.filter(x=>x.share===share);
        return {share,rows:a.length,pass:a.filter(x=>x.pass).length,naiveOnly:a.filter(x=>x.naivePass&&!x.pass).length};
      })
    }
  };
}

function audit(){
  let checks=0;
  function check(condition,label){
    if(!condition)throw Error(label);
    checks++;
  }
  for(const n of [1,2,5,10,20]){
    for(let k=0;k<=n;k++){
      const u=upper(n,k),l=lower(n,k);
      check(l<=k/n+1e-12&&u>=k/n-1e-12,"observed rate enclosed");
      if(k<n)check(Math.abs(cdf(k,n,u)-.025)<1e-8,"upper inversion");
      if(k>0)check(Math.abs(cdf(k-1,n,l)-.975)<1e-8,"lower inversion");
    }
    for(const p of [.001,.01,.05,.1,.25,.5,.75,.9,.95,.99,.999]){
      let below=0,above=0,last=0;
      for(let k=0;k<=n;k++){
        const cum=cdf(k,n,p),mass=cum-last;
        last=cum;
        if(upper(n,k)<p-1e-12)below+=mass;
        if(lower(n,k)>p+1e-12)above+=mass;
      }
      check(below<=.025+1e-10,"upper coverage");
      check(above<=.025+1e-10,"lower coverage");
    }
  }
  for(const k of [1,5,20,100]){
    for(const m of [1,5,25,100]){
      check(Math.abs(clusterUpper(k,m,0)-upper(k*m,0,.05))<1e-10,"independent endpoint");
      check(Math.abs(clusterUpper(k,m,1)-upper(k,0,.05))<1e-10,"all shared endpoint");
      check(clusterUpper(k,m,.5)>=clusterUpper(k,m,.1)-1e-10,"shared monotonicity");
    }
  }
  check(compare({n:100,o:90,k:0},{n:100,o:100,k:0}).logicalUpper===.1,"missing bound");
  check(lookPlan(.05,4,2,3).claims===24,"multiplicity count");
  return checks;
}

export {cdf,upper,lower,arm,difference,compare,clusterLogZero,clusterUpper,lookPlan,statsGrid,clusterGrid,summarize,audit};
