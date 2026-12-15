# Armada 3D v0.5.0 — Fleet Command

An offline capable browser RTS prototype with original procedural 3D ships, a high-detail starbase, textured planet and moon, sculpted asteroid field, animated meteors, upgraded hull surface and combat effects, graphics presets and live profiling, local skirmish, LAN relay multiplayer and a map/ship editor. This is an original fan-made game prototype, not an official Star Trek product or a faithful commercial remake.

## Quick start (offline bundle)

Install Node.js 18 or newer once. From this folder run `npm run offline`, then open `http://localhost:8080`. On LAN clients, open `http://HOST-LAN-IP:8080`, set the relay URL to `ws://HOST-LAN-IP:8787`, choose the same room and connect. Allow inbound TCP 8080 and 8787 on the host firewall. No internet connection or external assets are needed after Node.js is installed.

For development, use `npm run serve`. `npm run build` generates the self-contained production app in `dist/`. The service worker caches the app after its first load for subsequent offline play.

## Play and edit

Left-click a friendly vessel to select; Shift-click toggles it. Drag a selection box to select several ships. Right-click ground moves the group; Shift+right-click queues a waypoint and regular right-click replaces its route. Choose Wedge, Line, Column or Diamond formation and Escort, Hold or Focus Fire stance in Ship Systems. Formations give deterministic ship slots and rotate toward each move. Escort ships retaliate against enemies threatening nearby allies; Hold ships fire within range without chasing; Focus Fire shares one hostile target across the fleet. Right-click an enemy orders the group to attack. WASD/arrow keys pan, Q/E rotate, +/− or Page Up/Down zoom. Ctrl+Shift+1–6 jump to control panels; Tab cycles ships while the map is focused; Ctrl+A selects the visible fleet; Alt+1–5 recalls control groups and Alt+Shift+1–5 saves them. Build buttons commission ships. The roster adds five specialist vessels: Repair Ships restore nearby hull and shields; Destroyers launch heavy torpedoes; Electronic Warfare ships reduce nearby enemy weapon damage and sensor range; Science Ships counter jamming for nearby allies; Boarding Transports can capture non-base ships below 28% hull at close range once shields are down; Heavy Carriers deploy two fighter escorts that harass enemies. Their cost, combat values, and special ranges are kept in `js/config.js`; procedural hull variants are in `js/ships.js`. Miner ships gather asteroid ore and return it to a starbase for alloy; select miners, choose Mine selected, then click an asteroid. Starbases cost 650 credits and 420 alloy, and generate 1.25 credits/s. Build miners for 220 credits and 110 alloy. Select a ship to edit its name, hull, speed, range and damage. Battle alerts appear in the right panel; they automatically frame the attacker and target, and the alert can refocus the view. Starbases have 6,500 hull, 620 range, and 88 damage per shot, and automatically defend against nearby hostile ships. Fog of war starts enabled and remembers explored map cells; enemy assets outside current sensor coverage are concealed. Scouts (640 range) and Sensor Platforms (620 range) see farther than ordinary ships; each Sensors upgrade adds 180 platform range and Sensor I+ platforms reliably detect cloaked ships. Science ships provide 800-range cloak detection. Scouts and starbases also build probabilistic cloak contacts at close range, with odds rising as they approach. Select a scout, frigate or cruiser and use Engage cloak: cloak energy lasts about 14 seconds, movement slows, shields go offline, and weapons cannot fire until decloaked. Weapons and research upgrades continue as described below. Research grants up to three levels each of weapons (+15% damage per level), shields (+20% hull) and engines (+12% speed), with escalating credit/alloy costs. Weapons I unlocks photon torpedoes in the selected ship weapon-system editor; phasers fire rapidly for sustained damage, torpedoes fire slower and hit harder with more range, and Weapons II unlocks ion disruptors that drain shields and delay enemy return fire. Fleet shield doctrine is chosen in Research: Reflective shields reduce phaser damage and reflect some back, but take bonus torpedo damage; Adaptive shields learn against repeated phaser hits, while torpedoes disrupt them; Ablative shields have more capacity and resist torpedoes, but phasers penetrate better. Shields regenerate after a short delay. Destroyed vessels leave salvage wrecks; miners can collect their alloy and credits. Idle miners wait for a mining order. Build a second starbase, select both ends and establish a trade route; visible convoys deliver 90 credits and 18 alloy every 44 seconds. Deploy a shielded phaser turret from the HUD for 320 credits and 180 alloy. Nebulae damp sensors and slow movement, Ion Storms drain shields, and Minefields damage ships that linger. In Map Editor choose a ship, structure, or hazard and team, click Place, then click the map. Scenario & Mission Editor lets you set elimination, survival, credit, or objective-list victory conditions and author up to eight objectives; mission JSON exports include placed ships, starbases, resources, and rules. Reset clears the sector.

