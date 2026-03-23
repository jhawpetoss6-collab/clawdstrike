# Hunt Observatory Analyst Experience Swarm Plan

> **Status:** Executed | **Date:** 2026-03-20
> **Purpose:** Turn the observatory analyst-experience roadmap into executable Codex lanes, waves,
> and merge gates
> **Active metadata:** `.codex/swarm/lanes.tsv`, `.codex/swarm/waves.tsv`

## 1. Execution Goal

Ship every requested observatory improvement without turning shared shell files into permanent
merge conflicts or letting scene-runtime work block telemetry and analyst tooling.

This graph follows five rules:

1. Telemetry and explainability contracts land before missions, replay, or cinematic narratives.
2. `ObservatoryTab.tsx`, `ObservatoryWorldCanvas.tsx`, store glue, and docs stay orchestrator-owned.
3. Replay and runtime work may run in parallel once the pressure contract is frozen.
4. Atmospheric features wait until the runtime decomposition gives them stable scene seams.
5. Final hardening is its own lane and wave, not incidental cleanup.

## 2. Orchestrator-Owned Shared Files

These stay under `OBX-ORCH` ownership:

- `docs/plans/clawdstrike/huntronomer/observatory-analyst-experience/**`
- `docs/specs/20-hunt-observatory-analyst-experience.md`
- `.planning/ROADMAP.md`
- `.planning/REQUIREMENTS.md`
- `.codex/swarm/lanes.tsv`
- `.codex/swarm/waves.tsv`
- `apps/workbench/src/features/observatory/components/ObservatoryTab.tsx`
- `apps/workbench/src/features/observatory/components/ObservatoryWorldCanvas.tsx`
- `apps/workbench/src/features/observatory/stores/observatory-store.ts`
- `apps/workbench/src/features/observatory/types.ts`
- `apps/workbench/src/features/observatory/utils/observatory-performance.ts`
- `apps/workbench/src/lib/commands/hunt-commands.ts`

Worker lanes may prepare extracted modules and integration notes for these files, but final edits
belong to `OBX-ORCH`.

## 3. Lane Map

| Lane | Purpose | Owned paths | Depends on | Verification |
| --- | --- | --- | --- | --- |
| `OBX-ORCH` | shared wiring, docs, merge sequencing, final integration, and ship gates | shared files listed above | none | workbench typecheck and observatory suite after each merge wave |
| `OBX1` | telemetry intelligence, explainability, and smoothing | `apps/workbench/src/features/observatory/world/observatory-telemetry.ts`, proposed `world/telemetry/**`, telemetry tests | `OBX-ORCH` | telemetry/store tests plus workbench typecheck |
| `OBX2` | guided probes and compound mission logic | `apps/workbench/src/features/observatory/world/missionLoop.ts`, `apps/workbench/src/features/observatory/world/probeConsequences.ts`, `apps/workbench/src/features/observatory/commands/observatory-command-actions.ts`, mission/probe tests | `OBX1` | mission/probe tests plus workbench typecheck |
| `OBX3` | replay analyst tooling and cooperative timeline | `apps/workbench/src/features/observatory/components/ObservatoryReplayHud.tsx`, proposed `components/replay/**`, proposed replay store, replay tests | `OBX1` | replay tests plus observatory integration tests |
| `OBX4` | scene-runtime decomposition and performance work | `apps/workbench/src/features/observatory/world/npcCrew.tsx`, `apps/workbench/src/features/observatory/world/districtGeometry*.tsx`, `apps/workbench/src/features/observatory/vfx/**`, proposed `world/runtime/**`, performance tests | `OBX1` | performance tests, canvas smoke tests, workbench typecheck |
| `OBX5` | atmospheric analyst features | proposed `components/atmosphere/**`, `apps/workbench/src/features/observatory/components/ObservatoryMissionOverlay.tsx`, `apps/workbench/src/features/observatory/components/ObservatoryRuntimeMonitors.tsx`, atmosphere tests | `OBX2`, `OBX3`, `OBX4` | atmosphere smoke tests and targeted interaction tests |
| `OBX6` | verification, perf-budget enforcement, docs sync, and dogfood checklists | observatory test harnesses, planning docs touchups, optional dogfood scripts, release notes | `OBX2`, `OBX3`, `OBX4`, `OBX5` | full observatory suite, typecheck, and manual validation checklist |

