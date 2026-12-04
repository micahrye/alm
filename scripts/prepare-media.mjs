// Build-time media pipeline.
//
// Reads the legacy source assets (never modifying them), emits responsive WebP
// variants and compressed MP4s into public/media, and writes content/media.json
// with intrinsic dimensions, blur placeholders and available widths.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import sharp from "sharp";
import ffmpeg from "ffmpeg-static";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(here);

// The legacy source tree may live inside the project (initial/) or beside it
// (../initial/). ALM_LEGACY_DIR overrides both. When it is absent entirely we
// can still validate committed media in --check mode, but cannot regenerate.
const legacyCandidates = [
  process.env.ALM_LEGACY_DIR,
  path.join(root, "initial/ALM-website-working-copy"),
  path.join(root, "../initial/ALM-website-working-copy"),
].filter(Boolean);
const legacy =
  legacyCandidates.find((p) => fs.existsSync(path.join(p, "site/out/assets"))) ??
  null;
const assets = legacy ? path.join(legacy, "site/out/assets") : null;
const pagesDir = legacy ? path.join(legacy, "pages") : null;
const outDir = path.join(root, "public/media");
const manifestPath = path.join(root, "content/media.json");

const WIDTHS = [400, 800, 1600];

const ids = new Set();
const posterIds = new Set();
const videoPosters = new Map();

function collect(text) {
  for (const m of text.matchAll(/\/_blob\/([0-9a-f]{32})/g)) ids.add(m[1]);
  for (const m of text.matchAll(
    /<video\b[^>]*poster="\/_blob\/([0-9a-f]{32})"[^>]*>[\s\S]*?<source[^>]*src="\/_blob\/([0-9a-f]{32})"/g,
  )) {
    videoPosters.set(m[2], m[1]);
    posterIds.add(m[1]);
  }
}

function collectBareIds(text) {
  for (const m of text.matchAll(/\b([0-9a-f]{32})\b/g)) ids.add(m[1]);
}

if (pagesDir && fs.existsSync(pagesDir)) {
  for (const file of fs.readdirSync(pagesDir)) {
    if (file.endsWith(".dc.html")) {
      collect(fs.readFileSync(path.join(pagesDir, file), "utf8"));
    }
  }
}
for (const file of ["home.generated.json", "projects.generated.json"]) {
  const p = path.join(root, "content", file);
  if (fs.existsSync(p)) collect(fs.readFileSync(p, "utf8"));
}
// App code and content/site.ts reference assets by bare 32-hex ID rather than
// /_blob/ URLs. Scanning them keeps the referenced-id set complete even when
// the legacy pages are not available.
for (const dir of ["app", "components", "content"]) {
  const base = path.join(root, dir);
  if (!fs.existsSync(base)) continue;
  const walk = (d) => {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, entry.name);
      if (entry.isDirectory()) walk(p);
      else if (/\.(tsx?|json)$/.test(entry.name)) {
        collectBareIds(fs.readFileSync(p, "utf8"));
      }
    }
  };
  walk(base);
}
for (const file of ["home.generated.json", "projects.generated.json"]) {
  const p = path.join(root, "content", file);
  if (!fs.existsSync(p)) continue;
  const walk = (v) => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (v && typeof v === "object") {
      for (const [k, val] of Object.entries(v)) {
        if (k === "posterId" && typeof val === "string") posterIds.add(val);
        else walk(val);
      }
    }
  };
  walk(JSON.parse(fs.readFileSync(p, "utf8")));
}
posterIds.forEach((id) => ids.add(id));

const checkOnly = process.argv.includes("--check");
if (checkOnly && fs.existsSync(manifestPath)) {
  const existing = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const missing = [...ids].filter((id) => {
    const entry = existing[id];
    if (!entry) return true;
    if (entry.type === "video") return !fs.existsSync(path.join(outDir, `${id}.mp4`));
    const width = entry.widths?.[0];
    return width ? !fs.existsSync(path.join(outDir, `${id}-${width}.webp`)) : true;
  });
  if (missing.length === 0) {
    console.log(`media: up to date (${Object.keys(existing).length} entries)`);
    process.exit(0);
  }
  console.log(`media: ${missing.length} new or missing entries; rebuilding`);
}

