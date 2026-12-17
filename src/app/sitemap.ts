import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";
import { ARTICLES } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about-us", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    {
      path: "/nabh-accreditation-consultancy",
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      path: "/outsourced-quality-department",
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      path: "/hospital-quality-management",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      path: "/nabh-documentation-implementation",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    { path: "/staff-training", changeFrequency: "monthly", priority: 0.85 },
    { path: "/resources", changeFrequency: "weekly", priority: 0.8 },
    { path: "/contact-us", changeFrequency: "monthly", priority: 0.85 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route.path === "/" ? SITE_CONFIG.url : `${SITE_CONFIG.url}${route.path}`,
    lastModified: "2026-12-17",
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const articleEntries: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${SITE_CONFIG.url}/resources/${article.slug}`,
    lastModified: article.publishedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...articleEntries];
}
