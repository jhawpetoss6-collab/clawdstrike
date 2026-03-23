# Hunt Observatory Expansion - Current State

> **Status:** Grounded review of the current `apps/workbench` observatory implementation

## What Already Exists

The workbench observatory is no longer a disconnected mock. It already has several production-worthy building blocks:

1. Hunt events flow into the observatory through the telemetry bridge and are reduced into station state in `apps/workbench/src/features/observatory/world/observatory-telemetry.ts`.
2. Missions are synthesized from live state in `apps/workbench/src/features/observatory/world/missionLoop.ts`.
3. The shell-level experience already includes replay, probe, mission, flow-mode, and camera lifecycle handling in `apps/workbench/src/features/observatory/components/ObservatoryTab.tsx`.
4. Route jumps and workbench navigation already exist in `apps/workbench/src/features/observatory/commands/observatory-command-actions.ts`.
5. The world has real production atmosphere: post FX, props, particles, character polish, district geometry, and NPC crews.

## What Is Still Missing

### 1. Telemetry is smart but not legible

The current telemetry model can decide station pressure, likely station, affinity, emphasis, replay frames, and mission context, but operators still cannot inspect the causal chain behind those decisions. There is no first-class explanation payload for:

- which receipts drove a station hot
- which anomalies mattered most
- whether policy drift or investigation activity contributed
- what changed since the previous probe or replay frame

### 2. Pressure is over-compressed

The current model collapses pressure into one dominant station or lane too early. Real hunt pressure often spans multiple lanes at once:

- signal + targets
- receipts + judgment
- run + watch

The observatory should show blended pressure without forcing a single winner as the only story.

### 3. Probe and mission loops need stronger operator guidance

The current systems can dispatch probes and generate missions, but they still lean more cinematic than analytical. Missing pieces include:

- probe outcome deltas
- recommended next action
- route jump rationale
- multi-condition mission recipes
- mission-generated replay markers

### 4. Replay is underpowered relative to the scene

Replay already exists, but it is still missing the tools analysts actually need:

- bookmarks
- jump-to-spike
- compare-now-vs-then
- frame/range annotations
- collaborative markers

### 5. Scene growth is constrained by file ownership

`apps/workbench/src/features/observatory/components/ObservatoryWorldCanvas.tsx` remains the main expansion bottleneck. Even after prior extraction work, it is still a large shared file and therefore the main merge-conflict and regression surface for future features.

### 6. Runtime efficiency is not yet treated as a first-class contract

The observatory already has some performance helpers, but the next wave of features will need stronger contracts for:

- event-driven invalidation
- LOD tiers
- pooled route and eruption resources
- scene subsystem boundaries
- perf regression tests

## Key Risks

| Risk | Why it matters |
| --- | --- |
| Shared-file congestion | `ObservatoryTab.tsx`, `ObservatoryWorldCanvas.tsx`, `observatory-store.ts`, and `types.ts` can become merge hot spots |
| Telemetry thrash | richer pressure logic without smoothing will create unstable UX |
| Replay scope creep | adding collaboration and compare mode can bloat shell state unless the data model is explicit |
| Feature-first scene growth | cinematic/weather/ghost features will become expensive if added before canvas decomposition and perf gating |

## Immediate Planning Consequences

1. Canvas decomposition and telemetry contracts should land before the most ambitious scene features.
2. Explainability should ship before or alongside guided probes so the recommendations are auditable.
3. Replay collaboration should be built on top of explicit marker models, not ad hoc component state.
4. Shared shell files should remain orchestrator-owned during the swarm.
