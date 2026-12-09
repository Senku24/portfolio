// Rebuilds the three hero portrait files from a source photo.
// Usage: node scripts/make-portrait.mjs path/to/photo.jpg [outDir=public/portrait]
// Needs: npm i -D sharp
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const [src, outDir = 'public/portrait'] = process.argv.slice(2);
if (!src) {
  console.error('Usage: node scripts/make-portrait.mjs path/to/photo.jpg [outDir]');
  process.exit(1);
}

const SIZE = 600;
const PAPER = [244, 243, 239]; // --paper #F4F3EF
await mkdir(outDir, { recursive: true });

// 1. Greyscale, square crop, stretch contrast, lift the blacks so the photo stays soft on paper.
const base = await sharp(src)
  .resize(SIZE, SIZE, { fit: 'cover', position: 'attention' })
  .greyscale()
  .normalise({ lower: 1, upper: 99 })
  .linear(1.35, -0.175 * 255)
  .extractChannel(0)
  .raw()
  .toBuffer({ resolveWithObject: true });

if (base.info.channels !== 1) throw new Error('expected one channel');
const lifted = Buffer.from(base.data.map((v) => Math.round(58 + Math.pow(v / 255, 0.85) * (255 - 58))));

// 2. Multiply each grey value by the paper colour, so white becomes paper and no blend mode is needed.
const toPaper = (grey) => {
  const rgb = Buffer.alloc(grey.length * 3);
  for (let i = 0; i < grey.length; i++) {
    rgb[i * 3] = Math.round((PAPER[0] * grey[i]) / 255);
    rgb[i * 3 + 1] = Math.round((PAPER[1] * grey[i]) / 255);
    rgb[i * 3 + 2] = Math.round((PAPER[2] * grey[i]) / 255);
  }
  return sharp(rgb, { raw: { width: SIZE, height: SIZE, channels: 3 } });
};

// 3. Pixelate: average down to a grid, then scale back up with nearest-neighbour.
async function pixelate(block, file) {
  const n = Math.round(SIZE / block);
  const small = await sharp(lifted, { raw: { width: SIZE, height: SIZE, channels: 1 } })
    .resize(n, n, { kernel: 'cubic' })
    .extractChannel(0)
    .raw()
    .toBuffer();
  const big = await sharp(small, { raw: { width: n, height: n, channels: 1 } })
    .resize(SIZE, SIZE, { kernel: 'nearest' })
    .extractChannel(0)
    .raw()
    .toBuffer();
  await toPaper(big).png({ compressionLevel: 9 }).toFile(path.join(outDir, file));
}

await pixelate(12, 'portrait-px.png');
await pixelate(30, 'portrait-px-coarse.png');
await toPaper(lifted).jpeg({ quality: 82 }).toFile(path.join(outDir, 'portrait.jpg'));
console.log(`Wrote portrait-px.png, portrait-px-coarse.png and portrait.jpg to ${outDir}`);
