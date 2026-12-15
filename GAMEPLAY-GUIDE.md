# Armada 3D v0.5.0 — Gameplay Guide

## Faction selection

Choose Blue and Red factions in Fleet Roster. Each faction has its own available roster, class names, costs, starting stat modifiers, ship silhouettes and accent colors. The current foundation provides four factions: Federation (durability / shields), Klingon (offense / affordability), Romulan (speed / range), and Borg (high hull / slow movement / higher cost). Select a ship to see its faction, class, role, hull, speed, range and damage. Selection synchronizes with the room snapshot and is stored in exported sectors. These modifiers are initial balance values and will be tuned as faction abilities and counters are added.

## v0.4.6 graphics and performance

The Graphics & Performance panel offers Performance, Balanced and High presets. These change render resolution, shadow-map use/resolution and nonessential scenery. Settings persist locally. The optional live profiler reports FPS, average frame time, draw calls, triangle count and geometry count. Weapon bolts use distinct phaser, photon torpedo and ion visuals; shields shimmer on impact, and destroyed ships/stations produce expanding bursts, shock rings and sparks.

## v0.4.0 visuals

The sector now includes a detailed multi-ring starbase with docking bays, turret emplacements and emissive windows; a procedural textured planet and moon; irregular mineral asteroids with crystal seams; and animated distant meteors. The geometry and textures are generated locally, so no external art downloads are required.

## Objective and economy

Command the blue fleet, expand its starbases, gather resources, research upgrades, and complete the active mission. The default mission is to defeat the red fleet. Use Scenario & Mission Editor to author elimination, survival, credit-goal, or objective-list missions; export a mission JSON to share its units, bases, and rules. Fog of war is enabled by default: sensors reveal nearby assets and retain explored territory. Earn credits from starbases and trade routes; miners gather asteroid resources and salvage from wrecks.

## Controls

- **Left-click:** select a friendly ship. **Shift-click** adds or removes it from selection. Drag on the map to box-select.
- **Right-click ground:** move selected ships. **Shift + right-click ground:** queue a waypoint. Right-click an enemy to attack.
- **W/A/S/D** or **arrow keys:** pan camera; **Q/E:** rotate; **mouse wheel**, **+/-**, or **Page Up/Down:** zoom. **Middle mouse:** pan. **Home:** focus selected ships.
- **Tab / Shift+Tab:** cycle ships when the map has focus. **Ctrl+A:** select visible friendly ships. **Alt+1–5:** recall groups; **Alt+Shift+1–5:** save groups. **Ctrl+Shift+1–6:** jump to control panels.
- Choose a **Wedge, Line, Column, or Diamond** formation and an **Escort, Hold, or Focus Fire** stance in Ship Systems.

Connect to the same relay URL and room to play over LAN. The relay elects one simulation host per room, routes player commands to that host, and retains its latest full sector snapshot for joiners and reconnecting players. Reconnection retries automatically.

## Scenario editor

Use the Scenario & Mission Editor panel to name a mission, add a briefing, choose an elimination, survival-time, credit-goal, or all-objectives victory rule, and add up to eight objectives. Objective types are eliminate a team, own a number of starbases, reach credits, or survive for a duration. Map Editor can place ships and starbases; Export Mission writes a JSON sector with placements and mission rules, and Import Mission loads it.

## Fleet roster

| Ship | Role |
| --- | --- |
| Scout | Fast reconnaissance and cloak detection |
| Frigate | General escort and combat |
| Cruiser | Durable line combat |
| Carrier | Command vessel with broadside weapons |
| Miner | Gathers asteroid ore and wreck salvage |
| Science ship | Detects cloaked ships; nearby allies resist electronic jamming |
| Sensor platform | Stationary long-range sensor and cloak detector after sensor research |
| Repair ship | Restores nearby allied hull and shields |
| Destroyer | Long-range photon torpedo specialist |
| Electronic warfare ship | Reduces nearby enemy weapon damage and sensor range |
| Boarding transport | Attempts to capture a nearby ship at 28% hull or less, after its shields are depleted; cannot capture starbases |
| Heavy carrier | Deploys two fighter escorts against nearby enemies |
| Starbase | Heavily armed defensive structure; generates credits |

## Weapons and defenses

- **Phasers:** rapid energy fire for steady damage.
- **Photon torpedoes:** slower, harder-hitting shots with longer range. Weapons I research unlocks torpedoes for other ships; Destroyers carry them from the start.
- **Ion disruptor:** unlock at Weapons II. It drains shields, increases follow-up damage briefly, and slows the target’s return fire while its systems recover.
- **Shields:** Standard is balanced; Reflective counters phasers and returns some damage; Adaptive resists repeated phaser hits; Ablative has greater capacity and resists torpedoes.
- **Deployable defense turret:** place an automatic shielded phaser turret from the HUD for 320 credits and 180 alloy. Map Editor can place turrets freely.
- **Map hazards:** nebulae reduce sensor reach and slow ships; ion storms pulse shield-draining damage; minefields damage ships that remain inside. Use Map Editor to add hazards to exported missions.
- **Cloaking:** scouts, frigates, and cruisers can cloak. Cloaking drains energy, slows movement, disables shields, and prevents firing. Scouts and starbases may detect cloaked vessels nearby; science ships and upgraded sensor platforms detect them reliably.

## Planned development

1. Add ship veterancy, fleet command progression, and persistent campaign saves.
2. Add mission scripting for timed reinforcements, escort targets, and branching campaign outcomes.
3. Add more hazard interactions, countermeasure equipment, and additional map scenarios.

