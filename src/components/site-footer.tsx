import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { PHONES, SITE, WHATSAPP } from "@/lib/site";
import { SERVICES } from "@/lib/content";
import { Logo, WhatsAppIcon } from "@/components/ui";

export function SiteFooter() {
  return (
    <footer className="bg-graphite text-steel">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo dark />
          <p className="mt-6 max-w-sm leading-relaxed">
            Punime dhe montim i llamarinës, paneleve sanduiç dhe ulluqeve metalike. Me bazë në {SITE.city}, pranojmë punë në të gjithë Kosovën.
          </p>
        </div>

        <nav aria-label="Shërbimet">
          <h2 className="eyebrow text-white">Shërbimet</h2>
          <ul className="mt-5 space-y-3">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/sherbimet/${s.slug}`} className="hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#lokacioni" className="hover:text-white">
                Lokacioni
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow text-white">Kontakt</h2>
          <address className="mt-5 space-y-3 not-italic">
            <p className="font-semibold text-white">{SITE.name}</p>
            {PHONES.map((p) => (
              <a key={p.tel} href={p.tel} className="flex items-center gap-2.5 hover:text-white">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {p.display}
              </a>
            ))}
            <a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-white">
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp {WHATSAPP.display}
            </a>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-white">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {SITE.streetAddress ? `${SITE.streetAddress}, ` : ""}
              {SITE.city}, Kosovë
            </a>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-wrap justify-between gap-x-6 gap-y-2 py-6 text-sm">
          <p>
            © {new Date().getFullYear()} {SITE.name}
          </p>
          <p>
            Powered by{" "}
            <a href="https://gjethe.com" target="_blank" rel="noopener" className="font-semibold text-white hover:underline">
              Gjethe
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
