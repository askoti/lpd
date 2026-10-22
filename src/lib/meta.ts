import type { Metadata } from "next";
import { SITE } from "@/lib/site";

const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Strehë hyrjeje e veshur me llamarinë, me ulluqe dhe gypa vertikalë — Llamarinë Punues Doni",
};

/** Canonical + per-page Open Graph (Next replaces, not merges, openGraph per page). */
export function pageMeta(path: string, title: string, description: string, absoluteTitle = false): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "sq_AL",
      siteName: SITE.name,
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
