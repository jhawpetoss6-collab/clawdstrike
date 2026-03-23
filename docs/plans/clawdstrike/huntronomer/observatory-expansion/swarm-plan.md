# Hunt Observatory Expansion Swarm Plan

> **Status:** Executed | **Date:** 2026-03-20
> **Purpose:** Turn the observatory expansion roadmap into executable Codex lanes, waves, and merge gates
> **Active metadata:** `.codex/swarm/lanes.tsv`, `.codex/swarm/waves.tsv`

## 1. Execution Goal

Ship the next observatory generation without:

- turning shared shell files into merge-war territory
- bolting analyst features directly onto a monolithic canvas
- introducing richer telemetry without explainability and stability
- adding scene intelligence without runtime envelopes

The graph is shaped around five rules:

1. Shared shell and canvas composition files remain orchestrator-owned.
2. Telemetry contracts and scene decomposition land before heavy feature additions.
3. Probe/mission guidance and analyst shell surfaces can advance in parallel once telemetry is stable.
4. Replay collaboration and runtime performance can advance in parallel after structured marker contracts exist.
5. Cinematic, weather, ghost, and final validation work land last.

## 2. Orchestrator-Owned Shared Files

These stay under `OBX-ORCH` ownership:

- `docs/plans/clawdstrike/huntronomer/observatory-expansion/**`
- `docs/specs/20-hunt-observatory-analyst-experience.md`
- `apps/workbench/src/features/observatory/components/ObservatoryTab.tsx`
- `apps/workbench/src/features/observatory/components/ObservatoryWorldCanvas.tsx`
- `apps/workbench/src/features/observatory/stores/observatory-store.ts`
- `apps/workbench/src/features/observatory/types.ts`
- `apps/workbench/src/components/workbench/hunt/hunt-layout.tsx`
- `apps/workbench/src/components/desktop/desktop-layout.tsx`
- `apps/workbench/src/lib/commands/hunt-commands.ts`

Worker lanes may prepare integration-ready modules and tests for these seams, but final edits belong to `OBX-ORCH`.

## 3. Lane Map

| Lane | Purpose | Owned paths | Depends on | Verification |
| --- | --- | --- | --- | --- |
| `OBX-ORCH` | docs, shared wiring, merge sequencing, and cross-lane integration | shared files listed above | none | `git diff --stat`, workbench typecheck, focused observatory tests after each merge wave |
| `OBX1` | telemetry intelligence lane for explainability, lane vectors, smoothing, and factor traces | `apps/workbench/src/features/observatory/world/observatory-telemetry.ts`, new telemetry helpers, telemetry tests | `OBX-ORCH` | telemetry tests plus workbench typecheck |
| `OBX2` | analyst shell lane for explainability panels, preset controls, minimap overlays, and route affordances | `apps/workbench/src/features/observatory/panels/**`, new observatory analyst UI components, related tests | `OBX1` | UI tests plus workbench typecheck |
| `OBX3` | guided probe and mission lane for outcome cards, recommendation logic, and compound mission recipes | `apps/workbench/src/features/observatory/world/missionLoop.ts`, `apps/workbench/src/features/observatory/world/probeConsequences.ts`, `apps/workbench/src/features/observatory/world/probeRuntime.ts`, `apps/workbench/src/features/observatory/components/ObservatoryProbeHud.tsx`, `apps/workbench/src/features/observatory/components/ObservatoryMissionHud.tsx` | `OBX1` | mission/probe tests plus workbench typecheck |
| `OBX4` | replay and cooperative timeline lane for bookmarks, jump-to-spike, compare mode, annotations, and marker state | `apps/workbench/src/features/observatory/components/ObservatoryReplayHud.tsx`, new replay state/helpers, replay tests | `OBX1`, `OBX3` | replay tests plus workbench typecheck |
| `OBX5` | scene decomposition lane for extracting world subsystems out of the main canvas | new scene modules under `apps/workbench/src/features/observatory/components/`, `apps/workbench/src/features/observatory/world/observatory-scene-bridge.ts`, `apps/workbench/src/features/observatory/world/deriveObservatoryWorld.ts`, scene-structure tests | `OBX-ORCH` | scene smoke tests plus workbench typecheck |
| `OBX6` | runtime performance lane for invalidation, LOD, pooled resources, and perf instrumentation | `apps/workbench/src/features/observatory/utils/observatory-performance.ts`, `apps/workbench/src/features/observatory/world/districtGeometry.tsx`, `apps/workbench/src/features/observatory/world/districtGeometryResources.ts`, `apps/workbench/src/features/observatory/world/npcCrew.tsx`, perf tests | `OBX5` | performance tests plus workbench typecheck |
| `OBX7` | scene intelligence lane for cinematic focus, case-note ghosts, hunt weather, and scene-intent-driven overlays | `apps/workbench/src/features/observatory/components/ObservatoryPostFX.tsx`, new cinematic and ghost/weather modules, `apps/workbench/src/features/observatory/vfx/**`, scene tests | `OBX2`, `OBX4`, `OBX5`, `OBX6` | scene tests plus workbench typecheck |
| `OBX8` | verification lane for cross-feature integration tests, bundle/perf smoke, and operator validation docs | `apps/workbench/src/features/observatory/__tests__/**`, `apps/workbench/src/__tests__/observatory-bundle-graph-smoke.test.ts`, validation docs | `OBX2`, `OBX3`, `OBX4`, `OBX6`, `OBX7` | full observatory test slice, bundle smoke, and manual validation checklist |

