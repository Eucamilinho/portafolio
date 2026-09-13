const fs = require("fs");
const path = require("path");
const { GIFEncoder, quantize, applyPalette } = require("gifenc");

const width = 640;
const height = 400;
const numFrames = 20;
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

function drawBrowserChrome(buf) {
  // Top header bar
  fillRect(buf, 0, 0, width, 32, 32, 32, 38);
  // macOS window buttons
  drawCircle(buf, 18, 16, 5, 239, 68, 68); // Red
  drawCircle(buf, 34, 16, 5, 245, 158, 11); // Yellow
  drawCircle(buf, 50, 16, 5, 34, 197, 94); // Green
  // URL bar
  fillRect(buf, 80, 7, 320, 18, 20, 20, 24);
  // SSL indicator
  fillRect(buf, 92, 12, 8, 8, 16, 185, 129);
  // URL mock text
  fillRect(buf, 108, 14, 140, 4, 140, 140, 150);
  // Coamtec brand mark pill in header
  fillRect(buf, width - 110, 8, 90, 16, 45, 48, 60);
}

// Generate Coamtec Web Platform GIF (High Definition 640x400)
const gif = GIFEncoder();
const outDir = path.join(process.cwd(), "public", "projects");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

for (let f = 0; f < numFrames; f++) {
  const t = f / numFrames;
  const buf = createBuffer();

  // Canvas background (High-tech dark theme)
  fillRect(buf, 0, 0, width, height, 16, 18, 24);
  drawBrowserChrome(buf);

  // --- Web App Layout ---
  // Left Navigation Sidebar
  fillRect(buf, 0, 32, 72, height - 32, 22, 24, 32);
  // Coamtec Logo mark
  drawCircle(buf, 36, 62, 14, 14, 165, 233); // Cyan/blue
  drawCircle(buf, 36, 62, 7, 255, 255, 255);
  // Nav items
  fillRect(buf, 18, 96, 36, 6, 70, 80, 100);
  fillRect(buf, 18, 118, 36, 6, 14, 165, 233); // Active nav item
  fillRect(buf, 18, 140, 36, 6, 70, 80, 100);
  fillRect(buf, 18, 162, 36, 6, 70, 80, 100);
  fillRect(buf, 18, 184, 36, 6, 70, 80, 100);

  // Top App Header
  fillRect(buf, 72, 32, width - 72, 52, 20, 22, 30);
  // Search bar
  fillRect(buf, 92, 44, 200, 28, 28, 30, 42);
  // Notification badge
  drawCircle(buf, width - 60, 58, 6, 14, 165, 233);
  drawCircle(buf, width - 30, 58, 12, 250, 250, 250);

  // Main Dashboard Hero Card (Tech & Cloud Platform)
  fillRect(buf, 92, 100, 520, 110, 26, 30, 44);
  // Headline bars
  fillRect(buf, 116, 118, 180, 14, 240, 245, 255);
  fillRect(buf, 116, 140, 240, 8, 140, 155, 180);
  // Active CTA Button
  fillRect(buf, 116, 160, 110, 28, 14, 165, 233);

  // Animated Hologram / Grid Nodes on the right side of hero
  const nodeY = 155 + Math.sin(t * Math.PI * 2) * 8;
  drawCircle(buf, 500, nodeY, 24, 14, 165, 233, 70);
  drawCircle(buf, 500, nodeY, 14, 14, 165, 233);
  drawCircle(buf, 550, nodeY - 18, 8, 99, 102, 241);
  drawCircle(buf, 450, nodeY + 16, 7, 52, 211, 153);
  drawCircle(buf, 520, nodeY + 24, 6, 236, 72, 153);

  // 3 Metric Cards Below
  const cardW = 160;
  const cardsData = [
    { titleW: 80, valW: 100, color: [14, 165, 233] }, // Blue
    { titleW: 70, valW: 90, color: [52, 211, 153] }, // Green
    { titleW: 75, valW: 95, color: [168, 85, 247] }, // Purple
  ];

  for (let c = 0; c < 3; c++) {
    const cx = 92 + c * (cardW + 20);
    fillRect(buf, cx, 226, cardW, 150, 24, 28, 38);
    // Card header
    fillRect(buf, cx + 16, 244, cardsData[c].titleW, 8, 130, 140, 160);
    // Big metric value
    fillRect(buf, cx + 16, 264, cardsData[c].valW, 18, ...cardsData[c].color);
    
    // Live animated micro chart
    for (let p = 0; p < 9; p++) {
      const ph = 16 + Math.sin(t * Math.PI * 2 + c + p * 0.7) * 12;
      const px = cx + 16 + p * 15;
      const py = 356 - ph;
      fillRect(buf, px, py, 8, ph, ...cardsData[c].color, 180);
    }
  }

  // Animated cursor
  const curX = 160 + Math.sin(t * Math.PI * 2) * 120;
  const curY = 175 + Math.cos(t * Math.PI * 2) * 30;
  drawCircle(buf, curX, curY, 4, 255, 255, 255);

  const palette = quantize(buf, 128);
  const index = applyPalette(buf, palette);
  gif.writeFrame(index, width, height, { palette, delay });
}

gif.finish();
fs.writeFileSync(path.join(outDir, "coamtec.gif"), gif.bytes());
console.log("Coamtec HD GIF created successfully!");
