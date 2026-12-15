import {createExperiment} from '../engine.mjs';
const seeds=[1,2,3,4,5,6,7,8,9,10];console.log(JSON.stringify({schema:'lingua-benchmark-v1',runs:seeds.map(seed=>createExperiment().runResearch(seed))},null,2));
