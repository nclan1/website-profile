import { getCollection, getEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

export const site = (await getEntry('site', 'site'))!.data;
export const photos = (await getEntry('photos', 'photos'))!.data;
export const posts = (await getCollection('writing', ({ data }) => !data.draft))
  .sort((a, b) => b.data.date.localeCompare(a.data.date));

const images = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/photos/**/*.{jpg,jpeg,png,webp,avif,tif,tiff,heic}', { eager: true },
);
export function image(file: string): ImageMetadata {
  const source = images[`/src/content/photos/${file}`]?.default;
  if (!source) throw new Error(`Missing image: src/content/photos/${file}`);
  return source;
}

export function dateLabel(value: string, withDay = false) {
  if (value.startsWith('[')) return value;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', year: 'numeric', ...(withDay ? { day: 'numeric' } as const : {}), timeZone: 'UTC',
  }).format(new Date(`${value.length === 7 ? value + '-01' : value}T12:00:00Z`)).toLowerCase();
}
export function nyDay(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(now);
}
