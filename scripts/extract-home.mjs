// One-time extraction of the data arrays embedded in the legacy Main.dc.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(here);
const src = fs.readFileSync(
  path.join(root, "initial/ALM-website-working-copy/pages/Main.dc.html"),
  "utf8",
);

const m = src.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/);
if (!m) throw new Error("script not found");
const code = m[1];

class DCLogic {
  constructor(p) {
    this.props = p || {};
    this.state = {};
  }
  setState() {}
}

const factory = new Function(
  "DCLogic",
  `${code}
  const __c = new Component({ accent: "#C2A36B" });
  __c.state = { cat: "all", open: -1, all: false, proj: 0, stage: "built", ba: 50, paused: false };
  const __v = __c.renderVals();
  return { PHOTOS, CATS, PROJECTS, services: __v.services, steps: __v.steps, reviews: __v.reviews, faqs: __v.faqs };
  `,
);

const data = factory(DCLogic);
fs.writeFileSync(
  path.join(root, "content/home.generated.json"),
  JSON.stringify(data, null, 2),
);
console.log(
  "photos", data.PHOTOS.length,
  "services", data.services.length,
  "steps", data.steps.length,
  "reviews", data.reviews.length,
  "faqs", data.faqs.length,
);