## 4. Ticket Breakdown

### OBX-ORCH

- `OBX-ORCH-T1`: own spec, roadmap, and swarm docs
- `OBX-ORCH-T2`: own shared file merges and route/store composition
- `OBX-ORCH-T3`: enforce wave gates and final validation

### OBX1

- `OBX1-T1`: add lane vector model and per-station pressure summary
- `OBX1-T2`: add factor traces, event refs, and delta summaries
- `OBX1-T3`: add smoothing and hysteresis regression coverage

### OBX2

- `OBX2-T1`: build explainability panel surface
- `OBX2-T2`: add analyst preset controls and state
- `OBX2-T3`: add route affordances and hot-zone overlays without owning tab composition

### OBX3

- `OBX3-T1`: add probe outcome summary and next-action contract
- `OBX3-T2`: upgrade mission planner to compound recipes
- `OBX3-T3`: bind probe and mission outputs to replay markers

### OBX4

- `OBX4-T1`: add replay marker model and bookmark flows
- `OBX4-T2`: add jump-to-spike and compare mode
- `OBX4-T3`: add annotation and cooperative timeline flows

### OBX5

- `OBX5-T1`: extract scene subsystems from the main canvas
- `OBX5-T2`: reduce direct canvas responsibility for overlays and runtime monitors
- `OBX5-T3`: preserve scene behavior while shrinking shared-file pressure

### OBX6

- `OBX6-T1`: introduce event-driven invalidation rules
- `OBX6-T2`: add distance-based LOD and cold-district behavior
- `OBX6-T3`: pool route and eruption resources and add perf baselines

### OBX7

- `OBX7-T1`: implement cinematic why-this-matters focus mode
- `OBX7-T2`: implement case-note ghosts and hunt weather
- `OBX7-T3`: bind scene intelligence to explainability and replay markers

### OBX8

- `OBX8-T1`: expand observatory integration coverage across telemetry, probes, replay, and scene state
- `OBX8-T2`: add bundle/perf smoke and idle invalidation checks
- `OBX8-T3`: produce operator validation checklist for replay, presets, and cinematic flows

## 5. Dependency Graph

```text
OBX-ORCH
├── OBX1
├── OBX5
├── OBX1
│   ├── OBX2
│   ├── OBX3
│   └── OBX4
├── OBX3
│   └── OBX4
├── OBX5
│   ├── OBX6
│   └── OBX7
├── OBX2
│   └── OBX7
├── OBX4
│   └── OBX7
├── OBX6
│   ├── OBX7
│   └── OBX8
└── OBX7
    └── OBX8
```

Critical edges:

- `OBX1 -> OBX2`: explainability UI should consume a real factor model, not placeholders
- `OBX1 -> OBX3`: guided probes and compound missions depend on stable lane vectors
- `OBX3 -> OBX4`: replay markers should be emitted from real mission/probe outputs
- `OBX5 -> OBX6`: invalidation and LOD need extracted scene seams
- `OBX2/OBX4/OBX6 -> OBX7`: cinematic and weather features should consume real explainability, replay, and perf contracts
- `OBX7 -> OBX8`: validation must cover the final scene-intelligence surface

## 6. Wave Plan

| Wave | Lanes | Goal | Advance gate |
| --- | --- | --- | --- |
| `obx-wave0` | `OBX-ORCH` | freeze docs, ownership, and metadata | docs reviewed and lane boundaries accepted |
| `obx-wave1` | `OBX1`, `OBX5` | telemetry contract plus scene decomposition foundation | factor model stable and canvas extraction path merged |
| `obx-wave2` | `OBX2`, `OBX3` | analyst shell plus guided probe and mission flows | explainability panel and guided probe loop both functional |
| `obx-wave3` | `OBX4`, `OBX6` | replay analyst tooling plus runtime/perf envelope | replay markers work and idle perf budget is enforced |
| `obx-wave4` | `OBX7`, `OBX8` | scene intelligence and final validation | cinematic, ghost, weather, preset, and replay validations all pass |

## 7. Merge Order

1. `OBX-ORCH`
2. `OBX1` and `OBX5`
3. Orchestrator merge wave 1 into shared tab/store/canvas files
4. `OBX2` and `OBX3`
5. Orchestrator merge wave 2 into shared shell files
6. `OBX4` and `OBX6`
7. Orchestrator merge wave 3 into replay and scene composition seams
8. `OBX7` and `OBX8`
9. Final orchestrator merge, observatory validation pass, and release notes

## 8. Launch Sequence

Seed worktrees:

```bash
scripts/codex-swarm/setup-worktrees.sh obx-orch obx1 obx2 obx3 obx4 obx5 obx6 obx7 obx8
```

Re-run bootstrap when needed:

```bash
scripts/codex-swarm/bootstrap-lane.sh obx-orch obx1 obx2 obx3 obx4 obx5 obx6 obx7 obx8
```

Then launch deliberately:

```bash
scripts/codex-swarm/launch-wave.sh obx-wave0 \
  --note "Freeze observatory expansion docs, shared ownership, and wave gates."

scripts/codex-swarm/launch-wave.sh obx-wave1 \
  --note "Land explainable telemetry and scene decomposition before probe, replay, or cinematic growth."
```

Only advance once merge and verification gates pass.
