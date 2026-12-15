import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    host: "https://koratexmorteroseco.com",
    sitemap: "https://koratexmorteroseco.com/sitemap.xml",
  };
}
