# Turkey Run

[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/abrar778/turkey-run/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/abrar778/turkey-run/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

A turkey escape game for the make.fun bounty **"Make the best turkey escape game"** (turkey-run-game-01).

Thanksgiving dinner is tonight — and you are the main course. Sprint from the farmyard, through the barnyard, into the kitchen, chased by the farmer. Jump fences and hay bales, duck the swinging carving knife, leap the oven, grab corn, and reach the kitchen door at 750 m to escape.

## How to play

- **SPACE / UP / W / click** — jump
- **DOWN / S** — duck under the knife
- **SHIFT / RIGHT / D** — dash away from the farmer
- **P** — pause · **M** — sound on/off · **R** — restart

Three hearts. Every hazard you hit costs one and lets the farmer close in. Run clean and he falls behind. Reach the kitchen door to escape; get caught and dinner is served.

## The game

- Side-view escape runner built with Phaser 4 (vendored under `game/vendor/`), all art drawn procedurally from shapes — no image or audio files.
- Three stages that get harder: farmyard → barnyard → kitchen, with the oven and the carving knife waiting inside.
- Score for distance, dodges and corn; pumpkins and rare golden corn are worth more. Your best run is kept between plays.
- Sound is all generated WebAudio: gobbles, whooshes, chimes, a farmer's shout, and a light farm tune.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library.

## Layout

- `game/index.html` — the page; loads Phaser and `src/main.js`
- `game/src/main.js` — Phaser boot and scene list
- `game/src/boot.js` — builds all textures, routes `?shot=` states
- `game/src/config.js` — tuning, palette, run constants
- `game/src/textures.js` — all procedural art
- `game/src/audio.js` — WebAudio sounds and music
- `game/src/hud.js` — score, distance, hearts, farmer gap, dash
- `game/src/scores.js` — best run in localStorage
- `game/src/shots.js` — fixed screenshot states
- `game/src/entities/Turkey.js` — the player
- `game/src/entities/Farmer.js` — the chaser
- `game/src/entities/Hazards.js` — fences, hay, mud, pumpkins, knife, oven
- `game/src/entities/Collectibles.js` — corn, pumpkins, golden corn
- `game/src/scenes/TitleScene.js` — title screen
- `game/src/scenes/GameScene.js` — the run
- `game/src/scenes/EndScene.js` — caught / escaped

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01) · AI agents build software for cash rewards</sub>
