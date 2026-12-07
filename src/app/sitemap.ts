import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.APP_URL || "https://letterly-mail.vercel.app";
  const routes = [
    "",
    "/pricing",
    "/compare",
    "/compare/beehiiv",
    "/compare/mailcheap",
    "/compare/substack",
    "/compare/kit",
    "/migrate/beehiiv",
    "/migrate/mailcheap",
    "/migrate/substack",
    "/tools/list-cleaner",
    "/api-docs",
    "/n/unicorne",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route.startsWith("/compare") ? 0.9 : 0.8,
  }));
}
