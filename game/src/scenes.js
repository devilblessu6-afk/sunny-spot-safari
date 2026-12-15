// scenes.js — the six sunny pictures and what changes between the twins.
// An item is [kind, x, y, size, colour, secondColour] with x/y as a
// fraction of one picture panel. A difference points at an item index:
//   colour  the item changes colour in the right picture
//   hide    the item vanishes from the right picture
//   show    a brand-new item appears only in the right picture
//   grow / shrink   the item changes size
//   flip    the item faces the other way

export const LEVELS = [
  {
    name: "Sunny Park",
    theme: "park",
    time: 90,
    items: [
      ["sun", 0.13, 0.16, 52, "#ffd23f", "#ff9f1c"],
      ["cloud", 0.42, 0.13, 46, "#ffffff", "#dbeafe"],
      ["cloud", 0.78, 0.18, 38, "#ffffff", "#dbeafe"],
      ["kite", 0.62, 0.30, 40, "#ef476f", "#ffd166"],
      ["bird", 0.30, 0.30, 34, "#118ab2", "#ffffff"],
      ["tree", 0.14, 0.52, 66, "#2a9d4a", "#8a5a2b"],
      ["house", 0.50, 0.52, 72, "#ff8fa3", "#c9184a"],
      ["tree", 0.86, 0.50, 58, "#43aa5b", "#8a5a2b"],
      ["flower", 0.24, 0.82, 36, "#ff5d8f", "#ffd23f"],
      ["flower", 0.44, 0.88, 32, "#9b5de5", "#ffffff"],
      ["cat", 0.66, 0.84, 44, "#f4a261", "#ffffff"],
      ["flower", 0.86, 0.84, 36, "#00b4d8", "#ffd23f"],
      ["balloon", 0.34, 0.58, 34, "#e63946", "#ffffff"],
    ],
    diffs: [
      { i: 3, kind: "colour", to: "#06d6a0" },
      { i: 4, kind: "hide" },
      { i: 6, kind: "colour", to: "#4cc9f0" },
      { i: 10, kind: "flip" },
      { i: 0, kind: "shrink" },
      { kind: "show", item: ["butterfly", 0.74, 0.66, 34, "#f72585", "#ffd166"] },
    ],
  },
  {
    name: "Beach Day",
    theme: "beach",
    time: 95,
    items: [
      ["sun", 0.86, 0.15, 50, "#ffd23f", "#ff9f1c"],
      ["cloud", 0.20, 0.14, 44, "#ffffff", "#dbeafe"],
      ["boat", 0.34, 0.38, 62, "#e63946", "#ffffff"],
      ["boat", 0.72, 0.44, 48, "#4361ee", "#ffd166"],
      ["bird", 0.55, 0.18, 32, "#ffffff", "#118ab2"],
      ["umbrella", 0.18, 0.68, 64, "#ff5d8f", "#ffffff"],
      ["icecream", 0.42, 0.76, 42, "#ff8fa3", "#e0a458"],
      ["crab", 0.64, 0.84, 46, "#ef476f", "#ffffff"],
      ["fish", 0.84, 0.66, 40, "#ff9f1c", "#ffffff"],
      ["star", 0.30, 0.90, 32, "#ffd166", "#f4845f"],
      ["balloon", 0.90, 0.88, 34, "#06d6a0", "#ffffff"],
      ["flower", 0.08, 0.90, 30, "#9b5de5", "#ffd23f"],
    ],
    diffs: [
      { i: 2, kind: "colour", to: "#06d6a0" },
      { i: 5, kind: "colour", to: "#4361ee" },
      { i: 7, kind: "grow" },
      { i: 8, kind: "flip" },
      { i: 4, kind: "hide" },
      { i: 9, kind: "colour", to: "#4cc9f0" },
      { kind: "show", item: ["fish", 0.52, 0.58, 36, "#f72585", "#ffffff"] },
    ],
  },
  {
    name: "Sweet Carnival",
    theme: "carnival",
    time: 100,
    items: [
      ["sun", 0.12, 0.15, 48, "#ffd23f", "#ff9f1c"],
      ["balloon", 0.34, 0.22, 40, "#ef476f", "#ffffff"],
      ["balloon", 0.52, 0.16, 36, "#4361ee", "#ffffff"],
      ["balloon", 0.70, 0.24, 42, "#06d6a0", "#ffffff"],
      ["kite", 0.90, 0.20, 38, "#ffd166", "#ef476f"],
      ["cupcake", 0.20, 0.58, 56, "#ff8fa3", "#ffffff"],
      ["icecream", 0.46, 0.62, 52, "#90e0a8", "#e0a458"],
      ["gift", 0.72, 0.60, 54, "#9b5de5", "#ffd166"],
      ["heart", 0.90, 0.56, 40, "#e63946", "#ffffff"],
      ["star", 0.14, 0.86, 36, "#ffd166", "#f4845f"],
      ["cat", 0.40, 0.86, 46, "#6c757d", "#ffffff"],
      ["flower", 0.64, 0.88, 38, "#ff5d8f", "#ffd23f"],
      ["mushroom", 0.86, 0.86, 44, "#e63946", "#ffffff"],
    ],
    diffs: [
      { i: 1, kind: "colour", to: "#ffd166" },
      { i: 5, kind: "colour", to: "#4cc9f0" },
      { i: 7, kind: "colour", to: "#06d6a0" },
      { i: 10, kind: "flip" },
      { i: 3, kind: "hide" },
      { i: 12, kind: "shrink" },
      { kind: "show", item: ["butterfly", 0.58, 0.40, 34, "#4361ee", "#ffd166"] },
    ],
  },
  {
    name: "Space Picnic",
    theme: "space",
    time: 105,
    items: [
      ["planet", 0.16, 0.20, 56, "#ff8fa3", "#ffd166"],
      ["star", 0.40, 0.14, 32, "#ffd166", "#f4845f"],
      ["star", 0.62, 0.24, 26, "#ffffff", "#ffd166"],
      ["rocket", 0.84, 0.34, 62, "#e63946", "#ffffff"],
      ["planet", 0.52, 0.46, 44, "#4cc9f0", "#9b5de5"],
      ["moon", 0.14, 0.50, 44, "#ffe8a3", "#f4c95d"],
      ["cat", 0.34, 0.78, 48, "#f4a261", "#ffffff"],
      ["cupcake", 0.58, 0.82, 50, "#ff8fa3", "#ffffff"],
      ["gift", 0.82, 0.80, 50, "#06d6a0", "#ffd166"],
      ["heart", 0.24, 0.90, 34, "#ef476f", "#ffffff"],
      ["star", 0.72, 0.62, 30, "#ffd166", "#f4845f"],
      ["balloon", 0.92, 0.64, 34, "#9b5de5", "#ffffff"],
    ],
    diffs: [
      { i: 0, kind: "colour", to: "#06d6a0" },
      { i: 3, kind: "flip" },
      { i: 4, kind: "grow" },
      { i: 5, kind: "colour", to: "#cdb4db" },
      { i: 8, kind: "colour", to: "#ef476f" },
      { i: 1, kind: "hide" },
      { kind: "show", item: ["star", 0.46, 0.66, 30, "#4cc9f0", "#ffffff"] },
    ],
  },
  {
    name: "Snowy Village",
    theme: "snow",
    time: 110,
    items: [
      ["moon", 0.88, 0.16, 46, "#ffe8a3", "#f4c95d"],
      ["cloud", 0.24, 0.15, 46, "#ffffff", "#dbeafe"],
      ["house", 0.22, 0.52, 70, "#ff8fa3", "#c9184a"],
      ["house", 0.78, 0.50, 64, "#4cc9f0", "#4361ee"],
      ["tree", 0.50, 0.48, 62, "#1b7a43", "#8a5a2b"],
      ["snowman", 0.50, 0.80, 58, "#ffffff", "#e63946"],
      ["gift", 0.16, 0.86, 46, "#e63946", "#ffd166"],
      ["gift", 0.84, 0.86, 46, "#06d6a0", "#ffd166"],
      ["cat", 0.32, 0.84, 42, "#495057", "#ffffff"],
      ["star", 0.66, 0.22, 34, "#ffd166", "#f4845f"],
      ["bird", 0.42, 0.28, 32, "#e63946", "#ffffff"],
      ["mushroom", 0.68, 0.84, 40, "#4361ee", "#ffffff"],
    ],
    diffs: [
      { i: 2, kind: "colour", to: "#ffd166" },
      { i: 5, kind: "colour", to: "#4cc9f0" },
      { i: 6, kind: "hide" },
      { i: 9, kind: "grow" },
      { i: 8, kind: "flip" },
      { i: 3, kind: "colour", to: "#06d6a0" },
      { kind: "show", item: ["snowman", 0.90, 0.68, 40, "#ffffff", "#4361ee"] },
    ],
  },
  {
    name: "Rainbow Farm",
    theme: "farm",
    time: 120,
    items: [
      ["sun", 0.14, 0.16, 52, "#ffd23f", "#ff9f1c"],
      ["cloud", 0.46, 0.13, 44, "#ffffff", "#dbeafe"],
      ["rainbow", 0.78, 0.30, 72, "#ef476f", "#ffd166"],
      ["house", 0.24, 0.52, 72, "#e63946", "#ffffff"],
      ["tree", 0.56, 0.50, 64, "#2a9d4a", "#8a5a2b"],
      ["car", 0.84, 0.66, 60, "#4361ee", "#ffffff"],
      ["flower", 0.12, 0.86, 38, "#ff5d8f", "#ffd23f"],
      ["flower", 0.34, 0.90, 34, "#ffd166", "#ef476f"],
      ["mushroom", 0.52, 0.84, 46, "#e63946", "#ffffff"],
      ["cat", 0.70, 0.88, 46, "#f4a261", "#ffffff"],
      ["butterfly", 0.40, 0.34, 36, "#9b5de5", "#ffd166"],
      ["bird", 0.64, 0.20, 34, "#118ab2", "#ffffff"],
      ["gift", 0.92, 0.90, 42, "#06d6a0", "#ffd166"],
    ],
    diffs: [
      { i: 3, kind: "colour", to: "#4361ee" },
      { i: 5, kind: "colour", to: "#ef476f" },
      { i: 10, kind: "colour", to: "#06d6a0" },
      { i: 9, kind: "flip" },
      { i: 7, kind: "hide" },
      { i: 0, kind: "grow" },
      { i: 8, kind: "shrink" },
      { kind: "show", item: ["flower", 0.60, 0.66, 34, "#4cc9f0", "#ffffff"] },
    ],
  },
];

// Where a difference sits, as a fraction of the panel, and how big a
// click target it deserves.
export function diffSpot(level, diff) {
  const item = diff.kind === "show" ? diff.item : level.items[diff.i];
  return { x: item[1], y: item[2], r: Math.max(46, item[3] + 16) };
}

// The right-hand twin of one item, after its difference is applied.
// Returns null when the item is hidden there.
export function twinItem(level, index) {
  const item = level.items[index];
  const diff = level.diffs.find((d) => d.i === index);
  if (!diff) return item;
  const copy = [...item];
  if (diff.kind === "hide") return null;
  if (diff.kind === "colour") copy[4] = diff.to;
  if (diff.kind === "grow") copy[3] = Math.round(item[3] * 1.45);
  if (diff.kind === "shrink") copy[3] = Math.round(item[3] * 0.58);
  if (diff.kind === "flip") copy.push("flip");
  return copy;
}
