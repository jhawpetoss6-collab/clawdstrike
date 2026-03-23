# Hunt Observatory Expansion - Target Architecture

## Architectural Goal

Turn the observatory into an analyst-grade system with three explicit layers:

1. `Telemetry Intelligence`: derive stable, explainable, multi-lane pressure from hunt events.
2. `Operator Guidance`: convert telemetry into guided probes, compound missions, replay markers, and route actions.
3. `Scene Intelligence`: express the same semantics through 2D panels, 3D overlays, camera cues, weather, and memory artifacts without overloading a single canvas file.

## Core Model Additions

### 1. Multi-Lane Pressure

Replace the single dominant-station story with a pressure vector model per station:

- `signal`
- `targets`
- `run`
- `receipts`
- `judgment`
- `watch`

Each lane should expose:

- `raw`
- `smoothed`
- `delta`
- `confidence`
- `topFactors`

This supports both operator explainability and scene-driven emphasis.

### 2. Explainability Snapshot

Every station snapshot should carry a structured explanation object:

- `headline`
- `factors[]`
- `eventRefs[]`
- `deltaSummary`
- `recommendedRoute`
- `recommendedNextAction`

This explanation object is the contract shared across panels, probes, missions, replay, and cinematic cues.

### 3. Replay Marker Model

Replay should not be just frames. It needs durable analyst-facing markers:

- `bookmark`
- `spike`
- `probe`
- `mission`
- `note`
- `compare-anchor`

Markers should reference stations, lanes, event IDs, and optional authored notes.

### 4. Scene Intent Model

The world layer should consume explicit intent, not infer it from scattered state:

- `focusReason`
- `focusStationId`
- `presetId`
- `weatherMode`
- `ghostMode`
- `compareMode`

This keeps cinematic mode, presets, hunt weather, and case-note ghosts composable.

## Component Boundaries

### Telemetry Intelligence

Owns:

- event reduction
- smoothing and hysteresis
- explanation generation
- replay frame derivation
- mission/probe input contracts

Primary files:

- `apps/workbench/src/features/observatory/world/observatory-telemetry.ts`
- new helpers under `apps/workbench/src/features/observatory/world/`

### Operator Guidance

Owns:

- explainability panel
- analyst preset bar
- probe outcome cards
- mission recipe generation
- replay timeline controls and annotations

Primary files:

- `apps/workbench/src/features/observatory/components/ObservatoryReplayHud.tsx`
- `apps/workbench/src/features/observatory/components/ObservatoryProbeHud.tsx`
- `apps/workbench/src/features/observatory/components/ObservatoryMissionHud.tsx`
- new panel and store modules

### Scene Runtime

Owns:

- camera focus choreography
- world overlays
- district renderers
- LOD rules
- invalidation policy
- pooled VFX and route resources

Primary files:

- `apps/workbench/src/features/observatory/components/ObservatoryWorldCanvas.tsx`
- `apps/workbench/src/features/observatory/world/districtGeometry.tsx`
- `apps/workbench/src/features/observatory/world/districtGeometryResources.ts`
- `apps/workbench/src/features/observatory/world/npcCrew.tsx`
- `apps/workbench/src/features/observatory/utils/observatory-performance.ts`

## Data Flow

```text
Hunt events / investigations / findings / receipts
  -> telemetry reduction
  -> station lane vectors + explainability snapshots
  -> mission / probe / replay marker derivation
  -> shell panels + HUDs + command actions
  -> scene intent model
  -> camera / overlays / weather / ghosts / beacons
```

## Shared File Discipline

These files should stay orchestrator-owned during implementation because they are composition hotspots:

- `apps/workbench/src/features/observatory/components/ObservatoryTab.tsx`
- `apps/workbench/src/features/observatory/components/ObservatoryWorldCanvas.tsx`
- `apps/workbench/src/features/observatory/stores/observatory-store.ts`
- `apps/workbench/src/features/observatory/types.ts`
- `apps/workbench/src/components/workbench/hunt/hunt-layout.tsx`
- `apps/workbench/src/lib/commands/hunt-commands.ts`

Worker lanes should prepare integration-ready modules around these seams rather than editing all shared files directly.

## Non-Goals

- real-time multiplayer scene sync
- combat or damage systems
- generalized report-authoring workflow beyond timeline annotations
- replacing the workbench hunt surfaces; the observatory complements them
