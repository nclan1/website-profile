# Fill in before publishing

All bracketed values below are intentionally visible placeholders. Replace them with your own values; don't publish sample activity as real activity. Line numbers change as you edit, so fields identify each spot.

## Bracketed fields

- [ ] `src/data/site.yaml` → `portrait.alt`: `[DESCRIBE THE PORTRAIT]`.
- [ ] Same file → `portrait.place`: `[PLACE]`; `portrait.date`: `[YYYY-MM]`.
- [ ] Same file → `links.email`: `[EMAIL]`.
- [ ] Same file → `links.github`: `[GITHUB_PROFILE_URL]`.
- [ ] Same file → `links.linkedin`: `[LINKEDIN_URL]`.
- [ ] Same file → `links.alltrails`: `[ALLTRAILS_OR_STRAVA_PROFILE_URL]`, or `""` to hide it.
- [ ] Same file → `links.medium`: `[MEDIUM_URL]`.
- [ ] Same file → `analyticsToken`: `[CF_ANALYTICS_TOKEN]`, or leave it unfilled/empty to keep analytics off. This is a public site token, not an API key.
- [ ] `src/data/currently.yaml` → `reading.value`: `[BOOK TITLE]`; `reading.note`: `[AUTHOR]`.
- [ ] `src/data/interests.yaml` → software `text`: `[START MONTH YYYY]`; `thumbAlt`: `[DESCRIBE THE PHOTO]`.
- [ ] Same file → hiking `text`: `[N]` workouts per week.
- [ ] Same file → fragrance `thumbAlt`: `[DESCRIBE THE PHOTO]`.
- [ ] `src/data/guitar.yaml` → `photoAlt`: `[DESCRIBE THE PHOTO]`.
- [ ] `src/data/hikes.yaml` → all **four** `trail` fields: `[TRAIL NAME]`. Replace each sample date, mileage and gain too, or remove the entries. Empty list: `[]`.
- [ ] `src/data/photos.yaml` → all **eight** entries: `alt` `[REQUIRED: describe the photo]`, `place` `[PLACE]`, `date` `[YYYY-MM]`.

Bracketed text in README examples is instructional, not additional site content. `[ANYTHING IN BRACKETS]` in the schema comment describes placeholders, not a field to fill.

## Draft prose marked NOLAN: rewrite

- [ ] `src/data/site.yaml`: `description` (search/link-preview sentence), `intro`, `photosBlurb`.
- [ ] `src/data/interests.yaml`: all four `text` paragraphs and the fragrance `after` line.
- [ ] `src/content/writing/example-post.md`: replace/delete the example title, description and whole body. Keep `draft: true` until it is a real post.

## Assets and sample activity

- [ ] Replace `src/content/photos/portrait.jpg`.
- [ ] Replace `src/content/photos/interests/software.jpg` and `interests/fragrance.jpg`.
- [ ] Replace `src/content/photos/guitar/guitar.jpg`.
- [ ] Replace `src/content/photos/photos/01.jpg` through `08.jpg` (or update filenames in YAML).
- [ ] Keep three gallery entries featured; verify the gallery order and captions.
- [ ] Replace the sample list in `src/data/workouts.yaml` with real dates, or `[]`. The strip will hide when no date is recent; this is intentional.
- [ ] Confirm the real facts supplied in the brief are still current: school, fragrance, guitar song/progress, employer/title (once only), and FragAggra links.
- [ ] Check the visible photo content as well as metadata. Original files can contain private metadata in Git even though the deployed output cannot.

The site intentionally contains no guessed email address, social profile, hometown, workplace details, photo location, or portrait subject. No deployment credentials are needed in content files.
