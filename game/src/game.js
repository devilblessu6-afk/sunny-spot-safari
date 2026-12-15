// game.js — Sunny Spot Safari: spot every difference between the twin
// pictures before the clock runs out. Click either picture; correct
// finds ring green on both sides, wrong taps cost five seconds.

import { LEVELS, diffSpot } from "./scenes.js";
import {
  drawPanel, drawFoundRing, drawHintRing, drawWrongMark, drawPopups, roundRect,
} from "./render.js";
import {
  playFound, playWrong, playLevelClear, playVictory, playTimeUp, playHint,
  setMuted, isMuted,
} from "./audio.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const W = canvas.width;
const H = canvas.height;
const LEFT = { x: 24, y: 128, w: 596, h: 540 };
const RIGHT = { x: 660, y: 128, w: 596, h: 540 };

const state = {
  screen: "title", // title | playing | paused | clear | over | victory
  levelIndex: 0,
  found: new Set(),
  score: 0,
  levelStartScore: 0,
  timeLeft: 0,
  combo: 0,
  bestCombo: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintIndex: -1,
  hintUntil: 0,
  wrongMarks: [],
  popups: [],
  shakeUntil: 0,
  lastTick: performance.now(),
  shot: new URLSearchParams(location.search).get("shot"),
};

function level() {
  return LEVELS[state.levelIndex];
}

function startLevel(index, keepScore) {
  state.levelIndex = index;
  state.found = new Set();
  state.timeLeft = level().time;
  state.combo = 0;
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.hintIndex = -1;
  state.wrongMarks = [];
  state.popups = [];
  if (!keepScore) state.score = 0;
  state.levelStartScore = state.score;
  state.screen = "playing";
}

function panelPoint(panel, spot) {
  return { x: panel.x + spot.x * panel.w, y: panel.y + spot.y * panel.h };
}

function handleTap(px, py) {
  if (state.screen === "title") { startLevel(0, false); return; }
  if (state.screen === "clear") {
    if (state.levelIndex + 1 < LEVELS.length) startLevel(state.levelIndex + 1, true);
    return;
  }
  if (state.screen === "over" || state.screen === "victory") {
    startLevel(state.screen === "over" ? state.levelIndex : 0, state.screen === "over");
    if (state.screen === "over") state.score = state.levelStartScore;
    return;
  }
  if (state.screen !== "playing") return;

  const panel = px < W / 2 ? LEFT : RIGHT;
  const fx = (px - panel.x) / panel.w;
  const fy = (py - panel.y) / panel.h;
  if (fx < 0 || fx > 1 || fy < 0 || fy > 1) return;

  let best = -1;
  let bestDist = Infinity;
  level().diffs.forEach((diff, index) => {
    if (state.found.has(index)) return;
    const spot = diffSpot(level(), diff);
    const dist = Math.hypot((fx - spot.x) * panel.w, (fy - spot.y) * panel.h);
    if (dist < spot.r && dist < bestDist) { best = index; bestDist = dist; }
  });

  if (best >= 0) {
    state.found.add(best);
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const points = 100 + (state.combo - 1) * 25;
    state.score += points;
    if (state.hintIndex === best) state.hintIndex = -1;
    state.popups.push({ x: px, y: py - 30, text: `+${points}`, colour: "#16a34a", age: 0 });
    playFound(state.combo);
    if (state.found.size === level().diffs.length) finishLevel();
  } else {
    state.combo = 0;
    state.mistakes += 1;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMarks.push({ x: px, y: py, age: 0 });
    state.popups.push({ x: px, y: py - 30, text: "-5s", colour: "#dc2626", age: 0 });
    state.shakeUntil = performance.now() + 260;
    playWrong();
    if (state.timeLeft <= 0) timeUp();
  }
}

function finishLevel() {
  const bonus = Math.round(state.timeLeft) * 10;
  state.score += bonus;
  if (state.levelIndex + 1 >= LEVELS.length) {
    state.screen = "victory";
    playVictory();
  } else {
    state.screen = "clear";
    playLevelClear();
  }
}

function timeUp() {
  state.screen = "over";
  playTimeUp();
}

function useHint() {
  if (state.screen !== "playing" || state.hintsLeft <= 0) return;
  const remaining = level().diffs
    .map((_, index) => index)
    .filter((index) => !state.found.has(index));
  if (!remaining.length) return;
  state.hintsLeft -= 1;
  state.score = Math.max(state.levelStartScore, state.score - 30);
  state.hintIndex = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintUntil = performance.now() + 2600;
  playHint();
}

function togglePause() {
  if (state.screen === "playing") state.screen = "paused";
  else if (state.screen === "paused") state.screen = "playing";
}

