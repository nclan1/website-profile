import { readdir, readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import sharp from 'sharp';
import exifr from 'exifr';

// Reject metadata, not just known GPS tags: location can also live in captions,
// XMP, IPTC, comments, or an image's original EXIF thumbnail.
const root = process.argv[2] || 'dist';
let count = 0;
async function check(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) { await check(path); continue; }
    const ext = extname(path).toLowerCase();
    if (!/\.(jpe?g|png|webp|avif|heic|heif|tiff?|gif|svg)$/.test(ext)) continue;
    const bytes = await readFile(path);
    count++;
    if (ext === '.svg') {
      if (/<metadata\b|<!--|\b(?:gps|latitude|longitude|exif|rdf|xmp)\b/i.test(bytes.toString())) {
        throw new Error(`Metadata found: ${path}`);
      }
      continue;
    }
    const meta = await sharp(bytes).metadata();
    if (meta.exif || meta.xmp || meta.iptc || meta.icc || meta.comments?.length) {
      throw new Error(`Metadata found: ${path}`);
    }
    if (ext === '.png') {
      for (let offset = 8; offset + 12 <= bytes.length;) {
        const length = bytes.readUInt32BE(offset);
        const type = bytes.toString('ascii', offset + 4, offset + 8);
        if (['tEXt', 'zTXt', 'iTXt', 'eXIf', 'iCCP'].includes(type)) {
          throw new Error(`PNG metadata (${type}) found: ${path}`);
        }
        offset += length + 12;
      }
    }
    // exifr doesn't support WebP or GIF. Sharp checks those containers above.
    if (!['.webp', '.gif'].includes(ext)) {
      const tags = await exifr.parse(bytes, {
        tiff: true, xmp: true, iptc: true, icc: false, jfif: false, ihdr: false,
      });
      if (tags && Object.keys(tags).length) throw new Error(`EXIF/XMP/IPTC found: ${path}`);
    }
  }
}
try {
  await check(root);
  console.log(`Privacy check passed: ${count} images; no EXIF, GPS, XMP, IPTC or embedded metadata.`);
} catch (error) {
  console.error(`Privacy check failed: ${error.message}`);
  process.exitCode = 1;
}
