# Recovery control

Status: Stage 1 reconciliation accepted; scheduled development paused; manual stage 2 recovery authorized.

Evidence: owner deleted all eight historical branches through GitHub web UI. Read-only branches API confirmed only main at `71742e9ca44bc7837b84d34fe700f3041c6c350d`; [push CI 48206542838](https://github.com/theMeg1102/acce-optimizer/actions/runs/48206542838) completed successfully. All 23 exclusive historical commits have recorded dispositions in divergence-audit.md, including the recovered standalone Python quickstart. No force push or history rewriting. This record's own CI must be checked before stage 2.

Consecutive iterations without substantive progress: 0 after manual corrective change (previously 3); CI pending.

| Stage | Status | Acceptance gate |
|---|---|---|
| 1. Reconciliation | Accepted; record CI 48215122375 successful | All historical references removed, decisions documented, baseline CI green |
| 2. Selective MVA | In progress; regression CI pending | Minimal initial assessment, selective execution and regression tests |
| 3. Continuous Auto-Learning | Not accepted | Incremental telemetry learning with regression tests |
| 4. Authorization and resources | Not accepted | Authorization enforcement and bounded resource usage tested |
| 5. Acceptance | Not accepted | Final HEAD green CI and isolated OpenClaw 2026.10.5 compatibility evidence |

Next action after owner authorization and green CI: inspect current startup assessment implementation and regression tests against the selective MVA acceptance criteria; resolve any missing coverage or behavior before advancing. Do not touch Aurora, install in production, upgrade OpenClaw 2026.10.5, or restart scheduled development without explicit owner authorization.

## Stage 2 — 2026-12-08
Baseline f87baa8399bf4b1c4ac4b25fcbf7f90fd06fd8b0, push CI [48215122375](https://github.com/theMeg1102/acce-optimizer/actions/runs/48215122375) successful, only main. Existing pending-only limit and evidence preservation tests verified by inspection. Found a starvation defect: unsupported/cloud pending entries consumed the sole candidate slot before the bootstrap rejected them. Added an optional candidate predicate before slicing the budget and reused the existing Ollama eligibility rules at startup; manual refresh behavior unchanged. Added regression coverage for unsupported candidates preceding eligible models and actual abort at 15 seconds. New CI pending; no local test execution claimed. Next: verify exact new HEAD CI, then inspect repeated failed eligible candidates and startup lifecycle/concurrency before accepting stage 2. No stage 3 work yet. Stagnation count remains zero because code and regression tests changed.

## Manual recovery — 2026-12-09
Owner authorized manual correction after three stagnant iterations; scheduled development remains paused. Baseline 02a340ef9133944c5164862951a197f3c1203846, push CI 48221578821 successful. Corrected starvation of eligible pending models by persisting a monotonic attempt order before inference, prioritizing never-attempted then least recently attempted models. Legacy records remain compatible; manual unbounded recalibration unchanged. Added durable reload regression covering thrown errors, undefined evidence and captured evidence preservation. New CI pending; tests not executed locally. Stagnation counter: previously 3, reset to 0 for substantive code and regression changes, not acceptance. Next: verify exact corrective HEAD CI, then inspect startup lifecycle/concurrency before stage 2 acceptance. Do not resume scheduled development without owner authorization.

## Manual recovery — concurrency review
Push CI [48354864750](https://github.com/theMeg1102/acce-optimizer/actions/runs/48354864750) succeeded for ba905788ae5c4390ff2ac2ec83552a8f9b8a7450; only main. Found that the prior single-flight gate returned results for different inventory targets or assessment modes and released the shared operation before evidence sync completed for joining callers. Replaced with keyed single-flight gate spanning persistence and sync; incompatible requests fail explicitly and may retry. Added per-plugin-instance startup guard and gate regression tests. CI pending; no local execution claimed. Remaining: verify CI, review lifecycle guard coverage and shutdown behavior; single-process scope only. Stage 2 remains open, stagnation zero. Scheduled development remains paused.
