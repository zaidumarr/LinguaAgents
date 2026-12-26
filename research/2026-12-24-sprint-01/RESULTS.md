# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## LinguaAgents
- Repo: https://github.com/zaidumarr/LinguaAgents
- Ref: `main` / commit `ad5c330cb4f70f0a01519e59bae19a97c04eecc9`
- Tests: 7/7 passed; baseline benchmark: 10 runs.
- Finding: Held-out accuracy rose from 46.7% at 1,000 rounds to 58.0% at 6,000; random chance 11.1%.
- Next experiment: Add noise, held-out splits, varied architectures and independent transmission conditions.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| rounds_1000 | train | 0.5233 | 0.1667 | 1.0000 |
| rounds_1000 | heldout | 0.4667 | 0.3333 | 1.0000 |
| rounds_1000 | agreement | 1.0000 | 1.0000 | 1.0000 |
| rounds_1000 | baseline | 0.1111 | 0.1111 | 0.1111 |
| rounds_6000 | train | 0.6067 | 0.3333 | 1.0000 |
| rounds_6000 | heldout | 0.5800 | 0.3333 | 1.0000 |
| rounds_6000 | agreement | 1.0000 | 1.0000 | 1.0000 |
| rounds_6000 | baseline | 0.1111 | 0.1111 | 0.1111 |


## Recorded test output

```text
✔ deterministic training (5.917417ms)
✔ communication and newcomer learning across twelve seeds (195.630584ms)
✔ isolated dialect comparison uses actual receiver mapping and is read-only (25.599375ms)
✔ neural factorized experiment is reproducible and excludes held-out combinations (66.505208ms)
✔ portable profile schema roundtrip and rejects invalid values (0.261ms)
✔ multilingual directions learn trained words, not unseen words (125.781792ms)
✔ encrypted Unicode data round trips and rejects wrong password and tampering (398.185375ms)
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 882.1055

```

## Recorded fresh sweep

```json
{
  "repo": "zaidumarr/LinguaAgents",
  "commit": "ad5c330cb4f70f0a01519e59bae19a97c04eecc9",
  "ref": "main",
  "name": "LinguaAgents",
  "seeds": [
    1001,
    1002,
    1003,
    1004,
    1005,
    1006,
    1007,
    1008,
    1009,
    1010,
    1011,
    1012,
    1013,
    1014,
    1015,
    1016,
    1017,
    1018,
    1019,
    1020,
    1021,
    1022,
    1023,
    1024,
    1025,
    1026,
    1027,
    1028,
    1029,
    1030,
    1031,
    1032,
    1033,
    1034,
    1035,
    1036,
    1037,
    1038,
    1039,
    1040,
    1041,
    1042,
    1043,
    1044,
    1045,
    1046,
    1047,
    1048,
    1049,
    1050
  ],
  "groups": {
    "rounds_1000": [
      {
        "seed": 1001,
        "train": 0.3333333333333333,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1002,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1003,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1004,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1005,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1006,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1007,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1008,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1009,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1010,
        "train": 0.3333333333333333,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1011,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1012,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1013,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1014,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1015,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1016,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1017,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1018,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1019,
        "train": 0.3333333333333333,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1020,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1021,
        "train": 0.3333333333333333,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1022,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1023,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1024,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1025,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1026,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1027,
        "train": 0.16666666666666666,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1028,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1029,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1030,
        "train": 0.16666666666666666,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1031,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1032,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1033,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1034,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1035,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1036,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1037,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1038,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1039,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1040,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1041,
        "train": 0.3333333333333333,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1042,
        "train": 0.16666666666666666,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1043,
        "train": 0.3333333333333333,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1044,
        "train": 1,
        "heldout": 1,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1045,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1046,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1047,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1048,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1049,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1050,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      }
    ],
    "rounds_6000": [
      {
        "seed": 1001,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1002,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1003,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1004,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1005,
        "train": 1,
        "heldout": 1,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1006,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1007,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1008,
        "train": 0.3333333333333333,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1009,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1010,
        "train": 1,
        "heldout": 1,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1011,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1012,
        "train": 1,
        "heldout": 1,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1013,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1014,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1015,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1016,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1017,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1018,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1019,
        "train": 1,
        "heldout": 1,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1020,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1021,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1022,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1023,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1024,
        "train": 0.3333333333333333,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1025,
        "train": 1,
        "heldout": 1,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1026,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1027,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1028,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1029,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1030,
        "train": 0.3333333333333333,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1031,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1032,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1033,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1034,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1035,
        "train": 0.3333333333333333,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1036,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1037,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1038,
        "train": 0.3333333333333333,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1039,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1040,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1041,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1042,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1043,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1044,
        "train": 1,
        "heldout": 1,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1045,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1046,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1047,
        "train": 0.6666666666666666,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1048,
        "train": 1,
        "heldout": 1,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1049,
        "train": 0.3333333333333333,
        "heldout": 0.6666666666666666,
        "agreement": 1,
        "baseline": 0.1111111111111111
      },
      {
        "seed": 1050,
        "train": 0.5,
        "heldout": 0.3333333333333333,
        "agreement": 1,
        "baseline": 0.1111111111111111
      }
    ]
  },
  "summary": {
    "rounds_1000": {
      "train": {
        "mean": 0.5233333333333333,
        "min": 0.16666666666666666,
        "max": 1
      },
      "heldout": {
        "mean": 0.46666666666666656,
        "min": 0.3333333333333333,
        "max": 1
      },
      "agreement": {
        "mean": 1,
        "min": 1,
        "max": 1
      },
      "baseline": {
        "mean": 0.11111111111111102,
        "min": 0.1111111111111111,
        "max": 0.1111111111111111
      }
    },
    "rounds_6000": {
      "train": {
        "mean": 0.6066666666666668,
        "min": 0.3333333333333333,
        "max": 1
      },
      "heldout": {
        "mean": 0.5800000000000001,
        "min": 0.3333333333333333,
        "max": 1
      },
      "agreement": {
        "mean": 1,
        "min": 1,
        "max": 1
      },
      "baseline": {
        "mean": 0.11111111111111102,
        "min": 0.1111111111111111,
        "max": 0.1111111111111111
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
