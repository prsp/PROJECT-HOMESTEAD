# Implementation Roadmap

## Phase 0 — Web Foundation (current)

- Vite + TypeScript + Phaser bootstrap
- Main menu and playable scene
- 8-direction placeholder movement
- Camera follow and world bounds
- Deterministic starter terrain from a seed
- Basic obstacle collision
- Debug overlay
- Unit-test and build pipeline

**Exit:** Browser build starts reliably; player moves around a deterministic test map; typecheck, tests, and production build pass.

## Phase 1 — Player & World

- Extract authoritative world/player model from Phaser scene
- Shared tile/world coordinate utilities
- Tilemap rendering and collision data
- Deterministic terrain/biome generation
- Chunk lifecycle and streaming
- Resource placement and spawn rules

**Exit:** A seed creates a reproducible explorable world; chunk transitions do not lose world modifications.

## Phase 2 — Survival & Combat

- Health and combat resource model
- Input-driven attack, dodge, equipment
- Enemy entities and behavior
- Gathering and resource nodes
- Inventory and item definitions
- Crafting recipes

**Exit:** Complete a small loop: explore, fight, gather, return, craft.

## Phase 3 — NPC Foundation

- NPC entity model, needs, skills, personality
- Utility goal selection + FSM execution
- Navigation/pathfinding
- Job board, reservation, timeout, release, recovery
- Threat response and interruption/resume

**Exit:** NPCs can select and complete simple jobs without duplicate ownership or permanent stuck states.

## Phase 4 — Autonomous Settlement

- Building placement and validation
- Storage and resource transfers
- Farming, cooking, mining, smelting, crafting jobs
- Production/consumption accounting
- Player settlement policies

**Exit:** A small settlement sustains at least one complete production chain.

## Phase 5 — Social Simulation

- Relationship model
- Event-based memories
- Schedules, homes, personality influence
- Friendship and romance progression
- Family foundations

**Exit:** NPC behavior and relationships visibly evolve from simulated events.

## Phase 6 — Economy & Politics

- Trade and pricing
- Community stock and funds
- Scarcity and distribution policies
- Leadership, factions, trust, conflict

**Exit:** Economic/social simulation produces explainable, testable outcomes.

## Phase 7 — Web Release

- IndexedDB save slots, migrations, backups
- Export/import
- Browser compatibility and accessibility pass
- Performance profiling and optimization
- PWA/offline cache
- Public hosting and telemetry policy

**Exit:** Players can load the game from a URL and continue a validated local save.

## Explicitly out of scope for MVP

- Multiplayer implementation
- Accounts and matchmaking
- Cloud save
- Mobile-first controls
- Advanced mod support
- Full political simulation before social/economic prerequisites