function starsEarned() {
  if (state.mistakes === 0 && state.hintsLeft === 3) return 3;
  if (state.mistakes <= 2) return 2;
  return 1;
}

// ---- drawing -------------------------------------------------------

function bigText(text, x, y, size, colour, align = "center") {
  ctx.font = `900 ${size}px 'Trebuchet MS', sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.lineWidth = Math.max(4, size / 7);
  ctx.strokeStyle = "rgba(255,255,255,.9)";
  ctx.strokeText(text, x, y);
  ctx.fillStyle = colour;
  ctx.fillText(text, x, y);
}

function drawHud() {
  const grad = ctx.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, "#fff7d6");
  grad.addColorStop(1, "#ffe4ec");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  bigText(`LEVEL ${state.levelIndex + 1}/${LEVELS.length}`, 24, 42, 34, "#b34a00", "left");
  bigText(level().name.toUpperCase(), 24, 84, 26, "#e0651f", "left");

  const total = level().diffs.length;
  bigText(`FOUND ${state.found.size}/${total}`, W / 2, 40, 42, "#166534");
  for (let k = 0; k < total; k++) {
    const cx = W / 2 + (k - (total - 1) / 2) * 44;
    ctx.beginPath();
    ctx.arc(cx, 84, 15, 0, Math.PI * 2);
    ctx.fillStyle = k < state.found.size ? "#22c55e" : "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#16a34a";
    ctx.lineWidth = 4;
    ctx.stroke();
    if (k < state.found.size) bigText("✓", cx, 85, 20, "#ffffff");
  }

  bigText(`SCORE ${state.score}`, W - 24, 40, 38, "#7c2d12", "right");
  const secs = Math.ceil(state.timeLeft);
  const urgent = secs <= 15 && state.screen === "playing";
  bigText(`TIME ${secs}s`, W - 24, 86, 32, urgent ? "#dc2626" : "#b34a00", "right");

  // Time bar under the HUD, draining from green to red.
  const frac = Math.max(0, state.timeLeft / level().time);
  roundRect(ctx, 24, 108, W - 48, 12, 6);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  roundRect(ctx, 24, 108, (W - 48) * frac, 12, 6);
  ctx.fillStyle = frac > 0.35 ? "#22c55e" : frac > 0.15 ? "#f59e0b" : "#ef4444";
  ctx.fill();

  bigText(`HINT x${state.hintsLeft}`, 92, H - 26, 30, "#b45309");
  bigText("click a difference in either picture!", W / 2, H - 26, 26, "#92400e");
  bigText(`MISS x${state.mistakes}`, W - 70, H - 26, 30, "#dc2626");
}

function drawScene(now) {
  drawHud();
  const shake = now < state.shakeUntil
    ? Math.sin(now / 18) * 6 * ((state.shakeUntil - now) / 260)
    : 0;
  ctx.save();
  ctx.translate(shake, 0);
  drawPanel(ctx, LEFT, level(), "left");
  drawPanel(ctx, RIGHT, level(), "right");
  for (const [label, cx] of [["ORIGINAL", LEFT.x + 104], ["SPOT IT!", RIGHT.x + RIGHT.w - 104]]) {
    roundRect(ctx, cx - 92, LEFT.y + 12, 184, 42, 21);
    ctx.fillStyle = "rgba(124,45,18,.82)";
    ctx.fill();
    bigText(label, cx, LEFT.y + 34, 26, "#ffffff");
  }
  if (state.combo >= 2) {
    roundRect(ctx, W / 2 - 130, 132, 260, 48, 24);
    ctx.fillStyle = "#ea580c";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.stroke();
    bigText(`COMBO x${state.combo}`, W / 2, 157, 32, "#ffffff");
  }

  const pulse = now / 300;
  state.found.forEach((index) => {
    const spot = diffSpot(level(), level().diffs[index]);
    for (const panel of [LEFT, RIGHT]) {
      const p = panelPoint(panel, spot);
      drawFoundRing(ctx, p.x, p.y, spot.r * 0.82, pulse);
    }
  });
  if (state.hintIndex >= 0 && now < state.hintUntil) {
    const spot = diffSpot(level(), level().diffs[state.hintIndex]);
    for (const panel of [LEFT, RIGHT]) {
      const p = panelPoint(panel, spot);
      drawHintRing(ctx, p.x, p.y, spot.r, now / 1000);
    }
  }
  for (const mark of state.wrongMarks) drawWrongMark(ctx, mark.x, mark.y, mark.age);
  drawPopups(ctx, state.popups);
  ctx.restore();
}

function drawOverlay(lines, button) {
  ctx.fillStyle = "rgba(255,247,214,.55)";
  ctx.fillRect(0, 0, W, H);
  const cardW = 760;
  const cardH = 150 + lines.length * 64;
  const x = (W - cardW) / 2;
  const y = (H - cardH) / 2;
  roundRect(ctx, x, y, cardW, cardH, 30);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 7;
  ctx.stroke();
  lines.forEach((line, k) => {
    bigText(line.text, W / 2, y + 78 + k * 64, line.size || 40, line.colour || "#7c2d12");
  });
  const by = y + cardH - 58;
  roundRect(ctx, W / 2 - 190, by - 34, 380, 68, 34);
  ctx.fillStyle = "#16a34a";
  ctx.fill();
  bigText(button, W / 2, by + 2, 34, "#ffffff");
}

function draw(now) {
  drawScene(now);
  if (state.screen === "title") {
    drawOverlay([
      { text: "SUNNY SPOT SAFARI", size: 52, colour: "#e0651f" },
      { text: "Two twin pictures. Spot every difference!", size: 34 },
      { text: "6 sunny scenes · combos · hints · beat the clock", size: 30, colour: "#b45309" },
    ], "START PLAYING");
  } else if (state.screen === "paused") {
    drawOverlay([{ text: "PAUSED", size: 56, colour: "#e0651f" }], "KEEP SPOTTING");
  } else if (state.screen === "clear") {
    const stars = "★★★".slice(0, starsEarned()) + "☆☆☆".slice(0, 3 - starsEarned());
    drawOverlay([
      { text: `${level().name} CLEAR!`, size: 52, colour: "#166534" },
      { text: stars, size: 64, colour: "#f59e0b" },
      { text: `Score ${state.score} · time bonus added`, size: 34 },
    ], "NEXT PICTURE");
  } else if (state.screen === "over") {
    drawOverlay([
      { text: "TIME UP!", size: 56, colour: "#dc2626" },
      { text: `You found ${state.found.size} of ${level().diffs.length} differences`, size: 36 },
    ], "TRY AGAIN");
  } else if (state.screen === "victory") {
    drawOverlay([
      { text: "SAFARI COMPLETE!", size: 52, colour: "#166534" },
      { text: `Final score ${state.score}`, size: 44, colour: "#e0651f" },
      { text: `Best combo x${state.bestCombo} — eagle eyes!`, size: 32 },
    ], "PLAY AGAIN");
  }
}

function frame(now) {
  const dt = Math.min(0.05, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (state.screen === "playing" && !state.shot) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      timeUp();
    }
  }
  state.wrongMarks = state.wrongMarks.filter((m) => (m.age += dt) < 0.7);
  state.popups = state.popups.filter((p) => (p.age += dt) < 1.1);
  draw(now);
  requestAnimationFrame(frame);
}

// ---- input ---------------------------------------------------------

canvas.addEventListener("pointerdown", (event) => {
  const rect = canvas.getBoundingClientRect();
  const px = ((event.clientX - rect.left) / rect.width) * W;
  const py = ((event.clientY - rect.top) / rect.height) * H;
  if (state.screen === "paused") { togglePause(); return; }
  handleTap(px, py);
});

document.getElementById("hintBtn").addEventListener("click", useHint);
document.getElementById("pauseBtn").addEventListener("click", togglePause);
document.getElementById("restartBtn").addEventListener("click", () => {
  state.score = state.levelStartScore;
  startLevel(state.levelIndex, true);
});
document.getElementById("soundBtn").addEventListener("click", (event) => {
  setMuted(!isMuted());
  event.currentTarget.textContent = isMuted() ? "🔇 MUTED (M)" : "🔊 SOUND (M)";
});

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (key === "h") useHint();
  else if (key === "p" || key === " ") { event.preventDefault(); togglePause(); }
  else if (key === "r") {
    state.score = state.levelStartScore;
    startLevel(state.levelIndex, true);
  } else if (key === "m") document.getElementById("soundBtn").click();
  else if (key === "enter") handleTap(W / 2, H / 2);
});

// ---- screenshot presets: real gameplay states, frozen for the camera
function setupShot(name) {
  if (name === "cover") {
    startLevel(0, false);
    [0, 2, 5].forEach((index) => state.found.add(index));
    state.score = 375;
    state.combo = 3;
    state.timeLeft = 64;
    state.hintIndex = 1;
    state.hintUntil = performance.now() + 60000;
  } else if (name === "beach") {
    startLevel(1, false);
    [0, 1, 3, 5].forEach((index) => state.found.add(index));
    state.score = 920;
    state.combo = 4;
    state.timeLeft = 41;
    state.hintsLeft = 2;
  } else if (name === "clear") {
    startLevel(2, false);
    level().diffs.forEach((_, index) => state.found.add(index));
    state.score = 1840;
    state.timeLeft = 38;
    state.screen = "clear";
  }
}

if (state.shot) setupShot(state.shot);
requestAnimationFrame(frame);
