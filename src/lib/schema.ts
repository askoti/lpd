import { PHOTOS, type Service } from "@/lib/content";
import { PHONES, SITE, SITE_URL } from "@/lib/site";

export const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const areaServed = { areaServed: { "@type": "Country", name: "Kosovo" } };

/**
 * Only verified fields. Deliberately omitted until the owner confirms them:
 * openingHours, foundingDate, streetAddress, priceRange, reviews/ratings.
 */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RoofingContractor",
      "@id": BUSINESS_ID,
      name: SITE.name,
      url: SITE_URL,
      logo: `${SITE_URL}${SITE.logo}`,
      image: `${SITE_URL}${PHOTOS.canopy.src}`,
      description: SITE.description,
      telephone: PHONES.map((p) => p.e164),
      address: {
        "@type": "PostalAddress",
        ...(SITE.streetAddress && { streetAddress: SITE.streetAddress }),
        addressLocality: SITE.city,
        addressCountry: "XK",
      },
      geo: { "@type": "GeoCoordinates", ...SITE.geo },
      hasMap: SITE.mapsUrl,
      ...areaServed,
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SITE.name,
      inLanguage: "sq",
      publisher: { "@id": BUSINESS_ID },
    },
  ],
};

export function pageGraph(path: string, name: string, extra: object[] = []) {
  const url = `${SITE_URL}${path}`;
  const crumbs = path === "/" ? [] : [{ name: "Kryefaqja", url: SITE_URL }, { name, url }];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        inLanguage: "sq",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": BUSINESS_ID },
      },
      ...(crumbs.length
        ? [
            {
              "@type": "BreadcrumbList",
              itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
            },
          ]
        : []),
      ...extra,
    ],
  };
}

export const serviceSchema = (s: Service) => ({
  "@type": "Service",
  name: s.h1,
  description: s.metaDescription,
  url: `${SITE_URL}/sherbimet/${s.slug}`,
  provider: { "@id": BUSINESS_ID },
  ...areaServed,
});

export const faqSchema = (items: readonly { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
});
