# Hunt Observatory Expansion Roadmap

> **Status:** Implemented | **Date:** 2026-03-20
> **Scope:** Deliver explainable telemetry, analyst tooling, and scene/runtime scalability for `apps/workbench/src/features/observatory`

Execution topology, lane ownership, and merge sequencing are defined in `./swarm-plan.md`.

## Delivery Principle

Do not add more scene spectacle on top of opaque telemetry and a monolithic canvas. Land the semantic and architectural contracts first, then use them to drive richer operator and world behavior.

## Epic Set

| Epic | Outcome |
| --- | --- |
| E1 | Explainability panel for every district/station |
| E2 | Multi-lane pressure with smoothing and hysteresis |
| E3 | Guided probes with deltas, rationale, and next actions |
| E4 | Compound mission generation from concurrent hunt pressure |
| E5 | Replay bookmarks, spike jumps, compare mode, and annotations |
| E6 | Canvas decomposition and event-driven render/runtime contracts |
| E7 | LOD tiers and pooled route/eruption resources |
| E8 | Cinematic why-this-matters mode, case-note ghosts, analyst presets, hunt weather, cooperative timeline |

## Phase 0: Contract Freeze And Scene Split Foundation

Primary code areas:

- `docs/plans/clawdstrike/huntronomer/observatory-expansion/**`
- `docs/specs/20-hunt-observatory-analyst-experience.md`
- `apps/workbench/src/features/observatory/components/ObservatoryWorldCanvas.tsx`
- `apps/workbench/src/features/observatory/world/observatory-scene-bridge.ts`

Deliverables:

- initiative doc set and swarm metadata
- explicit shared-file ownership map
- canvas decomposition target map
- perf and verification baseline

Exit criteria:

- the team agrees on lane boundaries and shared ownership
- the canvas has a documented extraction plan before feature growth

## Phase 1: Telemetry Intelligence

Primary code areas:

- `apps/workbench/src/features/observatory/world/observatory-telemetry.ts`
- `apps/workbench/src/features/observatory/stores/observatory-store.ts`
- `apps/workbench/src/features/observatory/types.ts`

Deliverables:

- multi-lane pressure vectors
- explainability snapshots per station
- factor traces and event refs
- smoothing and hysteresis rules

Exit criteria:

- station state exposes auditable reasons for pressure
- lane ownership is stable enough to drive probe and mission decisions

## Phase 2: Guided Probe And Mission Control

Primary code areas:

- `apps/workbench/src/features/observatory/world/missionLoop.ts`
- `apps/workbench/src/features/observatory/world/probeConsequences.ts`
- `apps/workbench/src/features/observatory/components/ObservatoryProbeHud.tsx`
- `apps/workbench/src/features/observatory/components/ObservatoryMissionHud.tsx`

Deliverables:

- probe outcome cards with delta and rationale
- one-click recommended route actions
- compound mission recipes
- mission-linked replay markers

Exit criteria:

- every probe answers what changed, why it matters, and what to do next
- missions can express multiple simultaneous hunt concerns

## Phase 3: Replay Analyst Tooling

Primary code areas:

- `apps/workbench/src/features/observatory/components/ObservatoryReplayHud.tsx`
- replay-related state/helpers under `apps/workbench/src/features/observatory/`

Deliverables:

- bookmarks
- jump-to-spike
- compare-now-vs-then
- annotation and range-note support
- cooperative timeline markers

Exit criteria:

- replay is useful for investigation review without leaving the observatory
- markers and notes are stable enough to feed scene features

## Phase 4: Scene Intelligence And Runtime Envelope

Primary code areas:

- `apps/workbench/src/features/observatory/components/ObservatoryWorldCanvas.tsx`
- `apps/workbench/src/features/observatory/components/ObservatoryPostFX.tsx`
- `apps/workbench/src/features/observatory/world/districtGeometryResources.ts`
- `apps/workbench/src/features/observatory/world/npcCrew.tsx`
- `apps/workbench/src/features/observatory/utils/observatory-performance.ts`

Deliverables:

- cinematic why-this-matters mode
- case-note ghosts
- analyst presets
- hunt weather
- event-driven invalidation
- LOD tiers
- resource pooling and perf budgets

Exit criteria:

- scene features are driven by explicit intent and explainability
- idle-mode runtime cost is bounded and regression-tested

## Parallel Workstreams

- Telemetry intelligence and canvas decomposition can start in parallel after Phase 0.
- Guided probes and analyst shell surfaces can progress in parallel once telemetry contracts are stable.
- Replay collaboration and runtime performance can progress in parallel after probe and mission outputs become structured.
- Cinematic mode, weather, and ghosts should wait until replay markers and scene intent contracts exist.

## Verification Requirements

Every phase should preserve:

- `npm --prefix apps/workbench run typecheck`
- `npm --prefix apps/workbench test -- src/features/observatory/__tests__`

Additional verification by phase:

- Phase 0: diff ownership audit and scene extraction smoke review
- Phase 1: telemetry unit tests for factor traces, smoothing, and lane deltas
- Phase 2: mission and probe integration tests
- Phase 3: replay marker and compare-mode interaction tests
- Phase 4: perf regression tests, idle invalidation checks, and scene smoke coverage

## Open Questions

1. Which replay markers should persist across sessions versus remain local-to-tab?
2. Should analyst presets be global observatory views or per-investigation saved states?
3. Is cooperative timeline mode local-only at first, or should it align to findings/cases immediately?
4. How aggressive can hunt weather be before it harms clarity in analyst mode?
