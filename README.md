# LinguaAgents

An open research playground for emergent agent-to-agent communication, from ServeMaison LLC.

## Run

**Quick start:** Download [`play.html`](./play.html) using GitHub's Download raw file button, then open it directly in your browser. It is a generated offline bundle of the engine and interface; edit `engine.mjs` and `index.html` for development.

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

## Public hosting

In GitHub Settings → Pages, choose Deploy from a branch, main, /(root), Save. The public URL appears after a successful deployment.

## v2: isolated dialect laboratory

Compare two independently trained speaker/listener pairs at 12,000 rounds per pair. The cross-decoding matrix tests each speaker against each listener's greedy decoder over all six concepts, including signals the other community may not use. Vocabulary agreement is the fraction of concepts assigned identical signals. This is a controlled toy model, not evidence of syntax or natural-language translation. The existing single-population and newcomer experiments remain unchanged.

## Neural composition and transmission (experimental)

Run the neural experiment in the browser or `node scripts/benchmark.mjs`. A 3→5→3 tanh network per attribute and message slot learns via reward; the architecture deliberately imposes factorization. Six training pairs exclude the three diagonal pairs. Report training and held-out greedy accuracy separately. New generations imitate frozen teacher symbols and learn decoding with attribute feedback; this is guided cultural transmission, not wholly unsupervised teaching. Export raw JSON, including seed, split, architecture and generation metrics. No general language or grammar claim.

## Multilingual lab and encrypted exports

Train two independently initialized word-prediction policies using Urdu, Arabic, Russian, Spanish, German or Japanese. Six of eight manually aligned words are trained by feedback; two held-out words remain untrained. Report expected accuracy, ties, entropy and uniform replacement noise. This is vocabulary association, not translation of unseen words or grammar. Browser JSON export and optional standard AES-256-GCM authenticated file encryption use Web Crypto (HTTPS/localhost); no credentials or network required. See docs/MULTILINGUAL.md.
