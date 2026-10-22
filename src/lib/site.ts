export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://llamarinepunuesdoni.com";

/**
 * Të dhënat e biznesit. Burimet:
 * - Emri, telefonat: logo + furgoni i firmës (foto aaa.jpg).
 * - Lokacioni: pini i Google Maps që dha pronari (embed më poshtë).
 * - Zona e shërbimit (e gjithë Kosova) dhe WhatsApp në 046: konfirmuar nga pronari.
 * Ende pa konfirmim, prandaj nuk publikohen: adresa e rrugës, orari, vitet e përvojës.
 */
export const SITE = {
  name: "Llamarinë Punues Doni",
  shortName: "Doni",
  title: "Llamarinë Punues Doni | Llamarinë, panele sanduiç dhe ulluqe në Kosovë",
  description:
    "Llamarinë për çati e strehë, panele sanduiç dhe ulluqe metalike. Me bazë në Podujevë, pranojmë punë në të gjithë Kosovën. Thirrni 044 636 753.",
  city: "Podujevë",
  /** null deri sa pronari ta konfirmojë adresën e saktë */
  streetAddress: null as string | null,
  area: "E gjithë Kosova",
  logo: "/logo.png",
  geo: { latitude: 42.9046769, longitude: 21.1974879 },
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2922.491372394903!2d21.1974879!3d42.90467689999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1354a979d10a69b1%3A0x7e5c31510db47c09!2sLlamarin%C3%AB%20Punues%20Doni!5e0!3m2!1sen!2s!4v1792687205571!5m2!1sen!2s",
  // CID = 0x7e5c31510db47c09 nga embed-i, në decimal
  mapsUrl: "https://maps.google.com/?cid=9105206770828344329",
} as const;

export const PHONES = [
  { display: "044 636 753", e164: "+38344636753", tel: "tel:+38344636753" },
  { display: "046 150 933", e164: "+38346150933", tel: "tel:+38346150933" },
] as const;

/** WhatsApp — vetëm 046 (si në faqen origjinale); wa.me pa "+" dhe pa zero */
export const WHATSAPP = {
  display: "046 150 933",
  href: `https://wa.me/38346150933?text=${encodeURIComponent("Përshëndetje! Kam nevojë për një ofertë për ")}`,
} as const;

export const NAV_LINKS = [
  { label: "Shërbimet", href: "/#sherbimet" },
  { label: "Pyetje", href: "/#pyetje" },
  { label: "Lokacioni", href: "/#lokacioni" },
] as const;

/** Si funksionon puna jashtë Podujevës — pa pretenduar zyra në qytete të tjera. */
export const AREA_NOTE = `Pranojmë punë në të gjithë Kosovën. Baza jonë është në ${SITE.city}; na tregoni lokacionin dhe detajet e punës, dhe ju konfirmojmë matjen dhe afatin për objektin tuaj.`;
