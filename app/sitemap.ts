import type { MetadataRoute } from "next";
import { absoluteUrl, primaryNav } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    ...primaryNav.map((item) => ({
      path: item.path,
      priority: item.path === "/role-prep" || item.path === "/lesson" ? 0.9 : 0.75,
      changeFrequency: "weekly" as const,
    })),
  ];

  return routes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
