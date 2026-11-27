# chanrithya.com

Nolan Ngim's personal site. Astro, static HTML, plain CSS, local fonts. No server, database, contact form, or framework running in the browser.

**Not published yet.** Before publishing, work through [PLACEHOLDERS.md](PLACEHOLDERS.md). The grey photos, bracketed text, hike statistics, and workout dates are samples, not a record of Nolan's activity. Unfilled profile links are visible text instead of broken links.

## Run it locally

1. Install [Node.js 24 LTS](https://nodejs.org/) (npm comes with it). `.node-version` selects Node 24 on hosts that support it.
2. Download/clone this repository and open a terminal in its folder.
3. Run `npm install`, then `npm run dev`.
4. Open the local address printed in the terminal. Edit a file and save; the browser updates.
5. Stop the server with Ctrl+C.

Before publishing, run `npm run build`. This runs type/schema checks, generates the site into `dist/`, then checks **every output image** for EXIF/GPS and other embedded metadata. A failed check stops deployment. `npm run preview` serves that finished build locally. Do not edit `dist/`—it is replaced on every build.

Only the packages already in `package.json` are needed. `package-lock.json` pins installed versions; Cloudflare installs them automatically. `npm ci` is the reproducible alternative to `npm install`.

## Where things live

- `src/data/*.yaml`: the content you update; validated by `src/content.config.ts`.
- `src/content/photos/`: original images, never served directly. Astro's sharp pipeline produces metadata-free AVIF/WebP, responsive sizes, and explicit dimensions.
- `src/content/writing/`: Markdown posts. Drafts generate no pages.
- `src/components/`, `src/layouts/`, `src/pages/`: HTML templates.
- `src/styles/tokens.css`: light/dark colors. `base.css`: layout, typography, motion.
- `scripts/check-exif.mjs`: post-build privacy gate. `npm run check-exif` can rerun it.
- `public/`: files copied unchanged; **never put original photographs here**.
- `wrangler.jsonc`: Cloudflare static-asset configuration; no Worker server code.

The four tiny browser behaviors are the theme toggle, New Hampshire clock, weekly workout strip, and the photo-page scroll reveal specifically requested in the brief. The theme initialization runs in the head before paint. Everything else is static; no JavaScript framework or hydration runtime ships. With JavaScript off, the system theme and all content remain usable; the clock, theme controls, and week strip are hidden. Reduced motion disables all animation.

Fonts are local @fontsource Inter Tight and JetBrains Mono. The 696-byte arrows-only JetBrains Mono subset comes from [JetBrains Mono 2.304](https://github.com/JetBrains/JetBrainsMono/releases/tag/v2.304); its SIL Open Font License is next to it in `src/assets/fonts/`. No Google Fonts requests.

## Update the site

YAML uses indentation (spaces, not tabs). Keep quotes around text containing `:` or brackets. Dates use `YYYY-MM-DD`; month-only dates use `YYYY-MM`. After each edit, run `npm run build` and read any error before pushing to GitHub.

### Change “currently”

Open `src/data/currently.yaml`. Edit each `value` and optional `note`; `note: ""` removes the em dash and note. Set `updated` to the date you edited it. Old entries remain visible even after 60 days. There is no stale-content warning.

### Log a hike

Append to `src/data/hikes.yaml`:

```yaml
- trail: "[TRAIL NAME]"
  date: 2026-11-12
  miles: 6.4
  elevationFt: 2100
```

Replace the example with your actual date/stats. Order doesn't matter: the three most recent hikes appear newest first. The total sums **all** entries in the current New Hampshire calendar year at build time, not just the three displayed. Rebuild at the new year to roll it over.

An optional `photo: hikes/filename.jpg` may refer to a file in `src/content/photos/`; it is reserved for later and is not displayed. Don't add GPS, routes, companions, start times, or maps. The schema rejects extra fields.

### Log a workout day

Append one line to `src/data/workouts.yaml`, for example `- 2026-11-12`. Use the New Hampshire calendar date. Leave it a plain list; no objects or timestamps. Duplicates do not fill extra squares.

Each build embeds only dates from today and the previous 20 days. The browser determines Monday–Sunday in `America/New_York`, even if the visitor is elsewhere. It hides the strip when the last workout is **14 calendar days old** (today through 13 days ago counts as recent). It also rechecks open tabs after sleep and midnight. Future dates are not displayed. Logging a new date still requires a build/deploy; merely refreshing can't obtain unbuilt data.

### Update guitar progress

Open `src/data/guitar.yaml`. Change each step's `done` between `true` and `false`. Edit `song`, `artist`, `since`, and step labels when changing songs; also update the guitar paragraph in `src/data/interests.yaml` and the learning line in `currently.yaml`.

Leave `clip: null` for now. Later, add your own video at `public/clips/name.mp4` and set `clip: /clips/name.mp4`. The `photo` becomes its optimized poster; the video uses controls, starts muted, never autoplays, and uses `preload="none"`. **Remove video location metadata before committing**—the image privacy check does not inspect videos. Don't include tabs, lyrics, sheet music, or recordings you don't have rights to publish.

### Add or replace a photo

1. Put the original JPG/PNG/WebP/AVIF in `src/content/photos/photos/`. Use a simple lowercase filename. Never put it in `public/`.
2. Add an entry to `src/data/photos.yaml` (or edit an existing one):

   ```yaml
   - file: photos/my-photo.jpg
     alt: "[REQUIRED: describe the photo]"
     place: "[PLACE]"
     date: 2026-09
     note: ""
     featured: true
   ```

3. Replace the brackets. Alt text should describe what a person sees, not say “photo of.” Missing or empty `alt` stops the build. `note` is optional.
4. Keep three entries `featured: true`; they appear on home in file order. The count and the gallery update automatically. Gallery order is YAML order; portrait images use 72% width and retain their true ratio.
5. Run `npm run build`. The image pipeline strips metadata; the output checker is an extra guard. Do not disable it to deploy a failing image.

For the intro portrait, edit `portrait` in `src/data/site.yaml`. For software/fragrance thumbnails, edit `thumb` and `thumbAlt` in `interests.yaml`. The guitar thumbnail is in `guitar.yaml`. All paths are relative to `src/content/photos/`.

`npm run placeholders` creates missing neutral grey seed files only; it never overwrites an existing file. Do not rerun it after intentionally deleting sample photos.

**Original-photo privacy:** originals can retain metadata in the Git repository even though the public site doesn't serve them. Use a private GitHub repository or strip metadata locally before committing if those originals must not be public. Inspect the visible photo itself for addresses/signs; stripping metadata cannot remove visible information.

### Publish the first post

Edit `src/content/writing/example-post.md` or create another `.md` file there. Keep frontmatter with `title`, `date`, `description`, and `draft`. Write the body below the second `---`.

Set `draft: false` only when ready. On the next build, `/writing`, `/writing/the-file-name`, the nav link, and sitemap entries appear automatically. While all posts are drafts, none of those routes or links exist. Setting the last published post back to `draft: true` removes them again. Delete or keep the example as a draft. The existing Medium footer link is independent.

Use ordinary Markdown, not embeds, raw scripts, or unprocessed external images. Keep any photographs in the image pipeline above. For external links, use an HTML anchor with `rel="noopener"`, as shown in the example post.

### Change contact links or prose

Edit `src/data/site.yaml`. Email is the address only, without `mailto:`. Profile fields take full `https://` URLs. Set `alltrails: ""` to hide it. Bracketed values remain visibly unfilled and cannot navigate. Draft prose is marked `NOLAN: rewrite`; see the complete checklist in `PLACEHOLDERS.md`.

## Deploy to Cloudflare (Free plan)

Cloudflare [recommends Workers for new projects](https://developers.cloudflare.com/pages/). This fully static site needs **no Astro Cloudflare adapter**, database, paid Worker plan, or server. Static asset requests are free; Workers Builds has a free build-minute allowance. Avoid turning on paid add-ons.

### 1. Put the repository on GitHub

Create a GitHub repository and push this project's files to its `main` branch. A private repository is fine. Include `package-lock.json` and `wrangler.jsonc`, not `node_modules/`, `dist/`, or secrets. This step and all account/DNS changes below are manual; building in this workspace does not publish the site.

### 2. Connect Cloudflare to GitHub

1. Sign in at [dash.cloudflare.com](https://dash.cloudflare.com/).
2. Open **Compute → Workers & Pages → Create application**. Choose **GitHub / Import a repository**.
3. Authorize Cloudflare for this repository, then select it.
4. Set the Worker/project name to **chanrithya**, matching `name` in `wrangler.jsonc`.
5. Set **Build command** to `npm run build`. Do not use only `astro build`, which would skip the privacy check.
6. Set **Deploy command** to `npx wrangler deploy`.
7. Leave **Root directory** at the repository root (not `dist`). `wrangler.jsonc` already selects `./dist` as the asset directory.
8. Choose **Save and Deploy**. Wait for the build and deployment to succeed. Open its `workers.dev` URL and check home, photos, and an unknown URL (the last should say “Nothing here.”).
9. Under the Worker's **Settings → Build → Branch control**, explicitly select **main** as the production branch. Disable **Enable Preview Builds** if you only want main deployments. Dashboard versions may label this section **Builds**.
10. `.node-version` requests Node 24. If the dashboard needs an explicit override, add `NODE_VERSION=24` under **Settings → Build → Build Variables and Secrets**.

After that, every push to `main` builds and deploys automatically. A schema/privacy failure leaves the previous deployment running. Read the build logs to find the named file and fix it; don't bypass the check. `npm run deploy` is available for an intentional manual deployment but is not needed for normal GitHub updates.

Sources: [Astro static sites](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/#if-you-have-a-static-site), [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/), [build configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/), [Node versions](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/).

### 3. Add the domain—protect FragAggra first

1. At your **current DNS provider**, export or screenshot **all** records for `chanrithya.com`: apex, `www`, `fragaggra`, mail (MX), TXT verification/SPF/DKIM/DMARC, and any others. Spaceship is the registrar, but DNS may be hosted elsewhere; check the current nameservers.
2. In Cloudflare, choose **Domains → Onboard a domain** (some dashboard versions say **Add a domain**). Enter `chanrithya.com`, not the subdomain. Use the quick DNS scan, continue, and select **Free**.
3. Review the imported records under **DNS → Records**. The scan can miss custom subdomains.
4. **STOP before changing nameservers: confirm `fragaggra.chanrithya.com` exists in Cloudflare with the same type and target as its current DNS record.** For a missing record, select **Add record**, choose its existing type (CNAME/A/AAAA), enter name `fragaggra`, paste its existing hostname/IP, and **Save**. Also copy any related TXT verification or delegated NS records required by that project's host. Never guess the target or point it at this new personal-site Worker.
5. Preserve the hosting provider's proxy requirements. Usually **DNS only** avoids introducing a new HTTP proxy during migration, but follow the existing project's host instructions. Preserve all mail and unrelated records too. Do not delete or redeploy the FragAggra project.
6. Continue to Cloudflare's nameserver instructions. Copy the **two assigned nameservers** exactly; they are also on the domain's **Overview** page. Don't copy someone else's example nameservers.

Sources: [add a domain](https://developers.cloudflare.com/fundamentals/manage-domains/add-site/), [scan limitations](https://developers.cloudflare.com/dns/zone-setups/reference/dns-quick-scan/), [create DNS records](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/).

### 4. Change nameservers at Spaceship

1. If existing **DNSSEC** is enabled, disable it at the registrar first; stale DS records can make the domain unreachable. Spaceship exposes DNSSEC in **Advanced DNS**. Wait until the old DS record is removed before proceeding.
2. In Spaceship, open **Advanced DNS**, select `chanrithya.com`, and under **Nameservers** select **Change**.
3. Select **Custom nameservers**. Replace the old nameservers with the two Cloudflare assigned. Select **Save nameserver settings**; confirm **Yes, change to Custom DNS** if asked.
4. Return to Cloudflare and complete/check activation. Changes can take up to 48 hours. Keep the old host and its DNS configuration operating during propagation.
5. Once Cloudflare says **Active**, verify FragAggra still opens and its DNS resolves to the intended destination. If not, correct the copied record immediately; don't change the other project's application. You may re-enable DNSSEC afterward using Cloudflare's **new** DS details at Spaceship.

Sources: [Spaceship custom nameservers](https://www.spaceship.com/knowledgebase/connect-domain-custom-nameservers/), [Cloudflare nameserver/DNSSEC setup](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/).

### 5. Attach the apex and redirect www

1. **Workers & Pages → chanrithya → Settings → Domains & Routes → Add → Custom Domain**.
2. Enter `chanrithya.com` and select **Add Custom Domain**. Cloudflare creates its DNS record and certificate. If an existing apex record conflicts, review and replace only that personal-site apex record; leave `fragaggra` alone.
3. Under the domain's **DNS → Records**, add an **AAAA** record: name `www`, IPv6 address `100::`, **Proxied** (orange cloud). If `www` already exists, replace only that record. The reserved address is a placeholder for Cloudflare's redirect, not an origin server.
4. Open **Rules → Overview → Create rule → Redirect Rule**. Use the **Redirect from WWW to root** template if offered, or choose **Wildcard pattern** and enter:
   - Request URL: `https://www.chanrithya.com/*`
   - Target URL: `https://chanrithya.com/${1}`
   - Status: **301**
   - **Preserve query string**: enabled
5. Select **Deploy**. Test `https://www.chanrithya.com/photos?test=1`; it should become `https://chanrithya.com/photos?test=1`.

Sources: [Worker custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), [WWW redirect](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/), [originless DNS](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/#originless-setups).

### 6. Confirm HTTPS without changing the other project

1. **SSL/TLS → Edge Certificates**: wait until an **Active** certificate covers the apex and `www`. Provisioning can take 15 minutes to 24 hours. Workers Custom Domains provision certificates automatically.
2. **SSL/TLS → Overview**: leave the working **Automatic SSL/TLS** setting; do not turn encryption off or switch to Flexible. This Worker has no separate origin server. Review other proxied hosts before changing any zone-wide SSL mode.
3. Turn on **Always Use HTTPS** under **Edge Certificates** only after checking that every other proxied subdomain, including FragAggra if proxied, supports HTTPS. This setting is zone-wide. If that is unsafe, create a separate Redirect Rule scoped to `http://chanrithya.com/*` → `https://chanrithya.com/${1}` and another scoped to `http://www.chanrithya.com/*` → `https://chanrithya.com/${1}`, each 301 with query preservation, instead.
4. Open HTTP and HTTPS versions of the apex and `www`. All should finish at `https://chanrithya.com`, with no certificate warning. Check `/photos`, a missing path, and FragAggra again.

Sources: [SSL modes](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/), [Universal SSL](https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/enable-universal-ssl/), [Always Use HTTPS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/).

### 7. Turn on Web Analytics

1. Cloudflare dashboard → **Web Analytics → Add a site**, choose the hostname, then **Done**.
2. Open **Manage site**, choose **Enable with JS Snippet installation**. Use manual installation for this repository; do not also enable automatic injection, which may affect other proxied subdomains.
3. Copy only the `token` value from the snippet's `data-cf-beacon` JSON into `analyticsToken` in `src/data/site.yaml`.
4. Push to `main`. The shared layout adds the Cloudflare beacon only for a real 32-character hexadecimal token; the placeholder loads nothing. Check Web Analytics after visiting the live site. Ad blockers can suppress analytics.

The beacon is the only optional third-party script. No cookies/banner or other tracking is added. Restrict analytics rules to this hostname if you do not want to include FragAggra. Do not paste a Cloudflare account API key here; the site analytics token is public, not an API credential.

Sources: [analytics installation](https://developers.cloudflare.com/web-analytics/get-started/), [analytics rules](https://developers.cloudflare.com/web-analytics/configuration-options/rules/).

## Later (not implemented)

- **Workout automation:** an iOS Health export app could POST to a separate authenticated Worker, validate the data, and append only New Hampshire ISO dates to `workouts.yaml` through GitHub. A push rebuilds the site; the front end stays unchanged. A future KV-backed build loader can emit the same list. No receiver, credentials, Health data upload, automation, or KV store is present now.
- **Spotify listening line:** add a data field and server-side refresh/build integration later; never ship refresh tokens to the browser. The original brief anticipates Premium and a roughly six-month reconnect reminder; verify the current API/account requirements and token rules before implementing rather than assuming a fixed expiry. Nothing connects to Spotify now.
- **Guitar clip:** the nullable `clip` field and native video branch are ready for your own recording. No sample video or third-party embed ships.

## Checks before a real launch

Run `npm run build`, replace all placeholders/sample activity, and test both themes, a phone-width viewport, keyboard navigation, reduced motion, and JavaScript disabled. Run a mobile Lighthouse audit on home and photos after adding real images and after analytics is enabled; large originals produce larger optimized files than the grey samples. Verify that draft-only `/writing` is a genuine 404, not a single-page-app fallback. Cloudflare's `not_found_handling: "404-page"` uses `dist/404.html`.

`public/_headers` is honored by [Workers static assets](https://developers.cloudflare.com/workers/static-assets/headers/). The sitemap entry point is `/sitemap.xml`, pointing to Astro's generated `/sitemap-0.xml`. No DNS, GitHub, or Cloudflare account changes are made by `npm run build`.
