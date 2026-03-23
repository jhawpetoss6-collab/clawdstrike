# Hunt Observatory Analyst Experience

> **Status:** Implemented | **Date:** 2026-03-20
> **Audience:** Workbench, hunt, 3D runtime, product, and swarm implementers
> **Scope:** Turn the current observatory in `apps/workbench/src/features/observatory` into an explainable, analyst-native hunt surface without regressing world performance

This initiative is the next observatory step after the AAA polish milestone. The current world is
already visually rich and wired to live hunt telemetry, but it still behaves more like a reactive
showpiece than an analyst control surface. The target here is a world that explains itself,
recommends actions, supports serious replay work, and scales technically as the scene becomes more
dynamic.

## Reading Order

1. [Current State Review](./current-state.md)
2. [Target Architecture](./target-architecture.md)
3. [Spec 20: Hunt Observatory Analyst Experience](../../../../specs/20-hunt-observatory-analyst-experience.md)
4. [Implementation Roadmap](./roadmap.md)
5. [Swarm Execution Plan](./swarm-plan.md)

## Source Material

- Existing observatory surfaces:
  - `apps/workbench/src/features/observatory/components/ObservatoryTab.tsx`
  - `apps/workbench/src/features/observatory/components/ObservatoryWorldCanvas.tsx`
  - `apps/workbench/src/features/observatory/components/ObservatoryReplayHud.tsx`
  - `apps/workbench/src/features/observatory/world/observatory-telemetry.ts`
  - `apps/workbench/src/features/observatory/world/missionLoop.ts`
  - `apps/workbench/src/features/observatory/world/npcCrew.tsx`
  - `apps/workbench/src/features/observatory/commands/observatory-command-actions.ts`
- Hunt-side signal path:
  - `apps/workbench/src/components/workbench/hunt/hunt-layout.tsx`
  - `apps/workbench/src/features/hunt/components/HuntTelemetryBridge.tsx`
- Existing top-level planning:
  - `.planning/ROADMAP.md`
  - `.planning/REQUIREMENTS.md`
  - `docs/plans/multi-agent/*.md`

## Initiative Thesis

- The observatory should explain why a district is hot, not just render it hot.
- Telemetry should be multi-lane and stable, not a single winner that thrashes near thresholds.
- Probes and missions should produce guided next actions into real hunt surfaces.
- Replay should function as analyst tooling, not only as a playback slider.
- The world runtime should become more modular and more event-driven as more behavior lands.

## Deliverables In This Set

- Current-state inventory of what already exists and where the gaps are
- Target architecture for telemetry, analyst workflow, replay, and scene runtime
- A formal spec for the new analyst-facing contracts and performance expectations
- A phased roadmap covering every requested feature and improvement
- A 5-wave swarm topology with explicit file ownership, dependencies, and verification gates
