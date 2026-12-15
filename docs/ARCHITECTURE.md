# Architecture

engine.mjs contains the seeded referential game, independent dialect comparison, and neural experiment. The browser renders snapshots; play.html is generated with scripts/build-offline.mjs. No credentials, API calls or dependencies. tests live in test.mjs; benchmark entry in scripts/benchmark.mjs. New algorithms must isolate train/evaluation data, expose seeds, return serializable results and document inductive biases. Run CI and regenerate offline HTML before PR.
