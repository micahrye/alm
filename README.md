# Advanced Landscape Management Incorporated — website

A statically exported Next.js site for Advanced Landscape Management Incorporated.
Pages are pre-rendered at build time and served from Netlify's CDN. The only
server-side piece is one Netlify Function that delivers consultation requests to
the office's Zapier/Jobber webhook.

The legacy site in `initial/` is read-only source material. Nothing in this build
modifies it.

## Stack

- Next.js 16 (App Router) with `output: "export"`
- React 19, TypeScript
- Tailwind CSS v4
- shadcn/ui primitives on Radix
- `next/font` for Cormorant Garamond + Inter
- `sharp` and `ffmpeg-static` for the build-time media pipeline
- Netlify static hosting + one Functions 2.0 endpoint

## Commands

```bash
npm install
npm run dev        # local dev server
npm run build      # static export to out/
npm run media      # regenerate public/media + content/media.json
npm run qa         # Playwright smoke test against a running static server
npm run extract    # re-extract legacy page data (one-time migration helper)
```

`npm run build` runs `prepare-media.mjs --check` first. If every referenced asset
already has a manifest entry and generated file, the media step is skipped. After
adding new source images or videos, run `npm run media`.

## Content

- `content/site.ts` — business facts, navigation, services, crew, reviews, FAQs,
  gallery metadata, home image IDs.
- `content/projects.generated.json` — extracted project content, checked in and
  editable.
- `content/home.generated.json` — extracted home-page arrays (services, steps,
  reviews, FAQs, gallery photos).
- `content/media.json` — generated media manifest. Do not edit by hand.
- `app/` — routes.
- `components/` — site components and `components/ui/` shadcn primitives.

Images and video are referenced by their legacy blob ID, e.g.
`19585c585ff09d557a7759975931d9dd`. `lib/media.ts` and
`lib/image-loader.ts` map that ID to the pre-generated WebP variants. Keep the ID
when moving content around; change the copy, not the asset key.

## Media pipeline

Source assets live in `ALM-website-working-copy/site/out/assets/`. The script
looks for that folder at `initial/` inside the project, then `../initial/` beside
it, and honors `ALM_LEGACY_DIR` as an override. Assets are never copied
wholesale. `scripts/prepare-media.mjs`:

1. Scans legacy pages, generated content, and app/component code for asset IDs.
2. Writes `public/media/<id>-400.webp`, `-800.webp`, `-1600.webp` (capped at the
   original width) plus a 24 px blur placeholder.
3. Compresses each referenced MP4 to 720p H.264 (no audio) and writes a WebP
   poster from the legacy poster image or the first frame.
4. Writes `content/media.json` with dimensions, aspect ratios and available
   widths.

The custom `next/image` loader picks the smallest available variant at or above
the requested width. No Netlify Image CDN or on-demand transform is required.

If the legacy folder is absent (e.g. a fresh clone that only ships committed
media), `npm run build` still succeeds: the `--check` step validates the
committed `content/media.json` + `public/media` and skips regeneration. A full
`npm run media` without the legacy folder exits with a clear error instead of
emptying the manifest.

## Form

`components/inquiry-form.tsx` posts `FormData` to `/api/inquiry`.
`netlify/functions/inquiry.mjs` wraps `lib/inquiry-handler.mjs`, which:

- validates required fields and lengths,
- checks the honeypot,
- verifies Cloudflare Turnstile when `TURNSTILE_SECRET` is set,
- refuses to deliver leads outside `CONTEXT=production` (deploy previews and
  branch deploys validate the form but do not create Jobber records),
- forwards the lead to `LEAD_WEBHOOK_URL` and only returns success if the webhook
  accepts it.

Environment variables in Netlify:

| Variable | Required | Purpose |
| --- | --- | --- |
| `LEAD_WEBHOOK_URL` | yes | Zapier Catch Hook that creates the Jobber request |
| `TURNSTILE_SECRET` | optional | Server-side Turnstile verification |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | optional | Public Turnstile widget key, inlined at build |
| `ALLOW_PREVIEW_LEADS` | no | Set `true` only for an intentional preview test |

Attachments are intentionally not accepted at launch: the legacy handler only
recorded filenames, and Netlify Functions have a small request limit. Ask clients
to email photos or plans instead.

## Deploy

1. Push the repository to GitHub/GitLab.
2. Connect it in Netlify. `netlify.toml` supplies the build command (`npm run
   build`), publish directory (`out`), Node version and function directory.
3. `NETLIFY_NEXT_PLUGIN_SKIP=true` keeps Netlify from applying the Next adapter;
   this is a plain static export.
4. Set the environment variables above for the production context.
5. Point `www.advancedlandscape.com` at Netlify and redirect the apex to `www`.
6. Confirm deploy previews are `noindex`ed (Next adds `noindex` to previews via
   Netlify's `X-Robots-Tag`; verify after the first deploy).

Netlify owns redirects, headers, 404 handling and TLS. Do not add
`public/_redirects` or `public/_headers`; `netlify.toml` is the single source.

## Client rules

- Full legal name: **Advanced Landscape Management Incorporated**.
- Owner: Mike Hebdon. Phone: 760-751-1435. Email: info@advancedlandscape.com.
- Do not invent facts, reviews, ratings or project numbers. Keep prices and
  timelines to the figures already approved in the legacy copy.
- Do not publish private street addresses of clients. Project pages use the
  neighborhood or city only.
- Do not send names, emails, phones, property addresses or form contents to
  analytics.
- Do not send test inquiries to Jobber without Mike's approval. Preview contexts
  are blocked by default.
- No stock photography. Every image and video comes from the legacy asset set.
