import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { AREA_NOTE, PHONES, SITE, WHATSAPP } from "@/lib/site";
import { Eyebrow, WhatsAppIcon } from "@/components/ui";

export function Location() {
  return (
    <section id="lokacioni" aria-labelledby="lokacioni-titulli" className="section border-t border-line bg-white">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <Eyebrow>Lokacioni</Eyebrow>
          <h2 id="lokacioni-titulli" className="h2 mt-4">
            Na gjeni në {SITE.city}
          </h2>
          <p className="lead mt-5">
            {AREA_NOTE} Para se të vini te ne, na thirrni që të sigurohemi se jemi aty.
          </p>
          <dl className="mt-8 space-y-4">
            <div>
              <dt className="text-sm font-semibold text-muted">Adresa</dt>
              <dd className="mt-1 font-semibold">
                {SITE.streetAddress ? `${SITE.streetAddress}, ` : ""}
                {SITE.city}, Kosovë
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">Zona e shërbimit</dt>
              <dd className="mt-1 font-semibold">{SITE.area}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">Telefoni</dt>
              <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                {PHONES.map((p) => (
                  <a key={p.tel} href={p.tel} className="inline-flex items-center gap-2 font-semibold hover:text-brand">
                    <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
                    {p.display}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">WhatsApp</dt>
              <dd className="mt-1">
                <a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold hover:text-brand">
                  <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
                  {WHATSAPP.display}
                </a>
              </dd>
            </div>
          </dl>
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-8">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Hape në Google Maps
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="relative aspect-4/3 overflow-hidden rounded-lg border border-line bg-paper">
          <iframe
            src={SITE.mapsEmbed}
            title={`Harta: ${SITE.name}, ${SITE.city}`}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
