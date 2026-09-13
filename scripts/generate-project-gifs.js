const fs = require("fs");
const path = require("path");
const { GIFEncoder, quantize, applyPalette } = require("gifenc");

const width = 480;
const height = 300;
const numFrames = 18;
const fps = 12;
const delay = Math.round(1000 / fps);

function createBuffer() {
  return new Uint8ClampedArray(width * height * 4);
}

function fillRect(buf, x, y, w, h, r, g, b, a = 255) {
  const x0 = Math.max(0, Math.floor(x));
  const y0 = Math.max(0, Math.floor(y));
  const x1 = Math.min(width, Math.floor(x + w));
  const y1 = Math.min(height, Math.floor(y + h));

  for (let py = y0; py < y1; py++) {
    for (let px = x0; px < x1; px++) {
      const idx = (py * width + px) * 4;
      buf[idx] = r;
      buf[idx + 1] = g;
      buf[idx + 2] = b;
      buf[idx + 3] = a;
    }
  }
}

function drawCircle(buf, cx, cy, radius, r, g, b, a = 255) {
  const r2 = radius * radius;
  const x0 = Math.max(0, Math.floor(cx - radius));
  const y0 = Math.max(0, Math.floor(cy - radius));
  const x1 = Math.min(width, Math.ceil(cx + radius));
  const y1 = Math.min(height, Math.ceil(cy + radius));

  for (let py = y0; py < y1; py++) {
    for (let px = x0; px < x1; px++) {
      const dx = px - cx;
      const dy = py - cy;
      if (dx * dx + dy * dy <= r2) {
        const idx = (py * width + px) * 4;
        buf[idx] = r;
        buf[idx + 1] = g;
        buf[idx + 2] = b;
        buf[idx + 3] = a;
      }
    }
  }
}

function drawBrowserChrome(buf, url = "https://app.portfolio.dev") {
  // Top header
  fillRect(buf, 0, 0, width, 26, 30, 30, 30);
  // Dots
  drawCircle(buf, 14, 13, 4, 239, 68, 68); // Red
  drawCircle(buf, 28, 13, 4, 245, 158, 11); // Yellow
  drawCircle(buf, 42, 13, 4, 34, 197, 94); // Green
  // URL bar
  fillRect(buf, 64, 5, 260, 16, 20, 20, 20);
}

// Generate GIF helper
function buildGif(outputPath, renderFrame) {
  const gif = GIFEncoder();

  for (let f = 0; f < numFrames; f++) {
    const t = f / numFrames;
    const buf = createBuffer();
    renderFrame(buf, f, t);

    // Quantize RGBA buffer to 256 colors
    const palette = quantize(buf, 128);
    const index = applyPalette(buf, palette);

    gif.writeFrame(index, width, height, { palette, delay });
  }

  gif.finish();
  fs.writeFileSync(outputPath, gif.bytes());
  console.log("Generated:", outputPath);
}

