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

// Small manually aligned vocabulary. No English tokens are used as model inputs.
const MULTILINGUAL_WORDS={
 ur:['سورج','چاند','درخت','دریا','پہاڑ','آگ','بادل','پتھر'],
 ar:['شمس','قمر','شجرة','نهر','جبل','نار','سحابة','حجر'],
 ru:['солнце','луна','дерево','река','гора','огонь','облако','камень'],
 es:['sol','luna','árbol','río','montaña','fuego','nube','piedra'],
 de:['Sonne','Mond','Baum','Fluss','Berg','Feuer','Wolke','Stein'],
 ja:['太陽','月','木','川','山','火','雲','石']
};
export function multilingualExperiment(source='ur',target='ar',seed=42,rounds=6000,noise=0){
 if(!Object.hasOwn(MULTILINGUAL_WORDS,source)||!Object.hasOwn(MULTILINGUAL_WORDS,target)||source===target||!Number.isInteger(rounds)||rounds<0||rounds>20000||!Number.isFinite(noise)||noise<0||noise>1)throw new RangeError('Invalid experiment parameters');
 let state=Number(seed)>>>0;const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
 const shuffle=arr=>{arr=[...arr];for(let i=arr.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr;};
 const a=MULTILINGUAL_WORDS[source],b=MULTILINGUAL_WORDS[target],train=shuffle([0,1,2,3,4,5,6,7]).slice(0,6),heldout=[0,1,2,3,4,5,6,7].filter(i=>!train.includes(i));
 const probs=row=>{const m=Math.max(...row),e=row.map(v=>Math.exp(v-m)),sum=e.reduce((s,v)=>s+v,0);return e.map(v=>v/sum);};
 const sample=p=>{let x=random();for(let j=0;j<p.length;j++){x-=p[j];if(x<0)return j}return p.length-1;};
 // Agent policies use their own script as input and independently shuffled foreign output vocabularies.
 function agent(from,to){const candidates=shuffle(to),weights=new Map(from.map(word=>[word,Array(8).fill(0)]));return {candidates,weights};}
 const agents=[agent(a,b),agent(b,a)];
 function score(model,from,to,indices){let expected=0,top1=0,noisy=0,entropy=0;for(const i of indices){const p=probs(model.weights.get(from[i])),correct=model.candidates.indexOf(to[i]),max=Math.max(...p),ties=p.filter(x=>x===max).length;expected+=p[correct];top1+=p[correct]===max?1/ties:0;noisy+=(1-noise)*p[correct]+noise/8;entropy-=p.reduce((s,v)=>s+v*Math.log(v),0);}return {expected:expected/indices.length,top1:top1/indices.length,noisyExpected:noisy/indices.length,entropy:entropy/indices.length};}
 for(let t=0;t<rounds;t++){const i=train[Math.floor(random()*train.length)];for(let d=0;d<2;d++){const model=agents[d],from=d?b:a,to=d?a:b,row=model.weights.get(from[i]),p=probs(row),j=sample(p),reward=model.candidates[j]===to[i]?1:-.25;for(let k=0;k<row.length;k++)row[k]=Math.max(-10,Math.min(10,row[k]+.32*reward*((k===j?1:0)-p[k])));}}
 const directions=agents.map((model,d)=>{const from=d?b:a,to=d?a:b;return {from:d?target:source,to:d?source:target,training:score(model,from,to,train),heldout:score(model,from,to,heldout),words:from.map((word,i)=>{const p=probs(model.weights.get(word)),max=Math.max(...p);return {word,reference:to[i],predicted:model.candidates[p.indexOf(max)],confidence:max,tied:p.filter(v=>v===max).length>1,heldout:heldout.includes(i)}})};});
 return {schema:'lingua-multilingual-v1',source,target,seed:Number(seed)>>>0,rounds,noise,baseline:1/8,trainingConcepts:train,heldoutConcepts:heldout,directions};
}

// Standard authenticated file encryption; no invented cipher.
const CRYPTO_FORMAT='lingua-encrypted-v1',ITERATIONS=600000;
const toHex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
function fromHex(s,max){if(typeof s!=='string'||!s.length||s.length%2||s.length>max*2||!/^[a-f0-9]+$/i.test(s))throw Error('Invalid hex');return Uint8Array.from(s.match(/../g),x=>parseInt(x,16));}
async function deriveExportKey(pass,salt,api){if(typeof pass!=='string'||pass.length<12||pass.length>1024||!api?.subtle)throw Error('Strong passphrase and Web Crypto required');const k=await api.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);return api.subtle.deriveKey({name:'PBKDF2',salt,iterations:ITERATIONS,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);}
export async function encryptResearch(data,pass,api=globalThis.crypto){const plain=new TextEncoder().encode(JSON.stringify(data));if(plain.length>1048576||!api?.subtle)throw Error('Export too large or Web Crypto unavailable');const salt=api.getRandomValues(new Uint8Array(16)),iv=api.getRandomValues(new Uint8Array(12)),key=await deriveExportKey(pass,salt,api);const c=await api.subtle.encrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(CRYPTO_FORMAT),tagLength:128},key,plain);return {schema:CRYPTO_FORMAT,iterations:ITERATIONS,kdf:'PBKDF2-SHA256',cipher:'AES-256-GCM',salt:toHex(salt),iv:toHex(iv),ciphertext:toHex(new Uint8Array(c))};}
export async function decryptResearch(e,pass,api=globalThis.crypto){if(!e||e.schema!==CRYPTO_FORMAT||e.iterations!==ITERATIONS||e.kdf!=='PBKDF2-SHA256'||e.cipher!=='AES-256-GCM')throw Error('Unsupported encrypted format');const salt=fromHex(e.salt,16),iv=fromHex(e.iv,12),ciphertext=fromHex(e.ciphertext,1048592);if(salt.length!==16||iv.length!==12||ciphertext.length<16)throw Error('Invalid envelope');const key=await deriveExportKey(pass,salt,api),plain=await api.subtle.decrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(CRYPTO_FORMAT),tagLength:128},key,ciphertext);return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(plain));}
