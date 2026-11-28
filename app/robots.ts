import type { MetadataRoute } from "next";

// Cloudflare's managed robots.txt is prepended to this in production.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.aneeshgrover.me/sitemap.xml",
    host: "https://www.aneeshgrover.me",
  };
}
