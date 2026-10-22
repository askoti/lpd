import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SITE, WHATSAPP } from "@/lib/site";
import { FAQ_ITEMS, NEEDS, PHOTOS, PRICE_FACTORS, PROCESS_STEPS, QUOTE_CHECKLIST, SERVICES, getService } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { faqSchema, pageGraph } from "@/lib/schema";
import { ContactButtons, Eyebrow, JsonLd, ProfileRule, WhatsAppIcon } from "@/components/ui";
import { Location } from "@/components/location";
import { Faq } from "@/components/faq";

export const metadata = pageMeta("/", SITE.title, SITE.description, true);

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section aria-labelledby="hero-titulli" className="bg-paper">
        <div className="container-x grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <Eyebrow>{SITE.name} · {SITE.city}</Eyebrow>
            <h1 id="hero-titulli" className="h1 mt-5">
              Llamarinë, panele sanduiç dhe ulluqe në Kosovë
            </h1>
            <p className="lead mt-6 max-w-xl">
              Matim, përpunojmë dhe montojmë llamarinë për çati e strehë, panele sanduiç për objekte afariste
              dhe ulluqe metalike për shtëpi, biznese dhe objekte industriale. Baza jonë është në {SITE.city}; pranojmë
              punë në të gjithë Kosovën.
            </p>
            <div className="mt-8">
              <ContactButtons />
            </div>
            <ul className="mt-10 grid max-w-xl grid-cols-1 gap-3 border-t border-line pt-6 text-sm font-semibold sm:grid-cols-3">
              <li>Matje në objekt para ofertës</li>
              <li>Punë në të gjithë Kosovën</li>
            </ul>
          </div>

          <figure className="relative">
            <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-steel/30 lg:aspect-4/5">
              <Image
                src={PHOTOS.canopy.src}
                alt={PHOTOS.canopy.alt}
                fill
                preload
                quality={75}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[45%_52%]"
              />
            </div>
            <figcaption className="plate">{PHOTOS.canopy.caption}</figcaption>
          </figure>
        </div>
        <ProfileRule />
      </section>

      {/* SHËRBIMET */}
      <section id="sherbimet" aria-labelledby="sherbimet-titulli" className="section bg-graphite text-white">
        <div className="container-x">
          <div className="max-w-2xl">
            <Eyebrow dark>Shërbimet</Eyebrow>
            <h2 id="sherbimet-titulli" className="h2 mt-4">
              Çfarë punojmë
            </h2>
            <p className="lead mt-5 text-steel">
              Tri shërbime kryesore, secili nga matja deri te montimi. Zgjidhni shërbimin për të parë çfarë
              përfshin dhe çfarë informacioni na duhet për ofertë.
            </p>
          </div>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-lg bg-white/10 md:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.slug} className="bg-graphite">
                <Link href={`/sherbimet/${s.slug}`} className="service-card group">
                  <span className="display text-5xl text-brand-light">{s.index}</span>
                  <h3 className="h3 mt-6 text-white">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-steel">{s.card}</p>
                  <span className="mt-8 inline-flex items-center gap-2 font-semibold text-white">
                    Shiko shërbimin
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* NEVOJAT → SHËRBIMI */}
      <section aria-labelledby="nevojat-titulli" className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <Eyebrow>Kur na thërrisni</Eyebrow>
            <h2 id="nevojat-titulli" className="h2 mt-4">
              Cili shërbim ju duhet?
            </h2>
            <p className="lead mt-5">Gjeni situatën tuaj dhe shihni shërbimin që e zgjidh.</p>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {NEEDS.map((n) => (
              <li key={n.need}>
                <Link
                  href={`/sherbimet/${n.slug}`}
                  className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <span className="font-semibold">{n.need}</span>
                  <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand">
                    {getService(n.slug)?.title}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>


      {/* SI PUNOJMË */}
      <section aria-labelledby="procesi-titulli" className="section border-t border-line bg-white">
        <div className="container-x">
          <Eyebrow>Si punojmë</Eyebrow>
          <h2 id="procesi-titulli" className="h2 mt-4 max-w-2xl">
            Katër hapa, nga telefonata te montimi
          </h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.title} className="border-t-2 border-ink pt-5">
                <span className="display text-sm tracking-[0.2em] text-brand">HAPI {i + 1}</span>
                <h3 className="h3 mt-2">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ÇMIMI DHE OFERTA */}
      <section id="oferta" aria-labelledby="oferta-titulli" className="section border-t border-line bg-paper">
        <div className="container-x">
          <Eyebrow>Çmimi dhe oferta</Eyebrow>
          <h2 id="oferta-titulli" className="h2 mt-4 max-w-2xl">
            Si llogaritet oferta
          </h2>
          <p className="lead mt-5 max-w-2xl">
            Çdo objekt është i ndryshëm, prandaj nuk kemi çmime fikse në faqe. Oferta përfundimtare jepet pas
            matjeve në objekt.
          </p>
          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <h3 className="h3">Nga çka varet çmimi?</h3>
              <ul className="check-list mt-5">
                {PRICE_FACTORS.map((f) => (
                  <li key={f}><Check aria-hidden="true" />{f}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="h3">Çfarë të na dërgoni për ofertë?</h3>
              <ul className="check-list mt-5">
                {QUOTE_CHECKLIST.map((f) => (
                  <li key={f}><Check aria-hidden="true" />{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RRETH NESH */}
      <section id="rreth-nesh" aria-labelledby="rreth-titulli" className="section border-t border-line bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Rreth nesh</Eyebrow>
            <h2 id="rreth-titulli" className="h2 mt-4">
              Punë me metal, nga matja te montimi
            </h2>
            <div className="lead mt-6 space-y-4">
              <p>
                {SITE.name} punon me llamarinë, panele sanduiç dhe ulluqe metalike, për shtëpi private,
                biznese dhe objekte industriale.
              </p>
              <p>
                Një çati ose ulluk i mirë varet nga materiali, por edhe nga matjet e sakta, përpunimi dhe
                mënyra e montimit. Prandaj çdo punë fillon me matje në objekt.
              </p>
            </div>
          </div>
          <dl className="fact-list self-start">
            <div><dt>Emri</dt><dd>{SITE.name}</dd></div>
            <div><dt>Baza</dt><dd>{SITE.city}, Kosovë</dd></div>
            <div><dt>Zona e punës</dt><dd>{SITE.area}</dd></div>
            <div><dt>Shërbimet</dt><dd>Llamarinë · Panele sanduiç · Ulluqe</dd></div>
          </dl>
        </div>
      </section>

      {/* PYETJE */}
      <section id="pyetje" aria-labelledby="pyetje-titulli" className="section border-t border-line bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <Eyebrow>Pyetje të shpeshta</Eyebrow>
            <h2 id="pyetje-titulli" className="h2 mt-4">
              Përgjigje të shkurtra
            </h2>
            <p className="lead mt-5">Për pyetje rreth projektit tuaj, na thirrni drejtpërdrejt.</p>
          </div>
          <Faq items={FAQ_ITEMS} />
        </div>
      </section>

      <Location />

      {/* CTA */}
      <section aria-labelledby="cta-titulli" className="bg-graphite text-white">
        <ProfileRule className="profile-rule-dark" />
        <div className="container-x py-16 md:py-24">
          <h2 id="cta-titulli" className="h2 max-w-2xl">
            Keni një çati, strehë ose objekt për të mbuluar?
          </h2>
          <p className="lead mt-5 max-w-xl text-steel">
            Na thirrni ose dërgoni foto në WhatsApp. Pas matjeve ju japim ofertën dhe afatin.
          </p>
          <div className="mt-8">
            <ContactButtons dark />
          </div>
        </div>
      </section>

      <JsonLd data={pageGraph("/", SITE.title, [faqSchema(FAQ_ITEMS)])} />
    </>
  );
}
