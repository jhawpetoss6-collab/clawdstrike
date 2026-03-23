# Hunt Observatory Analyst Experience - Target Architecture

> **Status:** Implemented reference | **Date:** 2026-03-20
> **Primary surface:** `apps/workbench/src/features/observatory`

## Architecture Goal

Reshape the observatory into five cooperating layers:

1. **Telemetry intelligence**
2. **Analyst workflow orchestration**
3. **Replay intelligence**
4. **Scene runtime**
5. **Atmospheric presentation**

The main architectural move is to stop treating the observatory as one large scene file with
embedded heuristics. Telemetry, guidance, replay, and presentation each get their own contract so
they can evolve without multiplying conflicts inside the canvas shell.

## Layer 1: Telemetry Intelligence

Primary anchors:

- `world/observatory-telemetry.ts`
- `world/stations.ts`
- `types.ts`

Target split:

- `world/telemetry/pressure-model.ts`
- `world/telemetry/explainability-model.ts`
- `world/telemetry/smoothing.ts`
- `world/telemetry/replay-frames.ts`

Responsibilities:

- derive multi-lane pressure per station
- preserve top contributors for explainability
- smooth lane transitions and station ownership with hysteresis
- expose stable route and recommendation metadata for probes, missions, and replay

## Layer 2: Analyst Workflow Orchestration

Primary anchors:

- `world/missionLoop.ts`
- `world/probeConsequences.ts`
- `commands/observatory-command-actions.ts`
- `components/ObservatoryTab.tsx`

Target split:

- `world/mission/mission-generator.ts`
- `world/mission/mission-recommendations.ts`
- `world/probe/probe-guidance.ts`
- `components/panels/ObservatoryExplainabilityPanel.tsx`

Responsibilities:

- generate compound missions from telemetry bundles, not just single-lane wins
- convert probe outcomes into explicit guidance cards
- connect recommendations to mapped routes and relevant hunt surfaces
- expose analyst-readable “why this matters” narratives

## Layer 3: Replay Intelligence

Primary anchors:

- `components/ObservatoryReplayHud.tsx`
- `world/observatory-telemetry.ts`
- `stores/observatory-store.ts`

Target split:

- `stores/observatory-replay-store.ts`
- `components/replay/ReplayBookmarkRail.tsx`
- `components/replay/ReplayComparePanel.tsx`
- `components/replay/ReplayAnnotationComposer.tsx`

Responsibilities:

- maintain replay bookmarks, jump targets, annotations, and comparative snapshots
- support operator and analyst markers on the same frame window
- decouple replay state from the main shell enough that it can evolve without bloating `ObservatoryTab.tsx`

## Layer 4: Scene Runtime

Primary anchors:

- `components/ObservatoryWorldCanvas.tsx`
- `world/npcCrew.tsx`
- `world/districtGeometry.tsx`
- `world/districtGeometryResources.ts`
- `vfx/ObservatoryVFXPools.tsx`

Target split:

- `components/world/ObservatorySceneShell.tsx`
- `components/world/ObservatoryDistrictLayer.tsx`
- `components/world/ObservatoryRouteLayer.tsx`
- `components/world/ObservatoryInteractionLayer.tsx`
- `world/runtime/invalidation.ts`
- `world/runtime/lod.ts`
- `world/runtime/resource-pools.ts`

Responsibilities:

- shrink the top-level canvas file into composable scene layers
- move idle behavior toward event-driven invalidation
- introduce LOD contracts for districts, NPCs, and ambient effects
- pool and memoize route/eruption/VFX resources across replay and live mode

## Layer 5: Atmospheric Presentation

Primary anchors:

- `components/ObservatoryWorldCanvas.tsx`
- `components/ObservatoryMissionOverlay.tsx`
- `components/ObservatoryRuntimeMonitors.tsx`

Target split:

- `components/atmosphere/WhyThisMattersSequence.tsx`
- `components/atmosphere/CaseNoteGhostLayer.tsx`
- `components/atmosphere/AnalystPresetController.tsx`
- `components/atmosphere/HuntWeatherController.tsx`

Responsibilities:

- trigger cinematic callouts when a station spikes or a recommendation becomes urgent
- materialize authored findings and receipt memory as in-world ghost artifacts
- provide instant analyst presets for camera, overlays, and emphasis
- change world ambience from telemetry quality and hunt confidence

## Shared Contracts

These contracts should be formalized before implementation work fans out:

- `PressureLaneVector`
- `StationExplainability`
- `ProbeGuidanceCard`
- `CompoundMissionPlan`
- `ReplayBookmark`
- `ReplayAnnotation`
- `ReplayComparisonSnapshot`
- `AnalystPreset`
- `WeatherState`

## Shared-File Rule

The following stay orchestrator-owned during swarm execution because multiple lanes need them:

- `components/ObservatoryTab.tsx`
- `components/ObservatoryWorldCanvas.tsx`
- `stores/observatory-store.ts`
- `types.ts`
- `utils/observatory-performance.ts`
- `docs/plans/clawdstrike/huntronomer/observatory-analyst-experience/**`
- `docs/specs/20-huntronomer-observatory-intelligence-and-analyst-experience.md`

Worker lanes should prefer extracted modules and integration-ready seams over direct edits in these
files.