const outDir = path.join(process.cwd(), "public", "projects");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// --- Project 1: SPSQ x Collectivo (Creative Studio & Audio Wave SaaS) ---
buildGif(path.join(outDir, "project-1.gif"), (buf, f, t) => {
  // Canvas
  fillRect(buf, 0, 0, width, height, 18, 18, 22);
  drawBrowserChrome(buf, "collectivo.studio");

  // Sidebar
  fillRect(buf, 0, 26, 50, height - 26, 24, 24, 30);
  drawCircle(buf, 25, 48, 10, 236, 72, 153);
  fillRect(buf, 14, 75, 22, 4, 70, 70, 80);
  fillRect(buf, 14, 90, 22, 4, 70, 70, 80);
  fillRect(buf, 14, 105, 22, 4, 70, 70, 80);

  // Top banner with gradient feel
  fillRect(buf, 66, 40, 396, 64, 32, 32, 42);
  fillRect(buf, 84, 54, 120, 12, 236, 72, 153);
  fillRect(buf, 84, 74, 180, 8, 140, 140, 160);

  // Live animated equalizer/bars
  const numBars = 16;
  for (let i = 0; i < numBars; i++) {
    const barHeight = 25 + Math.sin(t * Math.PI * 2 + (i * 0.5)) * 22;
    const bx = 280 + i * 10;
    const by = 88 - barHeight;
    fillRect(buf, bx, by, 6, barHeight, 16, 185, 129);
  }

  // Cards below
  const cardW = 124;
  for (let c = 0; c < 3; c++) {
    const cx = 66 + c * (cardW + 12);
    fillRect(buf, cx, 120, cardW, 150, 26, 26, 34);
    
    // Artwork thumbnail inside card
    fillRect(buf, cx + 10, 130, cardW - 20, 70, 38, 38, 50);
    // Floating active badge
    const activeColor = c === 1 ? [236, 72, 153] : [139, 92, 246];
    drawCircle(buf, cx + cardW - 22, 142, 5, ...activeColor);
    
    // Lines
    fillRect(buf, cx + 10, 212, 60, 8, 240, 240, 240);
    fillRect(buf, cx + 10, 228, 90, 6, 120, 120, 130);
  }

  // Moving cursor indicator
  const curX = 140 + Math.sin(t * Math.PI * 2) * 80;
  const curY = 170 + Math.cos(t * Math.PI * 2) * 30;
  drawCircle(buf, curX, curY, 4, 255, 255, 255);
});

// --- Project 2: Discord Nitro Space (Cyberpunk Interactive Web Experience) ---
buildGif(path.join(outDir, "project-2.gif"), (buf, f, t) => {
  // Canvas
  fillRect(buf, 0, 0, width, height, 15, 15, 24);
  drawBrowserChrome(buf, "nitro.space");

  // Glowing orb in center
  const orbRadius = 38 + Math.sin(t * Math.PI * 2) * 6;
  drawCircle(buf, 240, 110, orbRadius + 8, 88, 101, 242, 60);
  drawCircle(buf, 240, 110, orbRadius, 235, 69, 158);
  drawCircle(buf, 240, 110, orbRadius - 12, 254, 231, 92);

  // Animated starfield points
  for (let s = 0; s < 12; s++) {
    const sx = (s * 39 + f * 7) % width;
    const sy = 30 + (s * 23 + f * 4) % (height - 30);
    fillRect(buf, sx, sy, 2, 2, 255, 255, 255);
  }

  // Floating chat stream cards
  const floatOffset = Math.sin(t * Math.PI * 2) * 6;
  fillRect(buf, 60, 175 + floatOffset, 360, 36, 28, 30, 48);
  drawCircle(buf, 80, 193 + floatOffset, 8, 88, 101, 242);
  fillRect(buf, 98, 185 + floatOffset, 120, 6, 240, 240, 255);
  fillRect(buf, 98, 197 + floatOffset, 200, 5, 140, 145, 175);

  fillRect(buf, 60, 222 - floatOffset, 360, 36, 28, 30, 48);
  drawCircle(buf, 80, 240 - floatOffset, 8, 235, 69, 158);
  fillRect(buf, 98, 232 - floatOffset, 140, 6, 240, 240, 255);
  fillRect(buf, 98, 244 - floatOffset, 160, 5, 140, 145, 175);
});

