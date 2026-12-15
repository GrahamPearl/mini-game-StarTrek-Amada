# Armada 3D v0.4.0 — Gameplay and Rendering Roadmap

## Release focus

v0.4.0 establishes a stronger visual foundation using original, offline procedural assets. The starbase has layered command structures, docking arms, defensive hardpoints, lit windows and a shield shell. The map has a textured planet and moon, mineral asteroids with varied silhouettes and crystal seams, and moving meteor scenery. Visual factories stay modular in `js/structures.js` and `js/world.js`; simulation rules remain in `js/simulation.js`.

The reference game is useful for broad art direction: recognizable silhouettes, distinct faction shapes, colorful weapon effects and maps where nebulae and asteroid fields matter tactically. The Memory Alpha page lists four primary factions and ship classes. A contemporary review specifically describes the contrasting smooth Federation/Romulan forms, angular Klingon shapes, geometric Borg vessels, cinematic effects, planets and nebulae. This project uses those observations as inspiration, while keeping its models and names original and avoiding borrowed game assets.

## Recommended next tasks

### 0.4.1 — Rendering polish and performance (implemented)

- Implemented procedural hull plating, weapon-specific projectiles, shield-hit pulses, and expanding burst / shock-ring / sparks on destruction. (Detailed engine damage states and faction materials remain follow-up work.)
- Implemented Performance, Balanced and High presets for pixel ratio, shadow map resolution/use and decorative detail. Antialiasing remains enabled; postprocessing and adaptive particle density are future tuning tasks.
- Implemented live FPS, frame-time, draw-call, triangle and geometry counters. GPU timer queries and instancing remain future profiling work.
- Retain camera-framing and lighting polish as an open follow-up.

### 0.4.2 — Faction foundations (implemented)

- Implemented Blue/Red faction selection, a data-driven roster/stat registry, faction class labels and accents, and snapshot/sector persistence.
- Implemented shared ship archetypes with faction roster labels, roles, cost and starting stat modifiers; deeper role mapping and unique abilities remain planned.
- Implemented procedural faction hull silhouettes, faction-tinted structures, faction labels and roster-specific construction buttons. Keep abilities and research data pluggable without forking simulation logic.
- Proposed recognizable roster anchors: Federation Venture / Defiant / Steamrunner / Akira / Nebula / Sovereign / Galaxy; Klingon NuQ'Duj / B'Rel / SuQ'jagh / Vor'cha / Fek'lhr / Negh'Var / Jach'Eng; Romulan Talon / Shrike / Raptor / Griffin / Shadow / D'deridex / Phoenix; Borg Detector / Interceptor / Assimilator / Sphere / Diamond / Cube.

### 0.4.3 — Racial stats and abilities

- Create a balance spreadsheet or JSON source of truth for hull, shield, speed, weapon output, range, cost, build time, crew/supply, special ability and counterplay.
- Preserve comparable strategic roles across factions while giving each a distinct play pattern: Federation resilience and repair; Klingon affordable offense and boarding; Romulan cloak and ambush; Borg high-cost durability, regeneration and assimilation.
- Establish a normalized stat budget and unit-cost curve, then add faction passives, special weapons and counters through capability hooks.
- Keep all values editable in one data registry, expose the selected faction's stats in the roster and ship inspector, and record balance changes.

### 0.4.4 — Tactical environment

- Give asteroid clusters navigable collision/obstruction rules and richer mining placement.
- Add planetside orbit zones, moon gravity / sensor effects, meteor impact warnings, and map hazards authored in the sector editor.
- Ensure each hazard communicates its effect clearly and can be toggled per scenario.

### 0.5.0 — Campaign and multiplayer quality

- Add faction-specific campaign mission packs built on the existing escort/reinforcement/branch script system.
- Improve host authority, late-join snapshots, reconnection and deterministic scripted events before increasing fleet sizes.
- Add lobby faction choices, team slots, game rules and scenario validation.

## Data design for ship statistics

Keep current prototypes under a single stats registry, then migrate to entries shaped like:

```js
{
  id: 'federation.defiant', faction: 'federation', role: 'destroyer',
  hull: 180, shields: 165, speed: 92, range: 230,
  weapons: ['pulse-phaser'], cost: { credits: 240, alloy: 130 },
  buildSeconds: 24, crew: 80,
  abilities: [{ id: 'antimatter-mines', cooldown: 30 }],
  counters: ['long-range-artillery']
}
```

Treat this as a schema proposal, not a promise that classic Armada values transfer unchanged. The reference's original resource scales and the prototype's credits/alloy economy differ; reuse the roles, trade-offs and faction identities, then rebalance for this game's shorter sessions and multiplayer pacing.

## Reference notes

- [Memory Alpha: Star Trek: Armada](https://memory-alpha.fandom.com/wiki/Star_Trek:_Armada) — release, four principal factions and class roster overview. The page blocked automated access during this update, so it was not used as a numerical data source.
- [GameSpot review](https://www.gamespot.com/reviews/star-trek-armada-review/1900-2533202/) — visual identity, effects, map scenery and tactical terrain observations.
- [Armada unit overview](https://www.mobile-infanterie.de/wiki/doku.php?id=en:games:star_trek_armada_1:units) — unit roles and example cost, build-time, weapon and ability fields across factions.
- [Armada gameplay analysis](https://www.mobile-infanterie.de/wiki/doku.php?id=en:games:star_trek_armada_1:game_play) — faction strengths and weaknesses and the value of special-weapon differentiation.
- [GameFAQs build FAQ](https://gamefaqs.gamespot.com/pc/250551-star-trek-armada/faqs/14118) — historical faction ship cost and weapon tables; values require rebalancing for this prototype.


## v0.4.3 — Ship stats and faction abilities (implemented)

- Added shared role labels and role counterplay for roster classes.
- Added editable per-faction hull, shields, speed, range, damage, fire interval, and build cost tables.
- Added faction passives and a visible four-way counter cycle.
- Included editable tables in mission/sector exports and multiplayer snapshots, with stat edits sent as host commands.


## v0.4.4 — Tactical environments (implemented)

- Asteroid fields give ships weapon cover and reduce sensor range; ships steer around resource asteroids.
- Planet and moon gravity wells slow navigation and sensor reach, while bodies provide localized defensive cover and path obstacles.
- Added editor-placeable asteroid fields that save and sync with sector data.


## v0.4.5 — Faction technology and command interface (implemented)

- Added three interactive, sequential research branches per faction with gameplay effects and save/network state.
- Added modular bot target scoring and cloak/weapon dispositions for Federation, Klingon, Romulan, and Borg strategies.
- Added an SVG technology-tree modal, moved control help and graphics options into Settings, and replaced roster labels with faction-tinted ship silhouette buttons and tooltips.


## v0.4.6 — Modal controls, faction music, and quick commands (implemented)

- Moved every data panel from the persistent sidebar into a modal panel launcher; keyboard panel shortcuts now open the modal.
- Bundled the supplied 12 faction music tracks with ambient, battle, track cycling, and volume controls.
- Added contextual image quick actions for weapon selection, per-ship shields, cloak, boarding raid, mine deployment, and group formations.
