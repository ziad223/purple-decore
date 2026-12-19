const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const imgDir = path.join(root, 'images');

async function generateIconsAndOG() {
  const favSvg = fs.readFileSync(path.join(root, 'favicon.svg'));
  await sharp(favSvg, { density: 300 }).resize(32, 32).png().toFile(path.join(root, 'favicon-32.png'));
  await sharp(favSvg, { density: 600 }).resize(180, 180).png().toFile(path.join(root, 'apple-touch-icon.png'));
  await sharp(favSvg, { density: 600 }).resize(192, 192).png().toFile(path.join(root, 'icon-192.png'));
  await sharp(favSvg, { density: 600 }).resize(512, 512).png().toFile(path.join(root, 'icon-512.png'));

  // Branded OG image (1200x630) with hero background, dark architectural scrim, grid, monogram & lockup
  const ogOverlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="ov" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#120a22" stop-opacity="0.90"/>
        <stop offset="0.55" stop-color="#1c0f33" stop-opacity="0.72"/>
        <stop offset="1" stop-color="#120a22" stop-opacity="0.88"/>
      </linearGradient>
      <linearGradient id="pg" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#d4bdf0"/>
        <stop offset="0.55" stop-color="#8b5fd1"/>
        <stop offset="1" stop-color="#5d32a3"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#ov)"/>
    <g stroke="#ffffff" stroke-opacity="0.06" stroke-width="1">
      <line x1="120" y1="0" x2="120" y2="630"/><line x1="240" y1="0" x2="240" y2="630"/><line x1="360" y1="0" x2="360" y2="630"/>
      <line x1="480" y1="0" x2="480" y2="630"/><line x1="600" y1="0" x2="600" y2="630"/><line x1="720" y1="0" x2="720" y2="630"/>
      <line x1="840" y1="0" x2="840" y2="630"/><line x1="960" y1="0" x2="960" y2="630"/><line x1="1080" y1="0" x2="1080" y2="630"/>
      <line x1="0" y1="126" x2="1200" y2="126"/><line x1="0" y1="252" x2="1200" y2="252"/><line x1="0" y1="378" x2="1200" y2="378"/><line x1="0" y1="504" x2="1200" y2="504"/>
    </g>
    <rect x="64" y="64" width="1072" height="502" fill="none" stroke="#c9afe8" stroke-opacity="0.28" stroke-width="1.5"/>
    <g transform="translate(86, 165) scale(2.8)">
      <path d="M16 11h21.5C47.7 11 54 17 54 26.2c0 9.4-6.8 15.8-17.8 15.8H26.5c2.5-4.4 5.8-7.4 10.6-8.4 4.2-.9 7-3.4 7-7.4 0-3.8-2.8-6.4-7.4-6.4H24.5V54H16V11Z" fill="#ffffff"/>
      <path d="M24.5 34.2C32 32.8 40.5 30 48.2 21.6 46.8 33.4 39.2 42 26.5 42H24.5v-7.8Z" fill="url(#pg)"/>
      <rect x="38" y="48.5" width="13" height="3.6" fill="url(#pg)"/>
      <circle cx="52" cy="50.3" r="3" fill="#e1d0f5"/>
    </g>
    <rect x="300" y="190" width="2" height="230" fill="#b595dc" fill-opacity="0.45"/>
    <text x="348" y="255" font-family="Inter, Arial, sans-serif" font-size="68" font-weight="800" letter-spacing="18" fill="#ffffff">PURPLE</text>
    <text x="350" y="308" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="500" letter-spacing="7" fill="#c9afe8">ARCHITECTURE · URBANISM · INTERIORS</text>
    <text x="350" y="378" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="400" fill="#ffffff" fill-opacity="0.82">Mezzeh, Damascus · +963 932 222 841</text>
    <line x1="350" y1="418" x2="540" y2="418" stroke="#9568c6" stroke-width="4"/>
    <text x="1088" y="520" text-anchor="end" font-family="Inter, Arial, sans-serif" font-size="16" letter-spacing="4" fill="#c9afe8" fill-opacity="0.7">FROM SKETCH TO REALITY</text>
  </svg>`);

  await sharp(path.join(imgDir, 'hero.jpg'))
    .resize(1200, 630, { fit: 'cover' })
    .composite([{ input: ogOverlay, top: 0, left: 0 }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(root, 'og-image.jpg'));

  console.log('Icons & OG generated.');
}

async function generateSketchFromFeat1() {
  // Derive an exact pixel-aligned architectural pencil/ink sketch from feat1.jpg!
  const W = 1280, H = 720;
  const { data } = await sharp(path.join(imgDir, 'feat1.jpg'))
    .resize(W, H, { fit: 'cover' })
    .grayscale()
    .blur(0.7)
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.alloc(W * H * 3);
  const paperR = 242, paperG = 236, paperB = 225;
  const inkR = 32, inkG = 21, inkB = 52; // Deep architectural plum-charcoal pencil ink

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let edge = 0;
      if (x > 0 && x < W - 1 && y > 0 && y < H - 1) {
        const tl = data[(y - 1) * W + (x - 1)];
        const tc = data[(y - 1) * W + x];
        const tr = data[(y - 1) * W + (x + 1)];
        const ml = data[y * W + (x - 1)];
        const mr = data[y * W + (x + 1)];
        const bl = data[(y + 1) * W + (x - 1)];
        const bc = data[(y + 1) * W + x];
        const br = data[(y + 1) * W + (x + 1)];
        const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
        const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
        const mag = Math.sqrt(gx * gx + gy * gy);
        edge = Math.min(1, Math.max(0, (mag - 20) / 140));
        edge = Math.pow(edge, 0.72);
      }

      // Subtle light graphite shading + diagonal hatching in darker shadow regions
      const lum = data[y * W + x] / 255;
      const shade = Math.max(0, (0.58 - lum) * 0.28);
      const hatch = (lum < 0.42 && ((x + y) % 7 === 0 || (lum < 0.22 && (x - y + 4000) % 9 === 0))) ? 0.14 : 0;
      const grain = ((((x * 374761393 + y * 668265263) ^ 0x5bf03635) >>> 0) % 100) / 100 * 0.035;

      const t = Math.min(1, edge * 0.90 + shade + hatch);
      const idx = (y * W + x) * 3;
      out[idx]     = Math.round(paperR + (inkR - paperR) * t);
      out[idx + 1] = Math.round(paperG + (inkG - paperG) * t);
      out[idx + 2] = Math.round(paperB + (inkB - paperB) * t);
    }
  }

  // Add subtle drafting grid & architectural dimension lines overlay
  const draftOverlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <g stroke="#6d3fb0" stroke-opacity="0.13" stroke-width="1">
      <line x1="0" y1="90" x2="${W}" y2="90"/><line x1="0" y1="180" x2="${W}" y2="180"/>
      <line x1="0" y1="270" x2="${W}" y2="270"/><line x1="0" y1="360" x2="${W}" y2="360"/>
      <line x1="0" y1="450" x2="${W}" y2="450"/><line x1="0" y1="540" x2="${W}" y2="540"/>
      <line x1="0" y1="630" x2="${W}" y2="630"/>
      <line x1="160" y1="0" x2="160" y2="${H}"/><line x1="320" y1="0" x2="320" y2="${H}"/>
      <line x1="480" y1="0" x2="480" y2="${H}"/><line x1="640" y1="0" x2="640" y2="${H}"/>
      <line x1="800" y1="0" x2="800" y2="${H}"/><line x1="960" y1="0" x2="960" y2="${H}"/>
      <line x1="1120" y1="0" x2="1120" y2="${H}"/>
    </g>
    <g stroke="#46267c" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="10 6" fill="none">
      <line x1="48" y1="64" x2="48" y2="${H - 64}"/>
      <line x1="40" y1="64" x2="56" y2="64"/>
      <line x1="40" y1="${H - 64}" x2="56" y2="${H - 64}"/>
      <line x1="120" y1="${H - 36}" x2="${W - 120}" y2="${H - 36}"/>
      <line x1="120" y1="${H - 44}" x2="120" y2="${H - 28}"/>
      <line x1="${W - 120}" y1="${H - 44}" x2="${W - 120}" y2="${H - 28}"/>
    </g>
    <text x="58" y="88" font-family="Inter, monospace" font-size="13" fill="#46267c" fill-opacity="0.65" letter-spacing="2">EL +18.40m</text>
    <text x="58" y="${H - 72}" font-family="Inter, monospace" font-size="13" fill="#46267c" fill-opacity="0.65" letter-spacing="2">EL ±0.00m</text>
    <text x="${W / 2}" y="${H - 44}" text-anchor="middle" font-family="Inter, monospace" font-size="13" fill="#46267c" fill-opacity="0.65" letter-spacing="3">SHEET A-101 · SCALE 1:100</text>
  </svg>`);

  await sharp(out, { raw: { width: W, height: H, channels: 3 } })
    .composite([{ input: draftOverlay, top: 0, left: 0 }])
    .webp({ quality: 62 })
    .toFile(path.join(imgDir, 'sketch.webp'));

  // Make sure feat1.webp matches exact 1280x720 dimensions
  await sharp(path.join(imgDir, 'feat1.jpg'))
    .resize(W, H, { fit: 'cover' })
    .webp({ quality: 78 })
    .toFile(path.join(imgDir, 'feat1.webp'));

  // Tighten g4.webp (was 204KB)
  await sharp(path.join(imgDir, 'g4.jpg'))
    .resize(864, 1152, { fit: 'cover' })
    .webp({ quality: 68 })
    .toFile(path.join(imgDir, 'g4.webp'));

  console.log('sketch.webp:', Math.round(fs.statSync(path.join(imgDir, 'sketch.webp')).size / 1024), 'KB');
  console.log('feat1.webp:', Math.round(fs.statSync(path.join(imgDir, 'feat1.webp')).size / 1024), 'KB');
  console.log('g4.webp:', Math.round(fs.statSync(path.join(imgDir, 'g4.webp')).size / 1024), 'KB');
}

(async () => {
  await generateIconsAndOG();
  await generateSketchFromFeat1();
})();
