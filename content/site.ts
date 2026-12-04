import home from "@/content/home.generated.json";
import projectData from "@/content/projects.generated.json";
import type {
  CrewMember,
  Faq,
  GalleryPhoto,
  ProcessStep,
  Project,
  Review,
  Service,
} from "@/content/types";

export const site = {
  name: "Advanced Landscape Management Incorporated",
  shortName: "Advanced Landscape Management",
  tagline: "We build cool yards for cool people.",
  description:
    "Full front- and backyard landscape design-build from Valley Center. 3D design, our own in-house crews, hand-inlaid stone and a Design Center for selections.",
  url: "https://www.advancedlandscape.com",
  phone: "760-751-1435",
  phoneHref: "tel:7607511435",
  email: "info@advancedlandscape.com",
  emailHref: "mailto:info@advancedlandscape.com",
  careersEmail: "mike@advancedlandscape.com",
  license: "CA Lic. #1009536 (C-27)",
  founded: 2001,
  address: {
    line1: "The Courtyard, Suite B",
    line2: "28714 Valley Center Road",
    city: "Valley Center",
    state: "CA",
    zip: "92082",
  },
  hours: "Monday–Saturday, 8 a.m.–4 p.m.",
  designCenterNote: "Opening early 2027 · By appointment, walk-ins welcome when available",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=28714+Valley+Center+Road+Valley+Center+CA+92082",
  googleReviewsUrl:
    "https://search.google.com/local/reviews?placeid=ChIJIycZmkyM24ARn0IRh2iQKz0",
  googleWriteReviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJIycZmkyM24ARn0IRh2iQKz0",
  instagram: "https://www.instagram.com/advancedlandscapemgmt/",
  facebook: "https://www.facebook.com/advancedlandscapemgmt/",
  bbb: "https://www.bbb.org/us/ca/valley-center/profile/landscape-contractors/advanced-landscape-management-1126-15007429",
  rating: { value: "4.9", count: 12, source: "Google", asOf: "November 2026" },
};

export const nav = [
  { href: "/projects/", label: "Projects" },
  { href: "/services/", label: "Services" },
  { href: "/process/", label: "Process" },
  { href: "/about/", label: "About" },
  { href: "/design-center/", label: "Design Center" },
  { href: "/contact/", label: "Contact" },
];

