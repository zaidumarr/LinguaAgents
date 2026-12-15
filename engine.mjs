// LinguaAgents: tabular policy-gradient referential game. No pretrained model, API or dependencies.
export function createExperiment(seed=42, meanings=6, symbols=8) {
 let rng=Number(seed)>>>0;const random=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
 const matrix=(r,c)=>Array.from({length:r},()=>Array(c).fill(0));
 const speaker=matrix(meanings,symbols),listener=matrix(symbols,meanings),student=matrix(symbols,meanings);
 const labels=Array.from({length:meanings},(_,i)=>["sun","moon","tree","river","mountain","fire","cloud","stone"][i]||`concept-${i+1}`);
 const tokens=Array.from({length:symbols},(_,i)=>["ka","zu","mi","ra","vo","te","shi","no","lu","pa"][i]||`sig${i+1}`);
 function probs(row){const max=Math.max(...row),e=row.map(x=>Math.exp(x-max)),sum=e.reduce((a,b)=>a+b,0);return e.map(x=>x/sum)}
 function sample(p){let t=random();for(let i=0;i<p.length;i++){t-=p[i];if(t<0)return i}return p.length-1}
 function update(row,p,k,reward){for(let i=0;i<row.length;i++)row[i]=Math.max(-10,Math.min(10,row[i]+.32*reward*((i===k?1:0)-p[i])))}
 const best=row=>row.indexOf(Math.max(...row));
 let episodes=0,teaching=0,history=[],recent=[],studentRecent=[],last=null;
 function accuracy(learner){let score=0;for(let m=0;m<meanings;m++)if(best(learner[best(speaker[m])])===m)score++;return score/meanings}
 function train(n=1){for(let i=0;i<n;i++){const m=Math.floor(random()*meanings),sp=probs(speaker[m]),s=sample(sp),lp=probs(listener[s]),guess=sample(lp),ok=m===guess;
 update(speaker[m],sp,s,ok?1:-.25);update(listener[s],lp,guess,ok?1:-.25);episodes++;recent.push(ok?1:0);if(recent.length>100)recent.shift();last={meaning:labels[m],signal:tokens[s],guess:labels[guess],success:ok,phase:"emergence"};if(episodes%100===0)history.push({episode:episodes,accuracy:accuracy(listener)});}
 return state()}
 function teach(n=1){for(let i=0;i<n;i++){const m=Math.floor(random()*meanings),s=best(speaker[m]),p=probs(student[s]),guess=sample(p),ok=guess===m;update(student[s],p,guess,ok?1:-.25);teaching++;studentRecent.push(ok?1:0);if(studentRecent.length>100)studentRecent.shift();last={meaning:labels[m],signal:tokens[s],guess:labels[guess],success:ok,phase:"teaching"};}return state()}
 function state(){return {decoder:Object.fromEntries(tokens.map((token,i)=>[token,labels[best(listener[i])]])),seed,episodes,teaching,chance:1/meanings,accuracy:accuracy(listener),studentAccuracy:accuracy(student),recent:recent.length?recent.reduce((a,b)=>a+b,0)/recent.length:null,studentRecent:studentRecent.length?studentRecent.reduce((a,b)=>a+b,0)/studentRecent.length:null,lexicon:labels.map((meaning,m)=>{let s=best(speaker[m]);return {meaning,signal:tokens[s],listener:labels[best(listener[s])],student:labels[best(student[s])],confidence:probs(speaker[m])[s]}}),history:history.slice(-100),last}}
 function runResearch(seed=42,rounds=6000,generations=3){
 if(!Number.isInteger(rounds)||rounds<1||rounds>20000||!Number.isInteger(generations)||generations<0||generations>5)throw RangeError("Use 1–20000 rounds and 0–5 generations");
 let rng=Number(seed)>>>0;const random=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
 const train=[],holdout=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)(a===b?holdout:train).push([a,b]);
 const argmax=x=>x.indexOf(Math.max(...x));
 function network(){const init=()=>random()*.4-.2;const w=Array.from({length:5},()=>Array.from({length:3},init)),v=Array.from({length:3},()=>Array.from({length:5},init));return {forward(x){const h=w.map(row=>Math.tanh(row[x])),z=v.map(row=>row.reduce((sum,n,j)=>sum+n*h[j],0)),max=Math.max(...z),e=z.map(n=>Math.exp(n-max)),total=e.reduce((a,b)=>a+b,0);return {h,p:e.map(n=>n/total),x}},learn(f,target,reward){const d=f.p.map((p,k)=>(Number(k===target)-p)*reward*.18),dh=f.h.map((h,j)=>(1-h*h)*d.reduce((sum,n,k)=>sum+n*v[k][j],0));for(let k=0;k<3;k++)for(let j=0;j<5;j++)v[k][j]=Math.max(-8,Math.min(8,v[k][j]+d[k]*f.h[j]));for(let j=0;j<5;j++)w[j][f.x]=Math.max(-8,Math.min(8,w[j][f.x]+dh[j]));}}}
 const pair=()=>({s:[network(),network()],l:[network(),network()]});
 function sample(p){let r=random();for(let i=0;i<p.length;i++){r-=p[i];if(r<0)return i}return p.length-1}
 const signal=(p,x)=>x.map((a,i)=>argmax(p.s[i].forward(a).p));
 const decode=(p,z)=>z.map((a,i)=>argmax(p.l[i].forward(a).p));
 const equal=(a,b)=>a.every((x,i)=>x===b[i]);
 const accuracy=(sender,receiver,examples)=>examples.filter(x=>equal(x,decode(receiver,signal(sender,x)))).length/examples.length;
 let current=pair();for(let t=0;t<rounds;t++){const x=train[Math.floor(random()*train.length)],sf=x.map((a,i)=>current.s[i].forward(a)),z=sf.map(f=>sample(f.p)),lf=z.map((a,i)=>current.l[i].forward(a)),y=lf.map(f=>sample(f.p)),r=equal(x,y)?1:-.25;sf.forEach((f,i)=>current.s[i].learn(f,z[i],r));lf.forEach((f,i)=>current.l[i].learn(f,y[i],r));}
 const history=[{generation:0,train:accuracy(current,current,train),heldout:accuracy(current,current,holdout),teacherCross:null,agreement:null}];
 for(let g=1;g<=generations;g++){const child=pair();for(let t=0;t<rounds;t++){const x=train[Math.floor(random()*train.length)],z=signal(current,x);x.forEach((a,i)=>{const f=child.s[i].forward(a);child.s[i].learn(f,z[i],1);const l=child.l[i].forward(z[i]),y=sample(l.p);child.l[i].learn(l,y,y===a?1:-.25);});}history.push({generation:g,train:accuracy(child,child,train),heldout:accuracy(child,child,holdout),teacherCross:accuracy(current,child,holdout),agreement:[...train,...holdout].filter(x=>equal(signal(current,x),signal(child,x))).length/9});current=child;}
 return {schema:"lingua-compositional-v1",seed:Number(seed)>>>0,rounds,generations,baseline:1/9,architecture:"factorized two-slot 3→5→3 tanh policies",trainingPairs:train,heldoutPairs:holdout,history,lexicon:[...train,...holdout].map(x=>({concept:x,signal:signal(current,x),decoded:decode(current,signal(current,x)),heldout:x[0]===x[1]}))};
}
 return {train,teach,state,runResearch,compare(other){const a=state(),b=other.state();const cross=(sender,receiver)=>sender.lexicon.filter(row=>receiver.decoder[row.signal]===row.meaning).length/sender.lexicon.length;return {aToA:cross(a,a),aToB:cross(a,b),bToA:cross(b,a),bToB:cross(b,b),agreement:a.lexicon.filter(row=>b.lexicon.some(x=>x.meaning===row.meaning&&x.signal===row.signal)).length/a.lexicon.length};}}
}
