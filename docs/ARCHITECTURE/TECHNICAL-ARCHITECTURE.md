# Technical Architecture — 0.1

## Locked platform decisions

| Concern | Decision |
|---|---|
| Platform | Desktop browser |
| Language | TypeScript |
| Rendering/game framework | Phaser 3 |
| Build tool | Vite |
| Initial game mode | Single-player |
| Persistence direction | Local IndexedDB |
| Multiplayer | Future; no networking implementation in MVP |

## Architectural rule

**Simulation state is authoritative; renderer state is a projection.**

Phaser scenes, sprites, animations, and cameras must not become the source of truth for entities, inventory, jobs, relationships, or world state. Simulation modules should remain testable without creating a Phaser game instance.

## Runtime layers

1. Application: bootstrap, lifecycle, dependency wiring, scene startup.
2. Presentation: Phaser scenes, cameras, input mapping, sprites, tile rendering, effects.
3. Simulation: deterministic clock, world model, player/NPC entities, jobs, combat, settlement systems.
4. Data: content definitions, runtime state, serialization, migrations, save storage.
5. Platform: browser capabilities and future transport adapter boundary.

## Simulation timing

Use a fixed-step simulation accumulator independent of render FPS. The initial target is 30 simulation steps per second for core movement/combat once those systems are introduced. Lower-frequency systems use scheduled ticks (NPC decisions, needs, social/background updates). Phase 0 is intentionally simpler and uses Phaser Arcade Physics for the movement proof-of-concept; authoritative simulation extraction is a later milestone.

Do not run every NPC decision every rendered frame. Profile real workloads before locking frequencies or population caps.

## World model

- Seed-driven generation must be reproducible.
- World coordinates are expressed in world pixels or tile coordinates; conversion belongs in shared helpers.
- Use chunk boundaries as persistence and streaming units.
- Prototype generation may use handcrafted templates for important points of interest.
- Keep generation independent from Phaser display objects.

Initial experiment values (subject to benchmark): 16 px tiles for final pixel art; 32×32 tiles per chunk. Phase 0 currently uses a 32 px placeholder grid to improve visibility in the first playable test.

## NPC decision architecture

Use Utility AI to rank candidate goals and an FSM/Action Executor to carry out the selected goal. A job reservation must have an owner, expiry/timeout, cancellation/release behavior, and recovery path. Need and social simulation should use lower-frequency schedules than movement.

## Persistence

IndexedDB is the intended local persistence layer. Introduce versioned save envelopes, stable entity IDs, schema validation, migrations, and safe checkpointing. Avoid saving Phaser objects or transient graphics state. Provide export/import before public alpha.

## Multiplayer future boundary

Keep command intent and state mutation APIs transport-agnostic. Single-player uses a local command dispatcher. A future multiplayer implementation will require server authority, validation, conflict resolution, reconnect handling, and a defined synchronization model; a transport interface alone does not make the game multiplayer-ready. Do not add accounts, matchmaking, or network services in MVP.

## Performance

- Render only visible/nearby chunks.
- Simulate active entities at full fidelity.
- Use reduced-frequency/background updates for distant populations.
- Avoid repeated allocations in hot loops.
- Add performance instrumentation before increasing population targets.
- Treat 10 active NPC, 30 normal test NPC, and 100 stress-test NPC as test targets, not guarantees.

## Phase 0 implementation note

The current placeholder player uses Phaser Arcade Physics for a minimal playable proof. Before adding autonomous NPCs, extract player/world state and movement into framework-independent simulation modules, then make Phaser read and render that state.
