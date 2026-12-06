# Pippa and the Moon Lantern

[![best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/kikaymalla93-bot/point-click-game/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/kikaymalla93-bot/point-click-game/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A complete point-and-click game that plays offline in a desktop browser from its
own files — no assets, no network requests. Every picture is drawn with canvas
paths and every sound is synthesised with WebAudio.

## The story

Dusk in the attic, and the festival is tonight — but the Moon Lantern has gone
dark. Pippa the repairer has two tools on her belt: a **Brass Key** and a
**Copper Wire**. Momo the orange cat sits on the rug and knows more than she lets
on.

## How to play

- **Click a hotspot** — the Brass Lantern, Momo the Cat, or the Round Window —
  and Pippa walks over before she uses it.
- **Click an inventory object** (or press `1` / `2`) to pick it up, then click a
  hotspot to use it there. `Esc` puts it back.
- **Tab** moves the hotspot focus, **Enter** uses the focused hotspot, **M**
  mutes the sound, **R** plays again after a win.
- Hover a hotspot to see its name; the pulsing star and ring mark everything
  you can use.

## The puzzle

The repair is a chain, and the order matters:

1. Use the **Brass Key** on the **Round Window** to open its locked shutter —
   moonlight pours in.
2. Use the **Copper Wire** on the **Brass Lantern** to wind its copper coil
   (it needs moonlight to work by).
3. **Touch the lantern** — it burns gold, and the festival is saved.

Wrong uses get their own answers, and Momo remembers: her first click is a
hint, her second is a reminder that points at whatever step comes next.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

## Layout

- `game/index.html` — the page; `game/src/` holds one job per file:
  `config.js` (sizes, hotspots, palette), `art.js` (all canvas drawing),
  `audio.js` (WebAudio sounds), `character.js` (Pippa's walk), `dialogue.js`
  (the dialogue line), `inventory.js` (the two objects), `puzzle.js` (the
  chained puzzle and Momo's memory), `shots.js` (the screenshot scenes),
  `main.js` (boot, loop and input).
- `screenshots/` — three real renders of the game in a browser: the attic at
  dusk, mid-game with the window open, and the win.
- `main.ts` — the hand-in program: it copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json` with the vendored make.fun
  library (`vendor/makefun-game.ts`, copied from the kit unchanged).

## License

MIT — see [LICENSE](LICENSE).
