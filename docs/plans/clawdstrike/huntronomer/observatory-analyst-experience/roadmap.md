# Hunt Observatory Analyst Experience Roadmap

> **Status:** Implemented | **Date:** 2026-03-20
> **Scope:** Delivery plan for the next observatory milestone inside `apps/workbench`

Execution topology, lane ownership, and merge sequencing are defined in `./swarm-plan.md`.

## Delivery Principle

Build the next observatory milestone around explainability and stable contracts first, then layer
workflow, replay, and atmosphere on top of a cheaper runtime. Do not start with more spectacle
before the telemetry and scene architecture can support it.

## Epic Set

### Epic 1: Explainable Telemetry And Multi-Lane Pressure

Primary code areas:

- `apps/workbench/src/features/observatory/world/observatory-telemetry.ts`
- `apps/workbench/src/features/observatory/types.ts`
- `apps/workbench/src/features/observatory/stores/observatory-store.ts`

Deliverables:

- station explainability panel data contract
- multi-lane pressure vectors instead of single-winner behavior
- telemetry smoothing and hysteresis
- stable route and recommendation metadata for downstream consumers

Exit criteria:

- an operator can inspect why a station is active
- district pressure changes no longer flap near thresholds
- missions, replay, and probe guidance consume the same stable pressure model

### Epic 2: Guided Probes And Compound Missions

Primary code areas:

- `apps/workbench/src/features/observatory/world/missionLoop.ts`
- `apps/workbench/src/features/observatory/world/probeConsequences.ts`
- `apps/workbench/src/features/observatory/commands/observatory-command-actions.ts`
- `apps/workbench/src/features/observatory/components/ObservatoryTab.tsx`

Deliverables:

- guided probe cards with delta, cause, and next action
- compound mission generation from mixed telemetry pressure
- mission recommendations that bridge into actual hunt routes and panels

Exit criteria:

- probe outcomes always answer what changed, why it matters, and what to do next
- mission plans can combine more than one operational concern

### Epic 3: Replay Analyst Toolkit

Primary code areas:

- `apps/workbench/src/features/observatory/components/ObservatoryReplayHud.tsx`
- `apps/workbench/src/features/observatory/world/observatory-telemetry.ts`
- `apps/workbench/src/features/observatory/stores/observatory-store.ts`

Deliverables:

- replay bookmarks
- jump-to-spike navigation
- per-frame annotations
- compare-now-vs-then snapshots
- cooperative timeline markers

Exit criteria:

- replay is usable as an analyst review surface, not just a playback mode
- operators can recover important frames without manual scrubbing

### Epic 4: Scene Runtime Decomposition And Performance

Primary code areas:

- `apps/workbench/src/features/observatory/components/ObservatoryWorldCanvas.tsx`
- `apps/workbench/src/features/observatory/world/npcCrew.tsx`
- `apps/workbench/src/features/observatory/world/districtGeometryResources.ts`
- `apps/workbench/src/features/observatory/vfx/ObservatoryVFXPools.tsx`

Deliverables:

- scene-layer extraction from the canvas monolith
- more event-driven invalidation
- LOD tiers for districts and NPCs
- pooled and memoized route pulse / eruption resources

Exit criteria:

- canvas ownership is reduced to orchestration and composition
- idle districts stay cold
- replay and live mode no longer fight over resource churn

### Epic 5: Analyst Theater And Atmospheric Surfaces

Primary code areas:

- `apps/workbench/src/features/observatory/components/ObservatoryWorldCanvas.tsx`
- `apps/workbench/src/features/observatory/components/ObservatoryMissionOverlay.tsx`
- `apps/workbench/src/features/observatory/components/ObservatoryRuntimeMonitors.tsx`

Deliverables:

- “why this matters” cinematic callouts
- case-note ghosts
- analyst presets
- hunt weather
- final integration and ship gates

Exit criteria:

- atmosphere reinforces hunt meaning rather than only adding motion
- presets and callouts speed operator comprehension
- perf and UX gates pass after the new feature load lands

## Phase Plan

### Phase 15: Telemetry Explainability + Pressure Contract

- explainability panel data
- multi-lane pressure and lane blending
- smoothing and hysteresis
- pressure-to-route recommendation contract

### Phase 16: Guided Probe Outcomes + Compound Missions

- probe guidance cards
- mission recommendation engine
- compound mission sequencing
- shell-level route handoff polish

### Phase 17: Replay Analyst Toolkit

- bookmarks and spike jumps
- annotations and shared markers
- compare snapshots and context diffing

### Phase 18: Runtime Decomposition + Performance Foundation

- canvas extraction
- invalidation tuning
- LOD tiers
- resource pooling and memoization

### Phase 19: Analyst Theater + Hardening

- cinematic callouts
- case-note ghosts
- analyst presets
- hunt weather
- final integration, regression, and performance validation

## Verification Requirements

Every phase should preserve:

- `npm --prefix apps/workbench run typecheck`
- `npm --prefix apps/workbench test -- src/features/observatory/__tests__`

Additional verification by phase:

- Phase 15: telemetry and store tests covering explainability, lane blending, and hysteresis
- Phase 16: mission and probe tests plus route-command integration coverage
- Phase 17: replay HUD and replay-store tests for bookmarks, annotations, and comparisons
- Phase 18: performance tests, scene-layer smoke tests, and render invalidation checks
- Phase 19: full observatory regression suite plus targeted dogfood and screenshot review

## Open Questions

1. Which replay artifacts need persistence across sessions versus per-tab memory only?
2. Do cooperative timeline markers start as local multi-analyst metadata or eventually sync through
   a real backend?
3. Which atmospheric signals should be purely cosmetic versus actionable enough to trigger command
   affordances?
4. Should explainability show every contributor or default to a compact top-three narrative?
