# Spec 20: Hunt Observatory Analyst Experience

## Status

Implemented 2026-03-20

## Problem Statement

The current observatory already renders a compelling 3D hunt world, but it still leans too far toward visual richness and not far enough toward analyst clarity. Operators need:

- explainable telemetry
- guided next actions after probes
- richer mission synthesis
- replay tooling that supports actual investigation workflows
- runtime architecture that can absorb new scene intelligence safely

## Scope

This spec covers the next observatory evolution in `apps/workbench/src/features/observatory`:

- explainability panel for each district/station
- multi-lane pressure model with smoothing and hysteresis
- guided probes
- compound missions
- replay bookmarks, spike jumps, compare mode, and annotations
- canvas decomposition and runtime/perf contracts
- cinematic focus mode, case-note ghosts, analyst presets, hunt weather, and cooperative timeline mode

## Non-Goals

- real-time multiplayer scene sync
- generalized case-management system redesign
- audio stack expansion
- combat mechanics

## Product Requirements

### Telemetry And Explainability

- `OBSX-01`: Every station exposes a human-readable explanation payload describing why it is currently hot, including receipts, anomalies, investigations, findings, or policy drift when relevant.
- `OBSX-02`: Observatory pressure is represented as a multi-lane vector rather than a single winning lane or station summary alone.
- `OBSX-03`: Lane transitions use smoothing and hysteresis so stations do not visibly thrash when event pressure hovers around thresholds.
- `OBSX-04`: Operators can inspect what changed for a station over a recent window without leaving the observatory.

### Guided Probe And Mission Flow

- `OBSX-05`: Every probe result includes a delta summary, a why-it-matters summary, and a recommended next action.
- `OBSX-06`: Probe results can deep-link into the relevant workbench route or investigation surface.
- `OBSX-07`: Mission generation supports compound objectives derived from concurrent telemetry conditions, not only a single prioritized branch.
- `OBSX-08`: Mission and probe outcomes can emit replay markers and operator-visible follow-up cues.

### Replay And Collaboration

- `OBSX-09`: Replay supports bookmarks and jump-to-spike flows over the last 24 hours of telemetry.
- `OBSX-10`: Replay supports compare-now-vs-then views for stations and lane pressure.
- `OBSX-11`: Analysts can attach annotations to replay frames or ranges.
- `OBSX-12`: Cooperative timeline mode allows multiple markers or notes to coexist within the same replay surface.

### Scene Intelligence

- `OBSX-13`: The observatory can enter a cinematic why-this-matters mode that frames a hot district and overlays the causal chain.
- `OBSX-14`: Case-note ghosts can surface prior findings or receipt traces as faint in-world memory artifacts.
- `OBSX-15`: Analyst presets can swap camera, overlays, and lane emphasis quickly.
- `OBSX-16`: Hunt weather modulates ambient scene conditions using telemetry quality and pressure semantics.

### Runtime And Architecture

- `OBSX-17`: The observatory scene is decomposed into smaller bounded modules so shared-file pressure decreases and new features do not accumulate solely in `ObservatoryWorldCanvas.tsx`.
- `OBSX-18`: Idle observatory rendering uses event-driven invalidation so inactive districts remain cold.
- `OBSX-19`: Distant districts and NPC behavior degrade gracefully through LOD tiers.
- `OBSX-20`: Route pulses, eruptions, and similar frequently reused effects are pooled or memoized to reduce scene churn and replay cost.

## Technical Contract

### Telemetry Contract

The telemetry layer should output, per station:

- lane vector summary
- explanation payload
- recent delta summary
- recommended route
- recommended next action
- replay marker candidates

### Replay Contract

Replay should distinguish:

- raw frames derived from hunt history
- synthesized markers derived from telemetry, probes, or missions
- authored notes and collaborative annotations

### Scene Contract

Scene systems should consume a scene-intent object rather than re-deriving presentation logic across multiple components.

## Verification

- `npm --prefix apps/workbench run typecheck`
- `npm --prefix apps/workbench test -- src/features/observatory/__tests__`
- targeted telemetry smoothing tests
- mission recipe tests
- replay marker and compare-mode tests
- perf regression checks for idle invalidation and pooled scene resources

## Migration Notes

No backend schema migration is required for the first observatory expansion slice. The work is frontend- and scene-local, but the contracts should leave room for later persistence of analyst annotations or shared replay artifacts.
