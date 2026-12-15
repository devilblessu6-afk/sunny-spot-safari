// render.js — every picture is drawn in code: bold shapes, saturated
// colours, big subjects. No images, no network, no fonts to load.

import { twinItem } from "./scenes.js";

const THEMES = {
  park:     { sky: ["#7dd3fc", "#e0f2fe"], ground: "#4ade80", hill: "#86efac", deco: "#ffffff" },
  beach:    { sky: ["#38bdf8", "#fef9c3"], ground: "#fde68a", hill: "#22d3ee", deco: "#ffffff" },
  carnival: { sky: ["#fda4af", "#fef3c7"], ground: "#fbbf24", hill: "#f472b6", deco: "#ffffff" },
  space:    { sky: ["#312e81", "#7c3aed"], ground: "#4c1d95", hill: "#6d28d9", deco: "#fde68a" },
  snow:     { sky: ["#93c5fd", "#eff6ff"], ground: "#ffffff", hill: "#dbeafe", deco: "#ffffff" },
  farm:     { sky: ["#7dd3fc", "#fef9c3"], ground: "#65a30d", hill: "#a3e635", deco: "#ffffff" },
};

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function starPath(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let k = 0; k < 10; k++) {
    const rad = k % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function face(ctx, x, y, s, ink = "#3a2405") {
  circle(ctx, x - s * 0.32, y - s * 0.1, Math.max(2.5, s * 0.09), ink);
  circle(ctx, x + s * 0.32, y - s * 0.1, Math.max(2.5, s * 0.09), ink);
  ctx.beginPath();
  ctx.arc(x, y + s * 0.08, s * 0.38, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(2.5, s * 0.09);
  ctx.lineCap = "round";
  ctx.stroke();
  circle(ctx, x - s * 0.55, y + s * 0.18, s * 0.16, "rgba(255,120,150,.65)");
  circle(ctx, x + s * 0.55, y + s * 0.18, s * 0.16, "rgba(255,120,150,.65)");
}

// One cheerful object, centred on (x, y), roughly `s` pixels half-wide.
export function drawItem(ctx, item, x, y) {
  const [kind, , , s, c, c2] = item;
  ctx.save();
  ctx.translate(x, y);
  if (item[6] === "flip") ctx.scale(-1, 1);
  ctx.lineJoin = "round";
  switch (kind) {
    case "sun": {
      ctx.strokeStyle = c2; ctx.lineWidth = s * 0.22; ctx.lineCap = "round";
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * s * 0.85, Math.sin(a) * s * 0.85);
        ctx.lineTo(Math.cos(a) * s * 1.25, Math.sin(a) * s * 1.25);
        ctx.stroke();
      }
      circle(ctx, 0, 0, s * 0.78, c);
      face(ctx, 0, 0, s * 0.62);
      break;
    }
    case "cloud": {
      ellipse(ctx, 0, s * 0.18, s * 1.05, s * 0.5, c);
      circle(ctx, -s * 0.45, -s * 0.1, s * 0.48, c);
      circle(ctx, s * 0.15, -s * 0.32, s * 0.58, c);
      circle(ctx, s * 0.62, -s * 0.05, s * 0.42, c);
      face(ctx, s * 0.05, s * 0.05, s * 0.5);
      break;
    }
    case "tree": {
      ctx.fillStyle = c2;
      ctx.fillRect(-s * 0.14, s * 0.1, s * 0.28, s * 0.95);
      circle(ctx, 0, -s * 0.45, s * 0.72, c);
      circle(ctx, -s * 0.55, s * 0.05, s * 0.5, c);
      circle(ctx, s * 0.55, s * 0.05, s * 0.5, c);
      circle(ctx, -s * 0.3, -s * 0.5, s * 0.13, "#e63946");
      circle(ctx, s * 0.35, -s * 0.2, s * 0.13, "#e63946");
      circle(ctx, 0, s * 0.15, s * 0.13, "#ffd166");
      break;
    }
    case "house": {
      ctx.fillStyle = c;
      ctx.fillRect(-s * 0.75, -s * 0.1, s * 1.5, s * 1.05);
      tri(ctx, -s * 0.95, -s * 0.1, s * 0.95, -s * 0.1, 0, -s * 0.95, c2);
      ctx.fillStyle = "#7c4a21";
      ctx.fillRect(-s * 0.2, s * 0.32, s * 0.4, s * 0.63);
      circle(ctx, s * 0.1, s * 0.65, s * 0.06, "#ffd166");
      ctx.fillStyle = "#fef9c3";
      ctx.fillRect(-s * 0.62, s * 0.12, s * 0.34, s * 0.34);
      ctx.fillRect(s * 0.3, s * 0.12, s * 0.34, s * 0.34);
      circle(ctx, 0, -s * 0.42, s * 0.17, "#ffffff");
      break;
    }
    case "flower": {
      ctx.strokeStyle = "#2a9d4a"; ctx.lineWidth = s * 0.14; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, s * 0.2); ctx.lineTo(0, s * 1.05); ctx.stroke();
      ellipse(ctx, -s * 0.32, s * 0.7, s * 0.34, s * 0.16, "#43aa5b");
      for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3;
        circle(ctx, Math.cos(a) * s * 0.52, -s * 0.25 + Math.sin(a) * s * 0.52, s * 0.4, c);
      }
      circle(ctx, 0, -s * 0.25, s * 0.42, c2);
      face(ctx, 0, -s * 0.25, s * 0.42);
      break;
    }
    case "balloon": {
      ctx.strokeStyle = "#6b7280"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(0, s * 0.75);
      ctx.quadraticCurveTo(s * 0.3, s * 1.1, 0, s * 1.45); ctx.stroke();
      ellipse(ctx, 0, -s * 0.1, s * 0.72, s * 0.88, c);
      ellipse(ctx, -s * 0.26, -s * 0.42, s * 0.2, s * 0.34, "rgba(255,255,255,.55)");
      tri(ctx, -s * 0.14, s * 0.72, s * 0.14, s * 0.72, 0, s * 0.95, c);
      face(ctx, 0, -s * 0.05, s * 0.5);
      break;
    }
    case "kite": {
      ctx.strokeStyle = "#6b7280"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(0, s * 0.9);
      ctx.quadraticCurveTo(-s * 0.5, s * 1.4, -s * 0.2, s * 1.9); ctx.stroke();
      tri(ctx, 0, -s, -s * 0.75, 0, 0, s * 0.9, c);
      tri(ctx, 0, -s, s * 0.75, 0, 0, s * 0.9, c2);
      circle(ctx, 0, -s * 0.1, s * 0.16, "#ffffff");
      break;
    }
    case "bird": {
      ellipse(ctx, 0, s * 0.15, s * 0.85, s * 0.62, c);
      circle(ctx, s * 0.55, -s * 0.35, s * 0.45, c);
      tri(ctx, s * 0.92, -s * 0.38, s * 1.35, -s * 0.2, s * 0.92, -s * 0.05, "#ff9f1c");
      ellipse(ctx, -s * 0.15, s * 0.1, s * 0.5, s * 0.3, c2);
      tri(ctx, -s * 0.8, s * 0.05, -s * 1.3, -s * 0.35, -s * 1.15, s * 0.4, c);
      circle(ctx, s * 0.68, -s * 0.45, s * 0.09, "#3a2405");
      break;
    }
    case "boat": {
      tri(ctx, 0, -s * 1.05, 0, s * 0.25, s * 0.8, s * 0.25, c2);
      tri(ctx, -s * 0.08, -s * 0.8, -s * 0.08, s * 0.25, -s * 0.62, s * 0.25, "#ffffff");
      ctx.strokeStyle = "#7c4a21"; ctx.lineWidth = s * 0.1;
      ctx.beginPath(); ctx.moveTo(0, -s * 1.1); ctx.lineTo(0, s * 0.45); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-s * 1.0, s * 0.4); ctx.lineTo(s * 1.0, s * 0.4);
      ctx.lineTo(s * 0.68, s * 0.95); ctx.lineTo(-s * 0.68, s * 0.95);
      ctx.closePath(); ctx.fillStyle = c; ctx.fill();
      circle(ctx, -s * 0.4, s * 0.66, s * 0.12, "#ffffff");
      circle(ctx, s * 0.35, s * 0.66, s * 0.12, "#ffffff");
      break;
    }
    case "umbrella": {
      ctx.strokeStyle = "#7c4a21"; ctx.lineWidth = s * 0.1; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, -s * 0.2); ctx.lineTo(0, s * 1.0); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, s * 0.1, s * 1.05, Math.PI, 0); ctx.closePath();
      ctx.fillStyle = c; ctx.fill();
      ctx.beginPath(); ctx.arc(0, s * 0.1, s * 0.55, Math.PI, 0); ctx.closePath();
      ctx.fillStyle = c2; ctx.fill();
      circle(ctx, 0, -s * 1.0, s * 0.12, c2);
      break;
    }
    case "icecream": {
      tri(ctx, -s * 0.55, s * 0.05, s * 0.55, s * 0.05, 0, s * 1.15, c2);
      circle(ctx, -s * 0.38, -s * 0.15, s * 0.42, c);
      circle(ctx, s * 0.38, -s * 0.15, s * 0.42, c);
      circle(ctx, 0, -s * 0.55, s * 0.52, c);
      circle(ctx, 0, -s * 1.08, s * 0.2, "#e63946");
      face(ctx, 0, -s * 0.45, s * 0.45);
      break;
    }
    case "cupcake": {
      ctx.beginPath();
      ctx.moveTo(-s * 0.7, s * 0.1); ctx.lineTo(s * 0.7, s * 0.1);
      ctx.lineTo(s * 0.5, s * 0.95); ctx.lineTo(-s * 0.5, s * 0.95);
      ctx.closePath(); ctx.fillStyle = "#f4a261"; ctx.fill();
      circle(ctx, -s * 0.45, -s * 0.1, s * 0.45, c);
      circle(ctx, s * 0.45, -s * 0.1, s * 0.45, c);
      circle(ctx, 0, -s * 0.45, s * 0.58, c2 === "#ffffff" ? c : c2);
      circle(ctx, 0, -s * 1.0, s * 0.22, "#e63946");
      face(ctx, 0, -s * 0.3, s * 0.45);
      break;
    }
    case "crab": {
      ellipse(ctx, 0, s * 0.25, s * 0.85, s * 0.6, c);
      circle(ctx, -s * 1.0, -s * 0.35, s * 0.42, c);
      circle(ctx, s * 1.0, -s * 0.35, s * 0.42, c);
      ctx.strokeStyle = c; ctx.lineWidth = s * 0.14; ctx.lineCap = "round";
      for (const dir of [-1, 1]) {
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          ctx.moveTo(dir * s * 0.7, s * (0.45 + k * 0.18));
          ctx.lineTo(dir * s * 1.15, s * (0.75 + k * 0.18));
          ctx.stroke();
        }
      }
      circle(ctx, -s * 0.3, -s * 0.45, s * 0.2, "#ffffff");
      circle(ctx, s * 0.3, -s * 0.45, s * 0.2, "#ffffff");
      face(ctx, 0, s * 0.3, s * 0.55);
      break;
    }
    case "fish": {
      ellipse(ctx, 0, 0, s * 0.95, s * 0.58, c);
      tri(ctx, -s * 0.8, 0, -s * 1.4, -s * 0.55, -s * 1.4, s * 0.55, c2);
      tri(ctx, -s * 0.1, -s * 0.5, s * 0.35, -s * 0.95, s * 0.45, -s * 0.4, c2);
      circle(ctx, s * 0.5, -s * 0.15, s * 0.13, "#3a2405");
      ctx.beginPath();
      ctx.arc(s * 0.62, s * 0.12, s * 0.2, 0.1 * Math.PI, 0.7 * Math.PI);
      ctx.strokeStyle = "#3a2405"; ctx.lineWidth = 3; ctx.stroke();
      circle(ctx, -s * 0.25, s * 0.05, s * 0.14, "rgba(255,255,255,.6)");
      break;
    }
    case "star": {
      starPath(ctx, 0, 0, s, c);
      face(ctx, 0, s * 0.05, s * 0.5);
      break;
    }
    case "heart": {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.95);
      ctx.bezierCurveTo(-s * 1.25, s * 0.1, -s * 0.75, -s * 0.95, 0, -s * 0.35);
      ctx.bezierCurveTo(s * 0.75, -s * 0.95, s * 1.25, s * 0.1, 0, s * 0.95);
      ctx.fillStyle = c; ctx.fill();
      face(ctx, 0, -s * 0.05, s * 0.5, "#ffffff");
      break;
    }
    case "gift": {
      ctx.fillStyle = c;
      ctx.fillRect(-s * 0.72, -s * 0.25, s * 1.44, s * 1.1);
      ctx.fillStyle = c2;
      ctx.fillRect(-s * 0.82, -s * 0.55, s * 1.64, s * 0.36);
      ctx.fillRect(-s * 0.14, -s * 0.55, s * 0.28, s * 1.4);
      ellipse(ctx, -s * 0.34, -s * 0.78, s * 0.34, s * 0.2, c2);
      ellipse(ctx, s * 0.34, -s * 0.78, s * 0.34, s * 0.2, c2);
      break;
    }
    case "mushroom": {
      ctx.fillStyle = "#fff3e0";
      ctx.fillRect(-s * 0.34, -s * 0.05, s * 0.68, s * 0.95);
      ctx.beginPath(); ctx.arc(0, s * 0.05, s * 0.95, Math.PI, 0); ctx.closePath();
      ctx.fillStyle = c; ctx.fill();
      circle(ctx, -s * 0.45, -s * 0.45, s * 0.17, c2);
      circle(ctx, s * 0.3, -s * 0.62, s * 0.14, c2);
      circle(ctx, s * 0.55, -s * 0.18, s * 0.12, c2);
      face(ctx, 0, s * 0.45, s * 0.42);
      break;
    }
    case "cat": {
      ellipse(ctx, 0, s * 0.55, s * 0.72, s * 0.5, c);
      circle(ctx, 0, -s * 0.25, s * 0.62, c);
      tri(ctx, -s * 0.55, -s * 0.62, -s * 0.5, -s * 1.15, -s * 0.05, -s * 0.78, c);
      tri(ctx, s * 0.55, -s * 0.62, s * 0.5, -s * 1.15, s * 0.05, -s * 0.78, c);
      ellipse(ctx, 0, s * 0.62, s * 0.4, s * 0.34, c2);
      ctx.strokeStyle = c; ctx.lineWidth = s * 0.18; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(s * 0.65, s * 0.75);
      ctx.quadraticCurveTo(s * 1.25, s * 0.6, s * 1.1, -s * 0.1);
      ctx.stroke();
      face(ctx, 0, -s * 0.2, s * 0.55);
      break;
    }
    case "butterfly": {
      ellipse(ctx, -s * 0.55, -s * 0.35, s * 0.55, s * 0.42, c);
      ellipse(ctx, s * 0.55, -s * 0.35, s * 0.55, s * 0.42, c);
      ellipse(ctx, -s * 0.48, s * 0.35, s * 0.45, s * 0.34, c2);
      ellipse(ctx, s * 0.48, s * 0.35, s * 0.45, s * 0.34, c2);
      ellipse(ctx, 0, 0, s * 0.18, s * 0.62, "#3a2405");
      circle(ctx, 0, -s * 0.68, s * 0.24, "#3a2405");
      ctx.strokeStyle = "#3a2405"; ctx.lineWidth = 3; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, -s * 0.85);
      ctx.quadraticCurveTo(-s * 0.4, -s * 1.2, -s * 0.6, -s * 1.05); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -s * 0.85);
      ctx.quadraticCurveTo(s * 0.4, -s * 1.2, s * 0.6, -s * 1.05); ctx.stroke();
      break;
    }
    case "rocket": {
      ctx.save(); ctx.rotate(0.5);
      ellipse(ctx, 0, -s * 0.15, s * 0.5, s * 1.0, c2);
      tri(ctx, -s * 0.5, -s * 0.55, s * 0.5, -s * 0.55, 0, -s * 1.35, c);
      tri(ctx, -s * 0.45, s * 0.35, -s * 0.95, s * 0.95, -s * 0.3, s * 0.8, c);
      tri(ctx, s * 0.45, s * 0.35, s * 0.95, s * 0.95, s * 0.3, s * 0.8, c);
      circle(ctx, 0, -s * 0.3, s * 0.27, "#4cc9f0");
      circle(ctx, 0, -s * 0.3, s * 0.27, "rgba(255,255,255,0)");
      tri(ctx, -s * 0.28, s * 0.82, s * 0.28, s * 0.82, 0, s * 1.45, "#ff9f1c");
      ctx.restore();
      break;
    }
    case "planet": {
      circle(ctx, 0, 0, s * 0.72, c);
      circle(ctx, -s * 0.3, -s * 0.25, s * 0.16, "rgba(255,255,255,.55)");
      circle(ctx, s * 0.28, s * 0.3, s * 0.13, "rgba(255,255,255,.55)");
      ctx.save(); ctx.rotate(-0.32);
      ctx.beginPath(); ctx.ellipse(0, 0, s * 1.25, s * 0.34, 0, 0, Math.PI * 2);
      ctx.strokeStyle = c2; ctx.lineWidth = s * 0.22; ctx.stroke();
      ctx.restore();
      face(ctx, 0, 0, s * 0.5);
      break;
    }
    case "moon": {
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.85, 0, Math.PI * 2);
      ctx.arc(s * 0.45, -s * 0.3, s * 0.7, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill("evenodd");
      circle(ctx, -s * 0.35, s * 0.25, s * 0.1, c2);
      starPath(ctx, s * 0.75, s * 0.55, s * 0.3, "#ffd166");
      break;
    }
    case "snowman": {
      circle(ctx, 0, s * 0.55, s * 0.68, c);
      circle(ctx, 0, -s * 0.42, s * 0.5, c);
      ctx.strokeStyle = c; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, s * 0.55, s * 0.68, 0, Math.PI * 2);
      ctx.strokeStyle = "#bfdbfe"; ctx.stroke();
      ctx.fillStyle = c2;
      ctx.fillRect(-s * 0.52, -s * 0.02, s * 1.04, s * 0.24);
      ctx.fillRect(s * 0.22, s * 0.18, s * 0.26, s * 0.55);
      tri(ctx, 0, -s * 0.42, s * 0.55, -s * 0.3, 0, -s * 0.2, "#ff9f1c");
      circle(ctx, -s * 0.2, -s * 0.58, s * 0.07, "#3a2405");
      circle(ctx, 0, s * 0.45, s * 0.08, "#3a2405");
      circle(ctx, 0, s * 0.72, s * 0.08, "#3a2405");
      break;
    }
    case "car": {
      roundRect(ctx, -s * 1.05, -s * 0.1, s * 2.1, s * 0.62, s * 0.22);
      ctx.fillStyle = c; ctx.fill();
      roundRect(ctx, -s * 0.62, -s * 0.62, s * 1.15, s * 0.58, s * 0.2);
      ctx.fillStyle = c; ctx.fill();
      ctx.fillStyle = "#bae6fd";
      ctx.fillRect(-s * 0.5, -s * 0.52, s * 0.42, s * 0.4);
      ctx.fillRect(s * 0.05, -s * 0.52, s * 0.4, s * 0.4);
      circle(ctx, -s * 0.62, s * 0.55, s * 0.3, "#1f2937");
      circle(ctx, s * 0.62, s * 0.55, s * 0.3, "#1f2937");
      circle(ctx, -s * 0.62, s * 0.55, s * 0.13, "#e5e7eb");
      circle(ctx, s * 0.62, s * 0.55, s * 0.13, "#e5e7eb");
      circle(ctx, s * 0.95, s * 0.12, s * 0.11, "#fef08a");
      break;
    }
    case "rainbow": {
      const bands = ["#ef476f", "#ff9f1c", "#ffd166", "#06d6a0", "#4361ee"];
      bands.forEach((band, k) => {
        ctx.beginPath();
        ctx.arc(0, s * 0.75, s * (1.05 - k * 0.17), Math.PI, 0);
        ctx.strokeStyle = band; ctx.lineWidth = s * 0.17; ctx.stroke();
      });
      ellipse(ctx, -s * 1.0, s * 0.8, s * 0.42, s * 0.28, "#ffffff");
      ellipse(ctx, s * 1.0, s * 0.8, s * 0.42, s * 0.28, "#ffffff");
      break;
    }
    default:
      circle(ctx, 0, 0, s * 0.7, c);
      face(ctx, 0, 0, s * 0.55);
  }
  ctx.restore();
}

