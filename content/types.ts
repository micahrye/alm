export type Service = {
  slug: string;
  num: string;
  title: string;
  short: string;
  intro: string;
  body: string[];
  includes: string[];
  image: string;
  imageAlt: string;
  related?: string[];
};

export type ProcessStep = {
  num: string;
  time: string;
  title: string;
  body: string;
};

export type Review = {
  quote: string;
  who: string;
  meta: string;
};

export type Faq = { q: string; a: string };

export type CrewMember = {
  name: string;
  role: string;
  image: string;
};

export type GalleryPhoto = {
  id: string;
  cat: string;
  title: string;
  alt: string;
};

export type ProjectMedia = {
  type: "image" | "video";
  id: string;
  alt: string;
  caption: string;
  posterId?: string | null;
};

export type ProjectStage = {
  num: string;
  kicker: string;
  title: string;
  body: string;
  media: ProjectMedia[];
};

export type Project = {
  key: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  hero: {
    type: "image" | "video";
    id: string;
    posterId?: string | null;
    alt: string;
  };
  kicker: string;
  headline: string;
  meta: Record<string, string>;
  story: string;
  scope: string[];
  testimonial: { quote: string; who: string; meta: string } | null;
  stages: ProjectStage[];
  next: { path: string; label: string } | null;
};
