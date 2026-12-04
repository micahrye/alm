import type { MetadataRoute } from "next";
import { projects, services, site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { path: "/", priority: 1 },
    { path: "/projects/", priority: 0.9 },
    { path: "/services/", priority: 0.9 },
    { path: "/process/", priority: 0.8 },
    { path: "/about/", priority: 0.8 },
    { path: "/design-center/", priority: 0.8 },
    { path: "/gallery/", priority: 0.7 },
    { path: "/reviews/", priority: 0.7 },
    { path: "/faq/", priority: 0.6 },
    { path: "/contact/", priority: 0.9 },
    { path: "/privacy/", priority: 0.3 },
  ];

  return [
    ...pages.map((p) => ({
      url: `${site.url}${p.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p.priority,
    })),
    ...projects.map((p) => ({
      url: `${site.url}${p.path}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}/`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
