# ADR 0001: Web-first architecture

- Status: Accepted
- Date: 2026-12-23

## Context
The game must be playable directly in a desktop browser without a native installation. It combines action gameplay with a large simulation domain (NPCs, settlement, economy, society).

## Decision
Use TypeScript, Phaser 3, and Vite for the initial web client. Keep simulation state separate from Phaser presentation. Start single-player with local persistence planned through IndexedDB. Multiplayer is future scope.

## Consequences
Positive:
- Direct browser delivery and static hosting.
- TypeScript domain logic can be unit-tested outside the renderer.
- Clear boundary between presentation and simulation.

Trade-offs:
- Browser memory/performance constraints require careful profiling.
- Future multiplayer needs a true authoritative network design, not merely a transport wrapper.
- Current Phase 0 uses a temporary Phaser-based movement proof; simulation extraction is required before NPC systems expand.
