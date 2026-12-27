import test from 'node:test';import assert from 'node:assert/strict';import {createExperiment} from './engine.mjs';
test('deterministic training',()=>{const a=createExperiment(42),b=createExperiment(42);a.train(1000);b.train(1000);assert.deepEqual(a.state(),b.state())});
test('communication and newcomer learning across twelve seeds',()=>{for(let seed=1;seed<=12;seed++){const a=createExperiment(seed);a.train(12000);const before=a.state();a.teach(4000);const after=a.state();assert.ok(before.accuracy>=.8);assert.ok(after.studentAccuracy>=.8);assert.equal(before.accuracy,after.accuracy)}});

test('isolated dialect comparison uses actual receiver mapping and is read-only',()=>{const a=createExperiment(42),b=createExperiment(7);a.train(12000);b.train(12000);const sa=a.state(),sb=b.state(),m=a.compare(b);assert.equal(m.aToA,sa.accuracy);assert.equal(m.bToB,sb.accuracy);assert.equal(m.aToB,sa.lexicon.filter(r=>sb.decoder[r.signal]===r.meaning).length/6);assert.equal(m.bToA,sb.lexicon.filter(r=>sa.decoder[r.signal]===r.meaning).length/6);assert.deepEqual(a.state(),sa);assert.deepEqual(b.state(),sb);assert.equal(a.compare(a).agreement,1)});

test('neural factorized experiment is reproducible and excludes held-out combinations',()=>{const a=createExperiment().runResearch(42,2000,2),b=createExperiment().runResearch(42,2000,2);assert.deepEqual(a,b);assert.equal(a.trainingPairs.length,6);assert.equal(a.heldoutPairs.length,3);assert.ok(a.trainingPairs.every(x=>!a.heldoutPairs.some(y=>x.join()===y.join())));assert.equal(a.history.length,3);for(const g of a.history)for(const k of ['train','heldout','teacherCross','agreement'])assert.ok(g[k]===null||g[k]>=0&&g[k]<=1);assert.throws(()=>createExperiment().runResearch(1,20001),RangeError)});

import {makeProfile,parseProfile} from './agent-profile.mjs';
test('portable profile schema roundtrip and rejects invalid values',()=>{const p=makeProfile('AgentVerse',42,60,.3,[{concept:'tree',signal:'zu'}]);assert.deepEqual(parseProfile(JSON.stringify(p)),p);assert.throws(()=>parseProfile({...p,skills:{cooperation:5}}),TypeError);assert.throws(()=>parseProfile({...p,memory:{protocol:[{concept:'x'.repeat(81),signal:'a'}]}}),TypeError);assert.equal(parseProfile({...p,untrusted:'ignored'}).untrusted,undefined)});

import {multilingualExperiment,encryptResearch,decryptResearch} from './engine.mjs';import {webcrypto} from 'node:crypto';
test('multilingual directions learn trained words, not unseen words',()=>{for(const [a,b] of [['ur','ar'],['ru','es'],['de','ja']])for(const seed of [1,42,99]){const x=multilingualExperiment(a,b,seed,6000,.2);assert.deepEqual(x,multilingualExperiment(a,b,seed,6000,.2));assert.equal(x.trainingConcepts.length,6);assert.equal(x.heldoutConcepts.length,2);for(const d of x.directions){assert.ok(d.training.expected>.9);assert.equal(d.heldout.expected,.125);assert.equal(d.heldout.top1,.125);assert.ok(d.training.noisyExpected<d.training.expected);}}assert.throws(()=>multilingualExperiment('ur','ur'));});
test('encrypted Unicode data round trips and rejects wrong password and tampering',async()=>{const pass='test-only-strong-passphrase',data={text:'سورج 太陽 солнце'};const a=await encryptResearch(data,pass,webcrypto),b=await encryptResearch(data,pass,webcrypto);assert.notEqual(a.salt,b.salt);assert.notEqual(a.iv,b.iv);assert.deepEqual(await decryptResearch(a,pass,webcrypto),data);await assert.rejects(decryptResearch(a,'wrong-long-password',webcrypto));await assert.rejects(decryptResearch({...a,ciphertext:(a.ciphertext[0]==='0'?'1':'0')+a.ciphertext.slice(1)},pass,webcrypto));});
test('multilingual vocabulary is NFC, unique and script-consistent',()=>{
  // Native-speaker review (issue #10): the Arabic words are the standard
  // Modern Standard Arabic nouns for sun/moon/tree/river/mountain/fire/
  // cloud/stone, in that order. Guard every language the same way so a
  // future vocabulary edit cannot silently break alignment or encoding.
  const arabic=multilingualExperiment('ar','ur',42,0,0).directions[0].words.map(w=>w.word);
  assert.deepEqual(arabic,['شمس','قمر','شجرة','نهر','جبل','نار','سحابة','حجر']);
  for(const lang of ['ur','ar','ru','es','de','ja']){
    const other=lang==='ar'?'ur':'ar';
    const words=multilingualExperiment(lang,other,42,0,0).directions[0].words.map(w=>w.word);
    assert.equal(words.length,8,lang);
    assert.equal(new Set(words).size,8,lang+' words must be unique');
    for(const word of words){
      assert.equal(word,word.normalize('NFC'),lang+' word must be NFC: '+word);
      assert.ok(word.length>0);
    }
  }
  for(const word of arabic) assert.match(word,/^[\u0600-\u06FF]+$/,'Arabic word in Arabic block: '+word);
});