## 4. Ticket Breakdown

### OBX-ORCH

- `OBX-ORCH-T1`: freeze contracts, lane boundaries, and shared-file ownership
- `OBX-ORCH-T2`: integrate worker outputs into shell/store/canvas shared files
- `OBX-ORCH-T3`: enforce merge order, verification, and rollout notes

### OBX1

- `OBX1-T1`: define multi-lane pressure vectors and contributor model
- `OBX1-T2`: add explainability records and station narratives
- `OBX1-T3`: implement smoothing and hysteresis

### OBX2

- `OBX2-T1`: add probe guidance card contract and recommendation builder
- `OBX2-T2`: expand mission generator to compound objectives
- `OBX2-T3`: map guidance and missions into route-opening actions

### OBX3

- `OBX3-T1`: add replay bookmarks and spike navigation
- `OBX3-T2`: add annotations and cooperative markers
- `OBX3-T3`: add compare-now-vs-then snapshots and diff affordances

### OBX4

- `OBX4-T1`: extract scene layers from the canvas monolith
- `OBX4-T2`: add event-driven invalidation and LOD policy
- `OBX4-T3`: pool and memoize route, eruption, and ambient resources

### OBX5

- `OBX5-T1`: build “why this matters” cinematic sequences
- `OBX5-T2`: build case-note ghosts and analyst presets
- `OBX5-T3`: build hunt weather controllers and final atmosphere hooks

### OBX6

- `OBX6-T1`: expand regression and perf coverage for new contracts
- `OBX6-T2`: define manual analyst dogfood checklist
- `OBX6-T3`: verify docs, screenshots, and release-readiness gates

## 5. Dependency Graph

```text
OBX-ORCH
├── OBX1
├── OBX1
│   ├── OBX2
│   ├── OBX3
│   └── OBX4
├── OBX2
│   ├── OBX5
│   └── OBX6
├── OBX3
│   ├── OBX5
│   └── OBX6
├── OBX4
│   ├── OBX5
│   └── OBX6
└── OBX5
    └── OBX6
```

Critical edges:

- `OBX1 -> OBX2`: missions and probe guidance need the stable pressure/explainability contract
- `OBX1 -> OBX3`: replay annotations and spike jumps need a frozen replay frame model
- `OBX1 -> OBX4`: runtime invalidation and LOD need consistent station activity semantics
- `OBX2/OBX3/OBX4 -> OBX5`: cinematic and atmospheric hooks depend on actionable guidance,
  replay state, and scene seams
- `OBX2/OBX3/OBX4/OBX5 -> OBX6`: verification is final-wave hardening, not parallel speculation

## 6. Wave Plan

| Wave | Lanes | Goal | Advance gate |
| --- | --- | --- | --- |
| `obx-wave0` | `OBX-ORCH` | freeze docs, contracts, metadata, and shared ownership | spec, roadmap, and swarm plan reviewed |
| `obx-wave1` | `OBX1`, `OBX2` | land telemetry intelligence and guided workflow contracts | explainability, smoothing, probe guidance, and compound missions compile and test |
| `obx-wave2` | `OBX3`, `OBX4` | land replay intelligence and runtime decomposition in parallel | replay tests pass and scene runtime perf smoke is stable |
| `obx-wave3` | `OBX5` | layer atmospheric analyst features onto the new seams | cinematic, preset, ghost, and weather interactions are stable |
| `obx-wave4` | `OBX6` | final hardening, perf validation, and rollout readiness | full observatory suite, typecheck, and manual checklist pass |

## 7. Merge Order

1. `OBX-ORCH`
2. `OBX1`
3. `OBX2`
4. `OBX3` and `OBX4` in either order after `OBX1`, with `OBX-ORCH` resolving shared integration
5. `OBX5`
6. `OBX6`
7. `OBX-ORCH` final documentation and shared-file reconciliation pass

## 8. Why This Graph Is Valid

1. It makes the pressure model the shared substrate instead of letting each lane invent its own
   hunt semantics.
2. It keeps the highest-conflict shell and canvas files under one owner.
3. It allows replay and runtime work to advance simultaneously once contracts are frozen.
4. It treats atmospheric work as a consumer of stable systems, not a source of more monolith code.
5. It gives hardening its own lane so performance and validation do not get squeezed out at the end.
