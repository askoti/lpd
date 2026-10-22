import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Open to all crawlers, including AI search and training bots (owner's call — see launch notes).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
