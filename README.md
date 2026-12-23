# PROJECT HOMESTEAD

A browser-first, top-down pixel-art survival and autonomous-colony simulation.

**Current milestone:** Phase 0 — Web Foundation Prototype  
**Platform:** Desktop browsers  
**Mode:** Single-player first; multiplayer is future scope  
**Persistence:** Local-first. IndexedDB integration is scheduled for a later phase.

## Vision

Explore, fight, gather, build a settlement, and live alongside NPCs who pursue their own needs, jobs, relationships, and ambitions. The player establishes policies; NPCs make local decisions.

> The player can build a civilization, but cannot control every life in it.

## Locked decisions

- Desktop browser first (Chrome, Edge, Firefox)
- Top-down 2D pixel art; action combat
- Seed-based procedural world generation
- Hybrid NPC control
- Single-player MVP
- Local saves first
- Multiplayer is future scope, not part of the MVP

## Technology

- TypeScript
- Phaser 3 for 2D presentation, input, camera, and scenes
- Vite for development and production builds
- Vitest for unit tests
- Playwright for browser smoke tests
- IndexedDB for a later persistence milestone

The simulation model is separate from Phaser display objects. Phaser renders model state; it does not own authoritative world/NPC state.

## Requirements

Node.js 20.19+ or 22.12+, and npm.

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## Quality checks

```bash
npm run typecheck
npm run test
npm run build
```

Optional browser smoke test:

```bash
npx playwright install chromium
npm run test:e2e
```

## Phase 0 controls

- WASD / Arrow keys: move
- F1: show/hide debug overlay

## Current implementation

Phase 0 includes application bootstrap, Main Menu, playable prototype scene, 8-direction movement, camera follow, deterministic test terrain, simple obstacle collision, debug overlay, and unit tests.

Not implemented yet: combat, gathering, inventory, crafting, autonomous NPCs, settlement production, IndexedDB saves, cloud services, and multiplayer.

See [Technical Architecture](docs/ARCHITECTURE/TECHNICAL-ARCHITECTURE.md), [Roadmap](docs/IMPLEMENTATION/ROADMAP.md), and [MVP Acceptance Criteria](docs/QA/MVP-ACCEPTANCE-CRITERIA.md).
