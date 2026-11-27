// Schemas for everything under src/data/ and src/content/writing/.
// If a YAML file doesn't match its schema, `npm run build` stops and names the file and field.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each YAML file in src/data/ is its own collection with a single entry (id = file name).
const yamlFile = (name: string) => glob({ pattern: `${name}.yaml`, base: './src/data' });

// `[ANYTHING IN BRACKETS]`: a placeholder still waiting to be filled in.
const placeholder = z.string().regex(/^\[.+\]$/);

// 2026-11-12 (YAML reads it as a date) → "2026-11-12"
const day = z
  .union([z.date(), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)])
  .transform((v) => (typeof v === 'string' ? v : v.toISOString().slice(0, 10)))
  .pipe(z.iso.date());

// 2026-09 → "2026-09". A full date is accepted too and cut down to the month.
const month = z
  .union([z.date(), z.string().regex(/^\d{4}-(0[1-9]|1[0-2])(-\d{2})?$/)])
  .transform((v) => (typeof v === 'string' ? v : v.toISOString()).slice(0, 7));

// Paths are relative to src/content/photos/, e.g. "photos/lake.jpg".
const imagePath = z.string().regex(/\.(jpe?g|png|webp|avif|tiff?|heic)$/i, 'must be an image file in src/content/photos/');

const line = z.strictObject({ value: z.string(), note: z.string().default('') });

const link = z.strictObject({ label: z.string(), href: z.string() });

const site = defineCollection({
  loader: yamlFile('site'),
  schema: z.strictObject({
    description: z.string(),
    intro: z.string(),
    school: z.string(),
    portrait: z.strictObject({
      file: imagePath,
      alt: z.string().trim().min(1),
      place: z.string(),
      date: z.union([month, placeholder]),
    }),
    photosBlurb: z.string(),
    links: z.strictObject({
      email: z.string(),
      github: z.string(),
      linkedin: z.string(),
      alltrails: z.string().default(''),
      medium: z.string(),
    }),
    analyticsToken: z.string().default(''),
  }),
});

const currently = defineCollection({
  loader: yamlFile('currently'),
  schema: z.strictObject({
    updated: day,
    wearing: line,
    learning: line,
    reading: line,
    building: line,
  }),
});

const interests = defineCollection({
  loader: yamlFile('interests'),
  schema: z.array(
    z
      .strictObject({
        id: z.string(),
        label: z.string(),
        text: z.string(),
        thumb: imagePath.optional(),
        thumbAlt: z.string().trim().min(1).optional(),
        links: z.array(link).default([]),
        status: z.string().optional(),
        after: z.string().optional(),
      })
      .refine((i) => !i.thumb || i.thumbAlt, { message: 'thumb needs thumbAlt (alt text)' }),
  ),
});

// Trail names and stats only. `strictObject` makes the build fail on any extra field
// (gps, route, start time, people...), so nothing else can sneak onto the site.
const hikes = defineCollection({
  loader: yamlFile('hikes'),
  schema: z.array(
    z.strictObject({
      trail: z.string().min(1),
      date: day,
      miles: z.number().nonnegative(),
      elevationFt: z.number().int().nonnegative(),
      photo: imagePath.optional(),
    }),
  ),
});

// A plain list of dates. Keep this shape: a v2 automation will append to it.
const workouts = defineCollection({
  loader: yamlFile('workouts'),
  schema: z.array(day),
});

const guitar = defineCollection({
  loader: yamlFile('guitar'),
  schema: z.strictObject({
    song: z.string(),
    artist: z.string(),
    since: month,
    steps: z.array(z.strictObject({ label: z.string(), done: z.boolean() })),
    photo: imagePath,
    photoAlt: z.string().trim().min(1),
    // A video file in public/clips/, e.g. "/clips/superstition.mp4". null = show the photo.
    clip: z.string().regex(/^\/clips\/.+\.(mp4|webm)$/).nullable().default(null),
  }),
});

const photos = defineCollection({
  loader: yamlFile('photos'),
  schema: z.array(
    z.strictObject({
      file: imagePath,
      alt: z.string({ error: 'every photo needs alt text' }).trim().min(1, 'every photo needs alt text'),
      place: z.string(),
      date: z.union([month, placeholder]),
      note: z.string().default(''),
      featured: z.boolean().default(false),
    }),
  ).refine((items) => items.filter((item) => item.featured).length === 3, {
    message: 'Mark exactly three photos featured: true for the home page teaser',
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: day,
    description: z.string().optional(),
    // Posts stay hidden until this is set to false.
    draft: z.boolean().default(true),
  }),
});

export const collections = { site, currently, interests, hikes, workouts, guitar, photos, writing };
