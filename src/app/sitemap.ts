import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/reparation`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/boutique`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${site.url}/gaming`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
  return [
    ...pages,
    ...products.map((p) => ({
      url: `${site.url}/boutique/${p.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
