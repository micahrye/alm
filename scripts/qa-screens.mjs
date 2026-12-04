import { chromium } from "playwright";
import fs from "node:fs";

const base = "http://localhost:4173";
const pages = [
  ["home", "/"],
  ["projects", "/projects/"],
  ["walton", "/projects/walton-escondido/"],
  ["spala", "/projects/spala-escondido/"],
  ["services", "/services/"],
  ["service-design", "/services/landscape-design/"],
  ["process", "/process/"],
  ["about", "/about/"],
  ["design-center", "/design-center/"],
  ["gallery", "/gallery/"],
  ["reviews", "/reviews/"],
  ["faq", "/faq/"],
  ["contact", "/contact/"],
  ["privacy", "/privacy/"],
  ["404", "/this-does-not-exist/"],
];

const browser = await chromium.launch();
fs.mkdirSync("tmp-shots", { recursive: true });

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 300));
    window.scrollTo(0, 0);
  });
}

for (const [name, path] of pages) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  const failed = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  page.on("response", (res) => {
    if (res.status() >= 400) failed.push(`${res.status()} ${res.url()}`);
  });
  const res = await page.goto(base + path, { waitUntil: "networkidle" });
  await scrollThrough(page);
  const info = await page.evaluate(() => {
    const doc = document.documentElement;
    return {
      title: document.title,
      h1: document.querySelector("h1")?.textContent?.trim(),
      height: doc.scrollHeight,
      width: doc.scrollWidth,
      clientWidth: doc.clientWidth,
      imgs: [...document.images].map((i) => ({
        src: i.currentSrc || i.src,
        ok: i.complete && i.naturalWidth > 0,
      })),
    };
  });
  const broken = info.imgs.filter((i) => !i.ok);
  console.log(
    name.padEnd(14),
    String(res?.status()).padEnd(3),
    `h=${info.height}`.padEnd(8),
    `overflow=${info.width - info.clientWidth}`.padEnd(12),
    `brokenImgs=${broken.length}`,
    broken.length ? JSON.stringify(broken.slice(0, 3)) : "",
    errors.length ? `errors=${JSON.stringify(errors.slice(0, 2))}` : "",
    failed.length ? `failed=${JSON.stringify([...new Set(failed)].slice(0, 3))}` : "",
  );
  if (["home", "walton", "contact", "design-center", "gallery", "projects"].includes(name)) {
    await page.screenshot({ path: `tmp-shots/${name}.png`, fullPage: true });
  }
  await page.close();
}

// Mobile home + contact + gallery
for (const [name, path] of [
  ["home", "/"],
  ["contact", "/contact/"],
  ["gallery", "/gallery/"],
]) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  await page.goto(base + path, { waitUntil: "networkidle" });
  const info = await page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }));
  console.log(`mobile ${name}`.padEnd(18), `h=${info.height}`, `overflow=${info.overflow}`);
  await page.screenshot({ path: `tmp-shots/mobile-${name}.png`, fullPage: true });
  await page.close();
}

await browser.close();
