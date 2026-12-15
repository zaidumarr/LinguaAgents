import {multilingualExperiment} from '../engine.mjs';
const pairs=[['ur','ar'],['ru','es'],['de','ja'],['ur','ru'],['ar','ja']];console.log(JSON.stringify({schema:'lingua-multilingual-benchmark-v1',runs:pairs.flatMap(([a,b])=>[1,42,99].map(seed=>multilingualExperiment(a,b,seed,6000,.2)))},null,2));