export const footerNav = [
  {
    title: "Explore",
    links: [
      { href: "/projects/", label: "Projects" },
      { href: "/services/", label: "Services" },
      { href: "/process/", label: "Our process" },
      { href: "/gallery/", label: "Gallery" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about/", label: "About & crew" },
      { href: "/reviews/", label: "Reviews" },
      { href: "/design-center/", label: "Design Center" },
      { href: "/faq/", label: "FAQ" },
    ],
  },
  {
    title: "Start",
    links: [
      { href: "/contact/", label: "Request a consultation" },
      { href: "/process/", label: "How we start" },
      { href: "/privacy/", label: "Privacy" },
    ],
  },
];

export const services: Service[] = [
  {
    slug: "landscape-design",
    num: "01",
    title: "Landscape Architecture & Design",
    short:
      "Master plans that set the layout, materials and planting, and solve drainage and irrigation before construction begins.",
    intro:
      "A complete plan for how the property will look, work and age — drawn before a shovel touches the ground.",
    body: [
      "Design starts on site. We walk the property with you to study grades, drainage, sun, views and the way you want to use each space. From there we develop a master plan that organizes patios, lawns, planting, walls, lighting and irrigation into one coherent whole.",
      "You see the design in 2D and in 3D, so you can walk through the new yard day and night before construction. Materials are selected in person, and the plan is detailed enough to build from and to submit to an HOA when one is involved.",
      "Design fees start at $1,500 depending on the size and scope of the property. When you build with us, the full design fee is credited toward your construction contract. Most designs are complete in one to three weeks.",
    ],
    includes: [
      "On-site property walk and existing-conditions review",
      "Grading, drainage and irrigation planning",
      "2D master plan and planting plan",
      "3D design walkthrough, day and night",
      "Material and finish selections",
      "Lighting and outdoor-living layout",
      "Construction documents and scope",
      "HOA submittal support when needed",
    ],
    image: "19575379dc848f5831f7b33410d97759",
    imageAlt:
      "Aerial 3D rendering of a full property landscape design, front and back",
    related: ["palmer", "walton", "spala"],
  },
  {
    slug: "hardscape-construction",
    num: "02",
    title: "Hardscape & Construction",
    short:
      "Pavers, retaining walls, patios, paths and outdoor living structures, built by our own crews on projects of any scale.",
    intro:
      "The structure of the yard: what you walk on, sit against, cook in and gather around.",
    body: [
      "Our in-house construction crews build the hardscape from layout to final detail. That includes paver driveways, patios and paths, segmental and poured retaining walls, seat walls, steps, columns, fire features, outdoor kitchens and patio covers.",
      "We also set stone by hand — river cobble, flagstone, boulders and dry stream beds — for erosion control, transitions and finished edges that look established rather than applied.",
      "Because the same company designs, builds and maintains the work, the details that matter later — base preparation, drainage, wall footings, irrigation sleeves and lighting runs — are planned before the first paver is set.",
    ],
    includes: [
      "Paver driveways, patios, paths and pool decks",
      "Retaining walls, seat walls and steps",
      "Outdoor kitchens, fire pits and fireplaces",
      "Pergolas, patio covers and shade structures",
      "Hand-inlaid stone, boulders and dry stream beds",
      "Drainage, grading and base preparation",
      "Fencing, gates and privacy screens",
      "Full front- and backyard installation",
    ],
    image: "4c6eebfce244f1bca9a0a8181200ba3f",
    imageAlt:
      "Cobblestone paver plaza with a curved border, turf and paver paths",
    related: ["brodeen", "jacob", "gantz"],
  },
  {
    slug: "landscape-lighting",
    num: "03",
    title: "Landscape Lighting",
    short:
      "Architectural lighting for pathways, dining terraces and gathering spaces, so the property comes alive after dark.",
    intro:
      "Layered light that makes the yard usable at night and the architecture look intentional.",
    body: [
      "We design low-voltage lighting as part of the landscape, not as an afterthought. Path lights, uplights, wall washes, step lights and focal accents are placed to guide movement, extend the evening and bring out stone, planting and structure.",
      "Fixtures are selected for the application, then aimed and adjusted on site. Controls and timers keep the system simple to live with, and because we also build and maintain the landscape, the lighting can be serviced alongside everything else.",
    ],
    includes: [
      "Low-voltage path and step lighting",
      "Uplighting for trees, walls and architecture",
      "Wall washes and focal accents",
      "Dining and lounge area lighting",
      "Transformers, controls and timers",
      "Fixture aiming and night adjustment",
      "Integration with new construction",
      "Service and additions for existing systems",
    ],
    image: "f61115c339d311ab91889ec8f6fd474e",
    imageAlt:
      "Front entry with stepping pads through turf, palms and boulders, lit at dusk",
    related: ["palmer", "walton", "spala"],
  },
  {
    slug: "irrigation",
    num: "04",
    title: "Irrigation Systems",
    short:
      "Systems engineered with proper pressure, spacing and zoning for healthy planting and efficient water use.",
    intro:
      "Water delivered where it is needed, at the right pressure, without waste.",
    body: [
      "A landscape only performs as well as its irrigation. We design systems around pressure, flow, soil, sun exposure and the water needs of each zone, then install them with matched heads, drip and controllers.",
      "On existing properties we audit and repair systems, correct coverage problems, convert overhead spray to drip where it makes sense, and program smart controllers for the site. The goal is healthy planting and a system that is easy to understand and maintain.",
    ],
    includes: [
      "Irrigation design and zoning",
      "Drip, subsurface and overhead systems",
      "Pressure regulation and matched precipitation",
      "Smart controllers and programming",
      "System audits, repairs and tune-ups",
      "Valve, line and head replacement",
      "Coverage corrections and retrofits",
      "Integration with planting and drainage",
    ],
    image: "7e607f40e428ce8a6bbc118c658a65eb",
    imageAlt:
      "Curving walk beside a formal boxwood parterre with roses and a lamppost",
    related: ["true", "brodeen", "gantz"],
  },
  {
    slug: "water-management",
    num: "05",
    title: "Water Management",
    short:
      "Water audits, system design and smart controller programming by our in-house technicians.",
    intro:
      "A drier climate rewards properties that catch, move and use water deliberately.",
    body: [
      "Water management starts with understanding where water goes. We review grades, runoff, downspouts, soil and irrigation performance, then recommend changes that reduce waste and protect the landscape.",
      "That can include regrading, dry stream beds, drainage lines, rain capture, mulch and soil improvements, plant selection and controller scheduling. Our in-house technicians handle audits and programming, so the recommendations are based on the system that is actually installed.",
    ],
    includes: [
      "Water audits and usage review",
      "Drainage and runoff assessment",
      "Dry stream beds and swales",
      "Grading and surface-water corrections",
      "Smart controller scheduling",
      "Drought-tolerant planting plans",
      "Soil and mulch improvements",
      "Ongoing efficiency checks",
    ],
    image: "fce5d3f78ac62586a57050e090120525",
    imageAlt: "Dry creek bed of river cobble and boulders with a path light",
    related: ["true", "jacob", "brodeen"],
  },
  {
    slug: "estate-maintenance",
    num: "06",
    title: "Estate Maintenance",
    short:
      "Ongoing care by the team that built the landscape and knows every zone of it.",
    intro:
      "The best landscapes are not finished on handoff day. They are kept.",
    body: [
      "Our maintenance crews care for estate gardens, large residential properties and the landscapes we build. Work is organized by zone and season: pruning, feeding, pest and disease monitoring, irrigation checks, bed care, seasonal color and the small details that keep a property looking deliberate.",
      "Because the same company designed and built much of the work, the crew already knows the plant palette, the irrigation layout and the intent behind each space. That continuity is the point.",
    ],
    includes: [
      "Scheduled garden and landscape care",
      "Pruning, shaping and seasonal cutbacks",
      "Feeding, soil care and mulch refresh",
      "Pest and disease monitoring",
      "Irrigation checks and adjustments",
      "Bed detail and seasonal color",
      "Storm and seasonal cleanup",
      "Care for landscapes we built",
    ],
    image: "55cb1bcc60aa8593e9814c93fa0d8a25",
    imageAlt:
      "Victorian home framed by clipped hedges, flowering shrubs and lawn",
    related: ["brodeen", "jacob", "gantz"],
  },
];

export const processSteps: ProcessStep[] = home.steps as ProcessStep[];

export const promise = [
  {
    title: "Our own crews",
    body: "No subcontractors. The same in-house team on your property from start to finish.",
  },
  {
    title: "One point of contact",
    body: "All-inclusive proposals, regular updates and direct access to the owner.",
  },
  {
    title: "Written warranties",
    body: "1 year on plants, 2 years on irrigation, 3 years on hardscape workmanship.",
  },
];

export const crew: CrewMember[] = [
  {
    name: "Mike Hebdon",
    role: "Owner",
    image: "87eda3f269e2dce4dca8acd65b84a426",
  },
  {
    name: "Salvador",
    role: "Lead Construction Supervisor",
    image: "2df0748ed27697d860683689e4d82bed",
  },
  {
    name: "Dustin",
    role: "Irrigation Tech · Supervisor",
    image: "a677420dda6f6942f5f445e2c323a029",
  },
  {
    name: "Christian",
    role: "Construction Lead · Mechanic",
    image: "6686206d09abc68591e98c6ef764784b",
  },
  {
    name: "Luis",
    role: "Construction",
    image: "4c0074dbaa661b08f775056792ea050b",
  },
  {
    name: "Rigo",
    role: "Mason",
    image: "7538d302ff6ad10b89a14597b4c650ba",
  },
  {
    name: "Angel",
    role: "Mason · Pavers & Hardscape",
    image: "b8b7d49fd4fffbe90e3066d02468d5c8",
  },
  {
    name: "Ezekiel",
    role: "Maintenance Lead",
    image: "44225efafb555e44cc649332bf50c38e",
  },
  {
    name: "Javier",
    role: "Maintenance Lead & Specialist",
    image: "cce8a5f1ccf7c236baa691afe2c6c4d2",
  },
  {
    name: "Saul",
    role: "Maintenance Technician",
    image: "57bf96678fca9ad26f18a99fa372a849",
  },
  {
    name: "Oscar",
    role: "Maintenance Technician",
    image: "59030f36cfcfa80c659773e57258f4ad",
  },
];

export const reviews: Review[] = home.reviews as Review[];

export const faqs: Faq[] = home.faqs as Faq[];

export const serviceAreas = [
  "Valley Center",
  "Pauma Valley",
  "Escondido",
  "Rancho Santa Fe",
  "Fallbrook",
  "Bonsall",
  "San Marcos",
  "Vista",
  "Encinitas",
  "Solana Beach",
  "Carlsbad",
  "Poway",
  "Oceanside",
];

export const galleryCategories = home.CATS as { id: string; label: string }[];

export const gallery: GalleryPhoto[] = (
  home.PHOTOS as { cat: string; src: string; title: string; alt: string }[]
).map((p) => ({
  id: p.src.replace("/_blob/", ""),
  cat: p.cat,
  title: p.title,
  alt: p.alt,
}));

export const projects = projectData as Project[];

export function projectByKey(key: string) {
  return projects.find((p) => p.key === key);
}

export function serviceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const homeImages = {
  hero: "a17ceec5b680f28fdc5fe1d162fc5d0c",
  heroAlt:
    "Finished front yard in Valley Center with a curved block retaining wall, split-rail fence, turf and drought-tolerant planting",
  before: "7da433efaefdc18185b4b03ee2e236d7",
  beforeAlt: "Front yard before landscaping: bare mulch and young staked trees",
  after: "457b3c78193ce05804db6181e07aee59",
  afterAlt:
    "Front yard after: raised turf lawn, curved block wall, split-rail fence and planting",
  designVideo: "8bda91e2a165f7471aae6b145d9cafb5",
  designPoster: "622282c76d9396ad2bdabf3c1b571383",
  designAlt: "3D design walkthrough of a pool backyard at sunset",
  buildVideo: "8ab0e09db9dd8cbd66575dd28a44441d",
  buildPoster: "e7a7362e4ad9d116f91c81ec402db988",
  buildAlt: "Drone footage of the finished pool and paver terraces",
  walkthrough: "6800758b12fb3056484367228a1a204b",
  walkthroughAlt:
    "Mike walking the backyard with the homeowners during a property walkthrough",
  designCenterHero: "4ce186fc9f30be4e99381ccf835f1d85",
  designCenterHeroAlt:
    "3D concept rendering of the Design Center front entry and courtyard",
  showroom: "0967ab1ccc267ae31bc76ddf9c585d3e",
  showroomAlt:
    "Interior concept of the showroom with moss logo wall, coffee bar and design table",
  materialWall: "dbb9aa85fdbb363ab609b64b1fa59b6a",
  materialWallAlt:
    "Interior concept of the material wall with Belgard, Angelus, stone and turf boards",
  courtyard: "4c6eebfce244f1bca9a0a8181200ba3f",
  courtyardAlt:
    "The Design Center cobblestone plaza and paver paths, hardscape complete",
};
