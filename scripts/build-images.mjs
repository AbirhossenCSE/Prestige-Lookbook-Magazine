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

// Logo: Prestige Lookbook Homes. The supplied file has a light grey background, so it is
// converted to a transparent brown mark (bronze) and an ivory mark for dark backgrounds.
const homesLogo = path.join(root, 'source/library/logo-prestige-lookbook-homes.jpg');
const logoRaw = await sharp(homesLogo).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: lw, height: lh } = logoRaw.info;
const bgGray = 247, inkGray = 37;
const alphaOf = (r, g, b) => {
  const gray = (r + g + b) / 3;
  return Math.max(0, Math.min(255, Math.round((bgGray - gray) / (bgGray - inkGray) * 255)));
};
let minX = lw, minY = lh, maxX = 0, maxY = 0;
const alphas = new Uint8Array(lw * lh);
for (let i = 0; i < lw * lh; i++) {
  const p = i * 3;
  const a = alphaOf(logoRaw.data[p], logoRaw.data[p + 1], logoRaw.data[p + 2]);
  alphas[i] = a;
  if (a > 12) {
    const x = i % lw, y = (i / lw) | 0;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
}
const cw = maxX - minX + 1, ch = maxY - minY + 1;
const markWith = (rgb) => {
  const out = Buffer.alloc(cw * ch * 4);
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
    const o = (y * cw + x) * 4;
    out[o] = rgb[0]; out[o + 1] = rgb[1]; out[o + 2] = rgb[2];
    out[o + 3] = alphas[(y + minY) * lw + (x + minX)];
  }
  return sharp(out, { raw: { width: cw, height: ch, channels: 4 } }).resize(900);
};
await markWith([0x48, 0x28, 0x00]).webp({ quality: 92 }).toFile(`${img}/logo-bronze.webp`);
await markWith([0xf6, 0xe9, 0xdc]).webp({ quality: 92 }).toFile(`${img}/logo-ivory.webp`);
const logoMeta = await sharp(`${img}/logo-bronze.webp`).metadata();
console.log('logo', logoMeta.width, logoMeta.height);

// Cover of the Dallas–Fort Worth edition, shown on the homepage.
await sharp(path.join(root, 'source/library/cover-prestige-lookbook-homes-dfw-edition.jpg')).webp({ quality: 84 }).toFile(`${img}/cover-dfw.webp`);

// Share image (1200 x 630): cover beside the masthead.
const cover = await sharp(path.join(root, 'source/library/cover-prestige-lookbook-homes-dfw-edition.jpg')).resize({ height: 560 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#0f1d36' } })
  .composite([
    { input: cover, left: 655, top: 35 },
    { input: await sharp(`${img}/logo-ivory.webp`).resize(520).png().toBuffer(), left: 68, top: 235 },
  ]).jpeg({ quality: 86 }).toFile(`${img}/share.jpg`);

