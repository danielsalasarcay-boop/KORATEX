import type { MetadataRoute } from "next";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://koratex.vercel.app";

  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...products.map(({ slug }) => ({
      url: `${siteUrl}/productos/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
