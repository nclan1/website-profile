import sharp from 'sharp';
import { mkdir, access } from 'node:fs/promises';
import { dirname } from 'node:path';

const images = [
  ['portrait.jpg', 640, 800],
  ['interests/software.jpg', 800, 520],
  ['interests/fragrance.jpg', 800, 520],
  ['guitar/guitar.jpg', 800, 520],
  ...Array.from({ length: 8 }, (_, i) => [
    `photos/${String(i + 1).padStart(2, '0')}.jpg`,
    i === 1 || i === 5 ? 900 : 1200,
    i === 1 || i === 5 ? 1200 : 900,
  ]),
];
for (const [name, width, height] of images) {
  const path = `src/content/photos/${name}`;
  try { await access(path); continue; } catch {}
  await mkdir(dirname(path), { recursive: true });
  await sharp({ create: { width, height, channels: 3, background: '#D7D4CE' } })
    .jpeg().toFile(path);
  console.log(`Created ${path}`);
}
