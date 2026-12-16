import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    host: "https://koratex.vercel.app",
    sitemap: "https://koratex.vercel.app/sitemap.xml",
  };
}
