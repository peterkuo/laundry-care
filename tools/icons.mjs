// Generates original Laundry Symbols icons (minimalist washtub glyph on denim-indigo ground).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n >>> 0);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len2));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// Evaluate SDF of minimalist ISO washtub symbol normalized to [0..1]
function symbolAlpha(u, v) {
  const stroke = 0.036;
  const d1 = segDist(u, v, 0.18, 0.30, 0.25, 0.69);
  const d2 = segDist(u, v, 0.25, 0.69, 0.75, 0.69);
  const d3 = segDist(u, v, 0.75, 0.69, 0.82, 0.30);
  // Crisp sine wave water line across tub
  let dw = 1e9;
  const steps = 28;
  let prevX = 0.20, prevY = 0.39;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const x = 0.20 + t * 0.60;
    const y = 0.39 - Math.sin(t * Math.PI * 4) * 0.032;
    dw = Math.min(dw, segDist(u, v, prevX, prevY, x, y));
    prevX = x;
    prevY = y;
  }
  // Gentle bar beneath tub (echoing care-label craft)
  const db = segDist(u, v, 0.26, 0.78, 0.74, 0.78);
  const d = Math.min(d1, d2, d3, dw, db);
  return 1 - smoothstep(stroke - 0.008, stroke + 0.008, d);
}

// Colors: deep denim-indigo (#2b4c65) background, warm cotton linen (#f6f4ee) mark
const bg = [0x2b, 0x4c, 0x65];
const fg = [0xf6, 0xf4, 0xee];

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    const rowOff = y * (n * 3 + 1);
    data[rowOff] = 0;
    for (let x = 0; x < n; x++) {
      // Subtle warm inner border radius feel on non-maskable view (full bleed square for iOS clip)
      const u = (x + 0.5) / n;
      const v = (y + 0.5) / n;
      const a = symbolAlpha(u, v);
      const p = rowOff + 1 + x * 3;
      data[p] = Math.round(bg[0] * (1 - a) + fg[0] * a);
      data[p + 1] = Math.round(bg[1] * (1 - a) + fg[1] * a);
      data[p + 2] = Math.round(bg[2] * (1 - a) + fg[2] * a);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync(`icons/app-${n}.png`, png);
}
console.log('Generated icons/app-180.png, app-192.png, app-512.png');
