import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import satori from 'satori';
import sharp from 'sharp';

export const GET: APIRoute = async () => {
  const svg = await satori({ type: 'div', props: {
    style: { width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 90, background: '#E9E7E3', color: '#1A1A19', fontFamily: 'Inter Tight' },
    children: [
      { type: 'div', props: { style: { width: 20, height: 20, background: '#FF4F00', marginBottom: 36 } } },
      { type: 'div', props: { style: { fontSize: 72, fontWeight: 500 }, children: 'Nolan Ngim' } },
      { type: 'div', props: { style: { marginTop: 24, fontSize: 24, fontFamily: 'JetBrains Mono', color: '#55534F' }, children: 'software engineer · new hampshire' } },
    ],
  } }, { width: 1200, height: 630, fonts: [
    { name: 'Inter Tight', data: await readFile('node_modules/@fontsource/inter-tight/files/inter-tight-latin-500-normal.woff'), weight: 500 },
    { name: 'JetBrains Mono', data: await readFile('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff'), weight: 400 },
  ] });
  return new Response(new Uint8Array(await sharp(Buffer.from(svg)).png().toBuffer()), { headers: { 'Content-Type': 'image/png' } });
};
