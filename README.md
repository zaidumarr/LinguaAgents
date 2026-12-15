# LinguaAgents

An open research playground for emergent agent-to-agent communication, from ServeMaison LLC.

## Run

No dependencies or credentials. With Python 3, run `python3 -m http.server 8000` in this directory and visit http://localhost:8000. With Node.js 18+, run `node --test test.mjs`.

## Experiment

A speaker observes one of six concepts and samples one of eight arbitrary signals. A listener observes only the signal and guesses the concept. Both update tabular categorical policies by policy gradient using a shared success reward (+1 for a match, -0.25 otherwise). The experiment then freezes the speaker and trains an independently initialized newcomer listener on the same referential game. The newcomer receives reward feedback, not a supplied dictionary.

The UI reports deterministic greedy accuracy, recent sampled success, a learned dictionary and a learning curve. A random listener has expected accuracy 1/6. A reproducible seed controls sampling.

## Scope and limitations

This is a compact reinforcement-learning model, not an LLM, natural language generator or neural foundation model. It learns a fixed vocabulary; success on familiar concepts is not evidence of compositional grammar, transfer to unfamiliar concepts or human-like understanding. The displayed translation is the known experimental referent, not a universal decoder. Retraining the teacher can change the learned protocol; reset and run the training and teaching phases separately for controlled comparisons.

## Research roadmap

- Multiple teachers and isolated populations with distinct dialects
- Compositional messages for unseen attribute combinations
- Communication noise and bandwidth constraints
- Multi-generation cultural transmission and language drift
- Baselines, ablations, multi-seed reporting and checkpoint exports

Contributions welcome. MIT licensed.
