# Hunt Observatory Expansion

> **Status:** Implemented | **Date:** 2026-03-20
> **Audience:** Workbench product, frontend, runtime, and swarm implementers
> **Scope:** Turn the existing Hunt Observatory in `apps/workbench` from a rich demo surface into an analyst-grade control room with legible telemetry, guided actions, replay collaboration, and scalable runtime architecture

This initiative builds on the current observatory foundation that already exists in the workbench:

- live hunt-to-observatory telemetry bridging
- mission generation and probe loops
- replay HUD and mission HUD
- immersive 3D scene with props, NPCs, particles, and camera systems

The next step is not more raw spectacle. The next step is making the observatory explain itself,
guide the operator, and stay maintainable as more scene intelligence is added.

## Reading Order

1. [Current State Review](./current-state.md)
2. [Target Architecture](./target-architecture.md)
3. [Spec 20: Hunt Observatory Analyst Experience](../../../../specs/20-hunt-observatory-analyst-experience.md)
4. [Implementation Roadmap](./roadmap.md)
5. [Swarm Execution Plan](./swarm-plan.md)

## Initiative Thesis

- The observatory should explain hunt pressure, not merely visualize it.
- Probe and mission systems should generate actionable investigation flow.
- Replay should behave like an analyst tool, not a novelty scrubber.
- Cinematic and atmospheric features should be driven by telemetry semantics.
- `ObservatoryWorldCanvas.tsx` should stop being the place where every new feature goes to live forever.

## Code Anchors

| Area | Current files | Direction |
| --- | --- | --- |
| Telemetry derivation | `apps/workbench/src/features/observatory/world/observatory-telemetry.ts` | Expand from heuristic summaries to explainable multi-lane pressure |
| Mission logic | `apps/workbench/src/features/observatory/world/missionLoop.ts` | Move from simple branching to compound mission recipes |
| Shell orchestration | `apps/workbench/src/features/observatory/components/ObservatoryTab.tsx` | Keep shared composition thin and orchestrator-owned |
| Replay UI | `apps/workbench/src/features/observatory/components/ObservatoryReplayHud.tsx` | Grow into bookmark, compare, annotation, and collaboration tooling |
| Scene runtime | `apps/workbench/src/features/observatory/components/ObservatoryWorldCanvas.tsx` | Split into bounded scene subsystems before major feature growth |
| Runtime perf | `apps/workbench/src/features/observatory/utils/observatory-performance.ts` | Formalize idle invalidation, LOD, and pool budgeting |

## Deliverables In This Set

- grounded current-state inventory
- target architecture for explainability, replay, and scene intelligence
- formal product and technical requirements in Spec 20
- phased roadmap aligned to bounded implementation slices
- 5-wave swarm plan with lane ownership, merge order, and verification gates
