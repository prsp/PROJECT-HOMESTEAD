# MVP Acceptance Criteria

The MVP is a small playable single-player browser game, not the full autonomous society vision.

## Platform
- [ ] Loads in supported desktop browsers without a native installation.
- [ ] No uncaught runtime errors during a standard play session.
- [ ] Production build can be hosted as static web assets.

## Player & world
- [ ] 8-direction movement is normalized diagonally.
- [ ] Collision prevents walking through blocking world objects.
- [ ] Camera follows player and respects world bounds.
- [ ] Same world seed produces equivalent generated terrain.
- [ ] World/chunk modifications survive save/load.

## Combat & survival
- [ ] Player can attack and receive damage.
- [ ] Enemy state transitions are testable.
- [ ] Gathering produces inventory items.
- [ ] Crafting validates required ingredients and consumes them exactly once.

## NPC
- [ ] NPC has stable identity, needs, skills, and current task.
- [ ] NPC can select a goal and execute it.
- [ ] Jobs have exclusive reservations and expiry/release behavior.
- [ ] Interrupted jobs can be safely cancelled or resumed.
- [ ] Pathfinding failure produces recovery rather than an infinite loop.

## Settlement
- [ ] Buildings have placement constraints and persistent state.
- [ ] Storage has capacity and item accounting.
- [ ] At least one production chain works end-to-end.

## Persistence
- [ ] Save data is schema-versioned and validated.
- [ ] Reload restores player, world modifications, NPCs, and settlement.
- [ ] Failed/corrupt save load does not silently overwrite the last known good save.
- [ ] Export/import works before public alpha.

## Performance and quality
- [ ] Unit and integration tests cover critical simulation rules.
- [ ] Browser smoke test passes.
- [ ] Performance targets are measured on documented hardware.
- [ ] NPC population targets (10 active, 30 normal, 100 stress) are treated as benchmarks, not guarantees.

## Current Phase 0 status
Implemented: browser app shell, Main Menu, movement prototype, camera, deterministic placeholder map, obstacle collision, debug overlay, unit tests.

Not yet implemented: combat, inventory, crafting, NPC simulation, settlement, IndexedDB persistence, multiplayer.