// --- Project 3: Nitro Value Analytics (Live SaaS Metrics & Growth Chart) ---
buildGif(path.join(outDir, "project-3.gif"), (buf, f, t) => {
  // Canvas
  fillRect(buf, 0, 0, width, height, 16, 22, 20);
  drawBrowserChrome(buf, "app.nitrovalue.io/dashboard");

  // Metrics Bar
  fillRect(buf, 40, 38, 120, 54, 24, 34, 30);
  fillRect(buf, 52, 48, 50, 6, 110, 140, 130);
  fillRect(buf, 52, 60, 70, 14, 16, 185, 129); // $48.2k

  fillRect(buf, 180, 38, 120, 54, 24, 34, 30);
  fillRect(buf, 192, 48, 50, 6, 110, 140, 130);
  const pulseR = 16 + Math.sin(t * Math.PI * 2) * 5;
  fillRect(buf, 192, 60, 60, 14, 52, 211, 153);

  fillRect(buf, 320, 38, 120, 54, 24, 34, 30);
  fillRect(buf, 332, 48, 50, 6, 110, 140, 130);
  fillRect(buf, 332, 60, 40, 14, 250, 250, 250);

  // Big Chart Card
  fillRect(buf, 40, 106, 400, 168, 22, 30, 26);
  fillRect(buf, 58, 120, 100, 8, 220, 220, 220);
  fillRect(buf, 58, 134, 60, 6, 100, 130, 120);

  // Animated Spline / Step Chart
  const pts = [
    [60, 240], [110, 220], [160, 230], [210, 180], 
    [260, 190], [310, 150], [360, 160], [410, 135]
  ];
  const maxIdx = Math.floor(t * (pts.length - 1)) + 1;
  for (let i = 0; i < maxIdx; i++) {
    const p1 = pts[i];
    const p2 = pts[Math.min(pts.length - 1, i + 1)];
    // draw line approximation
    const steps = 20;
    for (let s = 0; s <= steps; s++) {
      const lx = p1[0] + (p2[0] - p1[0]) * (s / steps);
      const ly = p1[1] + (p2[1] - p1[1]) * (s / steps);
      fillRect(buf, lx, ly, 3, 3, 16, 185, 129);
      // area fill below
      fillRect(buf, lx, ly + 3, 3, 250 - ly, 16, 185, 129, 30);
    }
  }
  // Active marker on the tip
  const tip = pts[Math.min(pts.length - 1, maxIdx)];
  drawCircle(buf, tip[0], tip[1], 5, 52, 211, 153);
});

// --- Project 4: ScamSpotter Protocol (Cybersecurity Radar & Live Terminal) ---
buildGif(path.join(outDir, "project-4.gif"), (buf, f, t) => {
  // Canvas
  fillRect(buf, 0, 0, width, height, 14, 14, 14);
  drawBrowserChrome(buf, "scamspotter.org/protocol");

  // Left Radar
  const rcx = 130;
  const rcy = 160;
  drawCircle(buf, rcx, rcy, 80, 30, 30, 30);
  drawCircle(buf, rcx, rcy, 55, 40, 40, 40);
  drawCircle(buf, rcx, rcy, 30, 50, 50, 50);

  // Rotating radar needle
  const angle = t * Math.PI * 2;
  const needleLen = 78;
  for (let d = 0; d < needleLen; d += 2) {
    const nx = rcx + Math.cos(angle) * d;
    const ny = rcy + Math.sin(angle) * d;
    fillRect(buf, nx, ny, 2, 2, 250, 250, 250);
  }

  // Right Terminal / Log Window
  fillRect(buf, 240, 42, 200, 230, 20, 20, 20);
  fillRect(buf, 254, 56, 80, 8, 250, 250, 250);
  
  // Typing log lines
  const linesCount = 7;
  for (let l = 0; l < linesCount; l++) {
    const lineY = 80 + l * 18;
    const lineW = ((l * 28 + f * 12) % 120) + 30;
    const isAlert = l === 3;
    const color = isAlert ? [239, 68, 68] : [140, 140, 140];
    fillRect(buf, 254, lineY, lineW, 5, ...color);
  }

  // Terminal blinking cursor
  if (Math.floor(f / 3) % 2 === 0) {
    fillRect(buf, 254, 80 + linesCount * 18, 8, 10, 250, 250, 250);
  }
});

console.log("All 4 animated project GIFs generated successfully!");
