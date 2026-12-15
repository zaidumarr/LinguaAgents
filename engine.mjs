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
 return {train,teach,state,compare(other){const a=state(),b=other.state();const cross=(sender,receiver)=>sender.lexicon.filter(row=>receiver.decoder[row.signal]===row.meaning).length/sender.lexicon.length;return {aToA:cross(a,a),aToB:cross(a,b),bToA:cross(b,a),bToB:cross(b,b),agreement:a.lexicon.filter(row=>b.lexicon.some(x=>x.meaning===row.meaning&&x.signal===row.signal)).length/a.lexicon.length};}}
}
