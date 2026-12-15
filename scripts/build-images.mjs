// Rebuilds every web image from /source. Run: npm install && npm run images
// New edition? Replace source/pages/01.jpg … 36.jpg and run it again.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const src = n => path.join(root, 'source/pages', `${String(n).padStart(2, '0')}.jpg`);
const pages = path.join(root, 'public/assets/pages');
const img = path.join(root, 'public/assets/img');
fs.mkdirSync(pages, { recursive: true });
fs.mkdirSync(img, { recursive: true });

const count = fs.readdirSync(path.join(root, 'source/pages')).filter(f => /^\d+\.jpg$/.test(f)).length;
for (let n = 1; n <= count; n++) {
  const id = String(n).padStart(2, '0');
  await sharp(src(n)).webp({ quality: 80 }).toFile(`${pages}/${id}.webp`);
  await sharp(src(n)).resize(800).webp({ quality: 76 }).toFile(`${pages}/${id}-800.webp`);
  await sharp(src(n)).resize(176).webp({ quality: 62 }).toFile(`${pages}/${id}-thumb.webp`);
}

// Atmosphere crops, taken from the magazine's own photography.
async function crop(n, box, name, sizes) {
  for (const w of sizes) {
    await sharp(src(n)).extract(box).resize(w).webp({ quality: 80 }).toFile(`${img}/${name}-${w}.webp`);
  }
}
await crop(10, { left: 0, top: 0, width: 1400, height: 935 }, 'staircase', [1400, 800]);
await crop(1, { left: 180, top: 333, width: 1220, height: 562 }, 'facade', [1220, 800]);
await crop(26, { left: 240, top: 110, width: 920, height: 1230 }, 'entrance', [920, 600]);

// Logo: original bronze, plus an ivory version for dark backgrounds.
const logo = await sharp(path.join(root, 'source/logo-original.webp')).trim({ threshold: 8 }).resize(900).png().toBuffer({ resolveWithObject: true });
await sharp(logo.data).webp({ quality: 92 }).toFile(`${img}/logo-bronze.webp`);
const alpha = await sharp(logo.data).extractChannel('alpha').toBuffer();
await sharp({ create: { width: logo.info.width, height: logo.info.height, channels: 3, background: '#f6e9dc' } })
  .joinChannel(alpha).webp({ quality: 92 }).toFile(`${img}/logo-ivory.webp`);
console.log('logo', logo.info.width, logo.info.height);

// Share image (1200 x 630): cover beside the masthead.
const cover = await sharp(src(1)).resize({ height: 560 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#0f1d36' } })
  .composite([
    { input: cover, left: 655, top: 35 },
    { input: await sharp(`${img}/logo-ivory.webp`).resize(520).png().toBuffer(), left: 68, top: 235 },
  ]).jpeg({ quality: 86 }).toFile(`${img}/share.jpg`);