function drawBackdrop(ctx, x, y, w, h, themeName) {
  const theme = THEMES[themeName] || THEMES.park;
  const grad = ctx.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, theme.sky[0]);
  grad.addColorStop(1, theme.sky[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
  // Rolling hill band behind the ground line.
  ctx.beginPath();
  ctx.ellipse(x + w * 0.22, y + h * 1.02, w * 0.55, h * 0.34, 0, Math.PI, 0);
  ctx.fillStyle = theme.hill;
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + w * 0.85, y + h * 1.05, w * 0.5, h * 0.3, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = theme.ground;
  ctx.fillRect(x, y + h * 0.78, w, h * 0.22);
  // Confetti dots so no corner of the picture is empty.
  ctx.fillStyle = theme.deco;
  for (let k = 0; k < 26; k++) {
    const px = x + ((k * 173) % 100) / 100 * w;
    const py = y + ((k * 97) % 70) / 100 * h + h * 0.04;
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.arc(px, py, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (themeName === "beach") {
    ctx.fillStyle = "#22d3ee";
    ctx.fillRect(x, y + h * 0.46, w, h * 0.32);
    ctx.strokeStyle = "rgba(255,255,255,.8)";
    ctx.lineWidth = 4;
    for (let row = 0; row < 3; row++) {
      ctx.beginPath();
      for (let px = 0; px <= w; px += 16) {
        const py = y + h * (0.52 + row * 0.09) + Math.sin(px / 34 + row) * 4;
        if (px === 0) ctx.moveTo(x + px, py); else ctx.lineTo(x + px, py);
      }
      ctx.stroke();
    }
  }
}

// One whole picture panel. side is "left" (original) or "right" (twin).
export function drawPanel(ctx, panel, level, side) {
  const { x, y, w, h } = panel;
  ctx.save();
  roundRect(ctx, x, y, w, h, 18);
  ctx.clip();
  drawBackdrop(ctx, x, y, w, h, level.theme);
  level.items.forEach((item, index) => {
    const shown = side === "left" ? item : twinItem(level, index);
    if (shown) drawItem(ctx, shown, x + shown[1] * w, y + shown[2] * h);
  });
  if (side === "right") {
    for (const diff of level.diffs) {
      if (diff.kind === "show") {
        drawItem(ctx, diff.item, x + diff.item[1] * w, y + diff.item[2] * h);
      }
    }
  }
  ctx.restore();
  roundRect(ctx, x, y, w, h, 18);
  ctx.strokeStyle = "#b34a00";
  ctx.lineWidth = 5;
  ctx.stroke();
}

// A found difference gets a fat green ring on both pictures.
export function drawFoundRing(ctx, cx, cy, r, pulse) {
  ctx.beginPath();
  ctx.arc(cx, cy, r + Math.sin(pulse) * 3, 0, Math.PI * 2);
  ctx.strokeStyle = "#16a34a";
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r + 9, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,.85)";
  ctx.lineWidth = 3;
  ctx.stroke();
  circle(ctx, cx + r * 0.72, cy - r * 0.72, 17, "#16a34a");
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx + r * 0.72 - 8, cy - r * 0.72);
  ctx.lineTo(cx + r * 0.72 - 2, cy - r * 0.72 + 7);
  ctx.lineTo(cx + r * 0.72 + 9, cy - r * 0.72 - 7);
  ctx.stroke();
}

// A hint throbs a golden ring around one unfound difference.
export function drawHintRing(ctx, cx, cy, r, t) {
  const grow = 1 + Math.sin(t * 6) * 0.14;
  ctx.beginPath();
  ctx.arc(cx, cy, r * grow, 0, Math.PI * 2);
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 9;
  ctx.setLineDash([16, 10]);
  ctx.stroke();
  ctx.setLineDash([]);
}

// A wrong click flashes a red cross where the player tapped.
export function drawWrongMark(ctx, cx, cy, age) {
  const alpha = Math.max(0, 1 - age / 0.7);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#dc2626";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  const r = 26;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy - r); ctx.lineTo(cx + r, cy + r);
  ctx.moveTo(cx + r, cy - r); ctx.lineTo(cx - r, cy + r);
  ctx.stroke();
  ctx.restore();
}

// Floating "+150" score popups.
export function drawPopups(ctx, popups) {
  ctx.textAlign = "center";
  ctx.font = "900 40px 'Trebuchet MS', sans-serif";
  for (const p of popups) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - p.age / 1.1);
    ctx.lineWidth = 7;
    ctx.strokeStyle = "#ffffff";
    const y = p.y - p.age * 62;
    ctx.strokeText(p.text, p.x, y);
    ctx.fillStyle = p.colour;
    ctx.fillText(p.text, p.x, y);
    ctx.restore();
  }
}
