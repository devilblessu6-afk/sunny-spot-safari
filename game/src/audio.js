// audio.js — tiny synthesised WebAudio chirps. No audio files at all.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = "sine", volume = 0.16) {
  const audio = ensureContext();
  if (!audio || muted) return;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const t0 = audio.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(volume, t0);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.02);
}

// A happy two-note ding that climbs with the player's combo.
export function playFound(combo) {
  const base = 660 + Math.min(combo, 8) * 55;
  tone(base, 0, 0.16, "triangle", 0.2);
  tone(base * 1.5, 0.09, 0.22, "triangle", 0.2);
}

// A soft low buzz for a wrong tap.
export function playWrong() {
  tone(160, 0, 0.22, "square", 0.07);
  tone(120, 0.05, 0.24, "square", 0.07);
}

// A sparkly arpeggio when a picture is cleared.
export function playLevelClear() {
  [523, 659, 784, 1047].forEach((freq, k) => tone(freq, k * 0.11, 0.3, "triangle", 0.2));
}

// A longer fanfare for finishing the whole safari.
export function playVictory() {
  [523, 659, 784, 1047, 784, 1047, 1319].forEach((freq, k) =>
    tone(freq, k * 0.14, 0.36, "triangle", 0.22));
}

// A descending sigh when the clock runs out.
export function playTimeUp() {
  [392, 330, 262].forEach((freq, k) => tone(freq, k * 0.16, 0.3, "sine", 0.18));
}

// A gentle chime when a hint is spent.
export function playHint() {
  tone(880, 0, 0.14, "sine", 0.14);
  tone(1175, 0.1, 0.2, "sine", 0.14);
}
