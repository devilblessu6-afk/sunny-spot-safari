# Sunny Spot Safari

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/devilblessu6-afk/sunny-spot-safari/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/devilblessu6-afk/sunny-spot-safari/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Sunny Spot Safari** is a bright spot-the-difference game: two twin
pictures side by side, big smiling subjects, and a clock that will
not wait. Every scene is drawn in code — no assets, no network, no
build step.

- **Six sunny scenes** — Sunny Park, Beach Day, Sweet Carnival, Space
  Picnic, Snowy Village and Rainbow Farm, with 6–8 differences each:
  colour swaps, vanished friends, surprise visitors, size changes and
  mirror flips.
- **Click either picture** — a find rings green on both twins at once
  with a tick badge and a floating score popup.
- **Combo scoring** — chained finds pay more; a wrong tap flashes a
  red cross, shakes the pictures and costs 5 seconds.
- **Hints that help** — three per scene, a throbbing golden ring shows
  where to look for a small score fee.
- **Beat the clock** — a draining time bar, time bonuses, star ratings
  for clean play, pause (P), restart (R), hint (H), mute (M), and
  synthesised WebAudio chirps for every find.

## Run it

```sh
# Play: open game/index.html in a desktop browser, or serve it:
python3 -m http.server 8080 --directory game
# Hand-in dossier (what make.fun's grader runs):
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