## Factions (v0.4.6)

Choose Blue and Red factions from the Fleet Roster panel. The Federation, Klingon Empire, Romulan Star Empire and Borg Collective have separate data-driven class labels, available ship rosters, costs and starting hull/speed/damage/range/fire-rate modifiers. The ship inspector shows faction and role. Shared weapons, research, shields, controls and combat rules stay in the common simulation; faction selection and each unit faction are saved in exported sectors and synchronized in multiplayer snapshots. Values are prototype balance starting points.

## Graphics and performance (v0.4.6)

Open Graphics & Performance to choose Performance, Balanced or High quality. The setting adjusts render resolution, shadows and distant decorative detail, and is saved locally. Enable the profiler to view approximate FPS, average frame time, draw calls, triangles and geometry count. Phasers, torpedoes and ion weapons now have distinct projectile visuals; shield hits pulse and destroyed vessels burst into expanding light, shock rings and sparks.

## Mission scripting (v0.4.6)

Scenario & Mission Editor supports timed reinforcements (up to 12 arrivals; choose time, ship, team, count and spawn coordinates), escort objectives (choose a friendly ship and destination coordinates), and branching campaigns. Attach exported sector/mission JSON as the victory and/or defeat follow-on. When the mission ends, Continue campaign loads that branch. Escort orders are issued when mission rules are applied; reaching the destination completes the objective, while losing the escort fails the mission. Branch files are limited to 2 MB and 500 ships. Export the current sector as a mission JSON to share the whole scenario.

## Multiplayer limits

The room relay elects a host, routes commands to it, keeps its latest full snapshot for reconnecting/late-joining players, and promotes a replacement host when needed. Clients retry interrupted connections automatically. It is still a prototype: it does not provide authoritative simulation, robust host election, anti-cheat, disconnect recovery or production-grade synchronization.

## Source map

`js/world.js` creates the lighting, procedural celestial bodies and animated space scenery; `js/config.js` holds shared ship data, faction registries and weapon data; `js/ships.js` contains ship model factories; `js/structures.js` contains starbase and sensor-platform factories; `js/simulation.js` owns gameplay rules; `js/input.js` handles pointer and group selection; `js/keyboard.js` handles camera keys and hotkeys; `js/ui.js` owns the HUD and editor; `js/main.js` composes these modules. Add new ship models in the ship factory module and structures in the structure factory module, then register their data in config.










See [GAMEPLAY-GUIDE.md](GAMEPLAY-GUIDE.md) for a concise gameplay, roster, controls, weapons, and roadmap reference.


## Ship roles, editable stats, and faction matchups (v0.4.6)

Ships use shared role baselines (scout, escort, line, carrier, economy, recon, sensor, support, artillery, disruption, boarding, and capital). Open **Faction ship stat tables** to tune hull, shields, speed, range, damage, fire interval, and build costs for each faction's classes. Edits affect active ships and production costs, save with exported sectors/missions, and synchronize through multiplayer commands and snapshots.

Faction advantages are data driven: Federation shields and repairs, Klingon aggression and boarding, Romulan cloaking and recovery, and Borg durability and regeneration. Favorable matchups are Federation over Borg, Borg over Romulan, Romulan over Klingon, and Klingon over Federation. The favored faction deals 12% extra damage; a faction's disadvantage reduces its damage into its counter by 6%. Each class and faction panel lists role counterplay and faction weaknesses.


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

## Legacy ship artwork (v0.4.8)

The game now loads local MilkShape 3D models and matching TGA textures for the Klingon, Borg and Romulan fleets. Models are selected by faction and class; unsupported classes keep the original faction model. Federation SOD artwork and other SOD-only ships remain in `artwork/` with their source credits because the browser renderer does not load Armada SOD directly. See `credits.txt` for creator acknowledgements and reuse notes.

## v0.4.8 image controls and map editor

Faction accented ship cards, defense turret buttons and starbase buttons now use images with detailed tooltips. Map Editor has a dedicated toolbar icon and opens on a paused sector; placing objects briefly closes the dialog and returns to it after the map click. Minefields use subtle blinking mines and trigger animated blast effects when they damage a ship.

## v0.4.9 minefield animation fix

Mine blink animation now updates the materials on each mine group’s child meshes, avoiding a runtime error when the hazard animates.

## v0.5.0 interface visuals and starbase placement

Faction selectors and fleet rows use faction emblems and team badges. Selected fleets show hull, shield, cloak, and weapon readiness icons. The Map Editor has image thumbnails and a selection preview. Starbase construction now uses a translucent 3D preview and asks for confirmation; build here, place again, or cancel.