The game is an original offline-capable browser RTS prototype. Ship stats and roles are configured in `js/config.js`; procedural ship models live in `js/ships.js`; simulation rules remain in `js/simulation.js`.

## Mission scripting

In Scenario & Mission Editor, add an Escort ship objective, choose a friendly vessel, and set destination X/Z coordinates. Applying the mission sends that ship to the destination; it must survive, and reaching the destination completes the objective. Set victory to Complete all objectives to make escort success a campaign victory condition. Add timed reinforcement rows to spawn a chosen ship type/team/count at the configured map coordinates. Attach exported sector or mission JSON to Victory next mission and/or Defeat next mission; after the outcome, choose Continue campaign to load the branch. Branch uploads are limited to 2 MB and 500 ships. Export the mission to preserve scripts and branches.


## v0.4.6 ship balance and faction abilities

The Fleet roster panel now includes faction strengths, weaknesses, favored targets, and counterplay. The **Faction ship stat tables** panel edits each roster class's hull, shield capacity, speed, weapon range, damage, firing interval, and credits/alloy cost. Values update live, and are preserved in exported mission/sector files and shared multiplayer state.

Shared roles make ships comparable across factions: scouts and recon vessels provide information; escorts and line ships fight the main engagement; carriers and capital ships project force; economy and support classes sustain a fleet; sensor, artillery, disruption, and boarding ships provide specialist options. The matchup cycle is Federation > Borg > Romulan > Klingon > Federation. The advantaged faction deals 12% additional damage to its target, while that target deals 6% less damage back. Faction passives reinforce their theme: Federation shield regeneration and repair, Klingon wounded-ship cadence and boarding, Romulan cloak efficiency, and Borg shield regeneration.


## v0.4.6 — Tactical environments

Asteroid belts now offer cover: ships in a field take reduced weapon damage, with torpedo salvos retaining more impact. Nearby rocks also reduce sensor reach. Individual resource asteroids slow and deflect movement, so ships steer around them while miners can still approach to collect ore. The map editor can place asteroid fields in custom sectors.

The Nacre planet and moon now occupy playable space. Their gravity wells slow ships and damp sensors; the planetary body and moon provide defensive cover near their atmospheres. Ship movement steers around their solid surfaces. Nebula, ion storm, and minefield effects remain active. Environmental zones and placed asteroid fields are included in sector exports and multiplayer map commands.


## v0.4.6 — Faction technology and command interface

Each faction now has three research branches, each with three ordered tiers. Open **Faction Tech** to view the tree as an interactive SVG image and spend credits/alloy on the next node for Blue's selected faction. Each node changes a live combat stat, repairs, cloaking, sensors, or boarding behavior; progress persists in sector exports and multiplayer snapshots.

- **Federation:** Aegis Grid shields, Relief Network repairs, Precision Phasers damage. Hold a supported line and prioritize enemies threatening allies.
- **Klingon:** Raptor Engines speed, Disruptor Doctrine damage, Warrior Raids boarding. Close quickly, pursue weakened targets, and commit assault ships.
- **Romulan:** Cloaking Field efficiency, Tachyon Intelligence sensors, Decisive Ambush damage. Conceal approach, strike exposed targets, then disengage.
- **Borg:** Adaptive Regeneration shields, Living Alloy hull, Assimilation Cutters damage. Concentrate fire and advance with durable high-value units.

The bot policies are modular in `js/bot.js`: `chooseBotTarget` assigns faction-specific target scores, and `botDisposition` selects ambush/cloak or faction weapons. The main update loop calls these policy hooks; this keeps faction tactics data-driven and makes additional scripts straightforward. Settings now holds control help and graphics options. Ship production buttons use faction-colored ship silhouettes, accessible labels, cost badges, and stat-rich tooltips.


## v0.4.6 — Modal controls, faction music, and quick commands

Control panels now open in a centered modal from the Controls launcher; the former persistent side window is removed. Ctrl+Shift+1–6 opens the corresponding modal panel. Settings contains display, fog-of-war, volume, and keyboard guidance.

The supplied faction music is included locally for offline play: each faction has an ambient track and two battle tracks. The music transport follows the Blue faction, cycles tracks, switches to battle music during engagements, and returns to ambient music after combat subsides. Browser audio starts after the first user interaction; the transport and volume are available in the header and Settings.

With a selected ship, the map displays icon buttons for phasers, photon torpedoes, ion disruptors, shield doctrines, and cloaking where available. Electronic-warfare ships can lay team-safe minefields; boarding ships can direct teleport raids at enemy ships. Selecting multiple ships exposes formation icons. Buttons include accessible labels and hover tooltips.

## v0.4.8 legacy ship models

Klingon, Borg and Romulan units with supplied MilkShape source models now render those models and their authored TGA material maps. Federation and any ship available only as an Armada SOD retain the built-in faction model pending a compatible source conversion. Artwork credits and pack reuse notes are in `credits.txt`.

## v0.4.8 map editing and command icons

Open Map Editor from the map icon in the main toolbar. The battle pauses while it is open. Select a unit, structure or hazard and choose Place; click a location on the map, then the editor reopens. Build buttons show faction-colored images; move the pointer over a button for its ship and cost details. Minefields are difficult to see at tactical zoom and detonate with a visible burst on contact.

## v0.4.9 minefield fix

Fixed a browser error in minefield blink animation; mines continue to animate and detonate on contact.

## v0.5.0 visual controls

Faction and team badges appear in selectors and fleet rows. The selected fleet status rail shows hull, shields, cloak and weapon readiness. The Map Editor palette shows faction-aware ship and structure thumbnails plus hazard icons and a larger preview. To build a starbase, click its main-view icon, move the ghost to the desired location and click; use Build here, Place again or Cancel.