if (!legacy) {
  console.error(
    "media: legacy source assets not found. Looked in:\n  " +
      legacyCandidates.join("\n  ") +
      "\nSet ALM_LEGACY_DIR to the ALM-website-working-copy folder to regenerate media.",
  );
  process.exit(1);
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

function sourceFor(id) {
  if (!assets) return null;
  for (const ext of [".jpg", ".jpeg", ".png", ".mp4"]) {
    const p = path.join(assets, id + ext);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

const manifest = {};
let imageCount = 0;
let videoCount = 0;

async function processImage(id) {
  const src = sourceFor(id);
  if (!src || src.endsWith(".mp4")) return;
  const image = sharp(src);
  const meta = await image.metadata();
  if (!meta.width || !meta.height) return;
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, meta.width)))].sort(
    (a, b) => a - b,
  );
  for (const w of widths) {
    await sharp(src)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(path.join(outDir, `${id}-${w}.webp`));
  }
  const blur = await sharp(src)
    .rotate()
    .resize({ width: 24 })
    .webp({ quality: 45 })
    .toBuffer();
  manifest[id] = {
    type: "image",
    width: meta.width,
    height: meta.height,
    aspect: meta.width / meta.height,
    widths,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
  };
  imageCount++;
}

async function processVideo(id) {
  const src = path.join(assets, id + ".mp4");
  if (!fs.existsSync(src)) return;
  const dest = path.join(outDir, `${id}.mp4`);
  try {
    execFileSync(ffmpeg, [
      "-y",
      "-i", src,
      "-vf", "scale='min(1280,iw)':-2",
      "-c:v", "libx264",
      "-preset", "medium",
      "-crf", "30",
      "-pix_fmt", "yuv420p",
      "-movflags", "+faststart",
      "-an",
      dest,
    ], { stdio: "ignore" });
  } catch (err) {
    console.warn("ffmpeg failed for", id, err.message);
    fs.copyFileSync(src, dest);
  }

  // Poster: prefer the poster the legacy page paired with this video.
  const legacyPosterId = videoPosters.get(id);
  let posterSrc = legacyPosterId ? sourceFor(legacyPosterId) : null;
  if (!posterSrc) {
    const frame = path.join(outDir, `${id}-frame.jpg`);
    try {
      execFileSync(ffmpeg, [
        "-y",
        "-ss", "1",
        "-i", src,
        "-frames:v", "1",
        "-vf", "scale=1600:-2",
        frame,
      ], { stdio: "ignore" });
      posterSrc = frame;
    } catch {
      /* ignore */
    }
  }

  const meta = await sharp(posterSrc ?? src).metadata().catch(() => ({}));
  const pw = meta.width ?? 1280;
  const ph = meta.height ?? 720;
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, pw)))].sort(
    (a, b) => a - b,
  );
  if (posterSrc) {
    for (const w of widths) {
      await sharp(posterSrc)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 80, effort: 5 })
        .toFile(path.join(outDir, `${id}-poster-${w}.webp`));
    }
    const blur = await sharp(posterSrc)
      .resize({ width: 24 })
      .webp({ quality: 45 })
      .toBuffer();
    manifest[`${id}-poster`] = {
      type: "image",
      width: pw,
      height: ph,
      aspect: pw / ph,
      widths,
      blur: `data:image/webp;base64,${blur.toString("base64")}`,
    };
    if (posterSrc.endsWith("-frame.jpg")) fs.rmSync(posterSrc, { force: true });
  }

  manifest[id] = {
    type: "video",
    width: pw,
    height: ph,
    aspect: pw / ph,
    src: `/media/${id}.mp4`,
    posterId: `${id}-poster`,
  };
  videoCount++;
}

const queue = [...ids];
const workers = Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const id = queue.shift();
    if (!id) break;
    const src = sourceFor(id);
    if (!src) continue;
    if (src.endsWith(".mp4")) await processVideo(id);
    else await processImage(id);
  }
});
await Promise.all(workers);

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

const bytes = fs
  .readdirSync(outDir)
  .reduce((n, f) => n + fs.statSync(path.join(outDir, f)).size, 0);
console.log(
  `media: ${imageCount} images, ${videoCount} videos, ${(bytes / 1e6).toFixed(1)} MB`,
);
