# Divergence reconciliation ledger

Main is authoritative. Resolve each historical commit independently; do not delete a branch until every exclusive commit is resolved and CI is green. No history rewriting.

| Branch | Original SHA | Component | Decision | Rationale | Integration / evidence baseline | CI evidence |
|---|---|---|---|---|---|---|
| docs/product-readiness | `47dcc887971a30202ec9ace1b3a3ed74c65c4aec` | `tests/test_cli.py` | Redundant; no integration | Historical patch adds imports and `test_repository_examples_are_valid_runtime_inputs`; main contains the identical imports and test, including all four assertions. | Already present at `d47fc39d9018379fef04d07af92586afe2367678`; identical patch integrated in ancestor `b9d132d94d2e8e45a42972ba4cc651c9d6b41b30` (verified diff and ancestry) | [Baseline push CI](https://github.com/theMeg1102/acce-optimizer/actions/runs/47002102667) succeeded |

This ledger is incremental, not a branch deletion authorization or production readiness declaration. Remaining commits and dependencies require review. Ledger baseline CI: [47194421469](https://github.com/theMeg1102/acce-optimizer/actions/runs/47194421469) succeeded for `3f15531791e59b655ad35c1c13afcb1af3d87f0d`. CI for subsequent changes must be checked separately.
