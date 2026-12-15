import test from 'node:test';import assert from 'node:assert/strict';import {createExperiment} from './engine.mjs';
test('deterministic training',()=>{const a=createExperiment(42),b=createExperiment(42);a.train(1000);b.train(1000);assert.deepEqual(a.state(),b.state())});
test('communication and newcomer learning across twelve seeds',()=>{for(let seed=1;seed<=12;seed++){const a=createExperiment(seed);a.train(12000);const before=a.state();a.teach(4000);const after=a.state();assert.ok(before.accuracy>=.8);assert.ok(after.studentAccuracy>=.8);assert.equal(before.accuracy,after.accuracy)}});
