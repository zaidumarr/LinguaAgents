# Research protocol

**Question:** Can a factorized neural communication model generalize to unseen combinations and retain a protocol across student generations?

**Design:** Three attributes per factor, two slots, separate 3→5→3 tanh policies. Six off-diagonal pairs train; three diagonal pairs are held out. Record seed, rounds, train accuracy, held-out accuracy, teacher-to-child held-out accuracy and signal agreement for each generation. Random joint guessing: 1/9. First generation uses shared binary success reward; descendants imitate teacher outputs and receive per-attribute reward for decoding. The split and inductive bias are fixed in advance.

**Reproduce:** node scripts/benchmark.mjs > results.json; node --test test.mjs. Browser export provides one seeded run.

**Limitations:** Small controlled task, forced factorization, fixed vocabulary, no natural-language claims. Compare against unfactorized networks and randomized split in follow-up work. Publish failures and all seeds, not selected successes. Report runtime and hyperparameters with any claims.
