import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
export const GET: APIRoute = async () => new Response(new Uint8Array(
  await sharp(await readFile('public/favicon.svg')).resize(32, 32).png().toBuffer(),
), { headers: { 'Content-Type': 'image/png' } });
