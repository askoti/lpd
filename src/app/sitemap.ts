import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { SERVICES } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...SERVICES.map((s) => `/sherbimet/${s.slug}`)].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
