# Hunt Observatory Analyst Experience - Current State

> **Status:** Reviewed 2026-03-19
> **Scope:** `apps/workbench/src/features/observatory/**` and hunt-side telemetry feeders

## What Already Exists

The observatory is no longer a fake demo surface.

- Live hunt events already flow through telemetry bridges into observatory state.
- The world already derives station status, emphasis, replay frames, and mission pressure from
  hunt activity.
- Missions, probes, minimap routing, replay UI, and direct command actions already exist.
- The scene already has post-processing, camera work, particles, district detail, NPCs, and
  runtime performance helpers.

## Where The Surface Is Still Weak

### Product Gaps

- Telemetry is still mostly heuristic and opaque. Operators cannot inspect why a district became
  active or which inputs contributed most strongly.
- Station pressure still collapses toward a single dominant lane in operator-facing behavior,
  even though hunts often involve simultaneous signal, receipt, and judgment pressure.
- Probe outcomes are still too shallow. They need action recommendations, causal deltas, and
  direct bridges into the next hunt surface.
- Replay lacks analyst affordances such as bookmarks, spike jumps, annotations, comparative
  views, and shared markers.
- The richest atmospheric hooks exist, but they do not yet express hunt semantics like authored
  findings, operator presets, or causal camera callouts.

### Runtime / Architecture Gaps

- `ObservatoryWorldCanvas.tsx` remains the primary conflict and regression magnet. It is still the
  most expensive place to iterate.
- Shared shell files like `ObservatoryTab.tsx`, `observatory-store.ts`, and `types.ts` are now
  touched by multiple feature families and should not be treated as casual lane-owned files.
- Render invalidation, LOD, and pooled resources exist only in partial form. The runtime still
  does too much work for distant or inactive districts.
- Telemetry output can thrash around thresholds because smoothing and hysteresis are not first-class
  contracts yet.

## Code Anchors

| Concern | Current anchor | Current role |
| --- | --- | --- |
| Shell state and mode switches | `apps/workbench/src/features/observatory/components/ObservatoryTab.tsx` | Owns live vs replay mode, mission and probe wiring, and shell-level controls |
| Scene monolith | `apps/workbench/src/features/observatory/components/ObservatoryWorldCanvas.tsx` | Owns camera, districts, VFX, NPC composition, interaction, and much of the runtime coordination |
| Telemetry derivation | `apps/workbench/src/features/observatory/world/observatory-telemetry.ts` | Converts hunt event history into station state, replay frames, and route metadata |
| Mission planning | `apps/workbench/src/features/observatory/world/missionLoop.ts` | Builds mission plans and branch logic from current station pressure |
| Replay controls | `apps/workbench/src/features/observatory/components/ObservatoryReplayHud.tsx` | Current playback slider and replay shell |
| Probe consequences | `apps/workbench/src/features/observatory/world/probeConsequences.ts` | Computes post-probe effects and recommendations |
| Runtime perf helpers | `apps/workbench/src/features/observatory/utils/observatory-performance.ts` | Hosts performance-related helpers and thresholds |
| NPC simulation | `apps/workbench/src/features/observatory/world/npcCrew.tsx` | Crew patrol and reaction behavior |

## Planning Constraints

1. Shared wiring files must stay orchestrator-owned during swarm execution.
2. Telemetry contracts need to land before guided probes, analyst replay, or atmospheric callouts
   can be correct.
3. Replay and scene-runtime work can proceed in parallel once the pressure model is frozen.
4. Canvas decomposition has to happen as part of feature delivery, not as a separate refactor-only
   detour.
5. Performance work needs explicit budgets and verification; otherwise new analyst features will
   steadily erode frame stability.
