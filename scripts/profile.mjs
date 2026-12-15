import {createExperiment} from '../engine.mjs';import {makeProfile} from '../agent-profile.mjs';
const seed=Number(process.argv[2]??42)>>>0;const x=createExperiment(seed);x.train(12000);const s=x.state();console.log(JSON.stringify(makeProfile('LinguaAgents',seed,s.episodes,null,s.lexicon.map(x=>({concept:x.meaning,signal:x.signal}))),null,2));
