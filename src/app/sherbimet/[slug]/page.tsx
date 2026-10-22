import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { SERVICES, getService } from "@/lib/content";
import { AREA_NOTE, SITE } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { faqSchema, pageGraph, serviceSchema } from "@/lib/schema";
import { ContactButtons, Eyebrow, JsonLd, ProfileRule } from "@/components/ui";
import { Faq } from "@/components/faq";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta(`/sherbimet/${s.slug}`, s.metaTitle, s.metaDescription);
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();

  return (
    <>
      <section aria-labelledby="sherbimi-titulli" className="bg-paper">
        <div className="container-x py-10 md:py-16">
          <nav aria-label="Gjurma" className="text-sm text-muted">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/" className="hover:text-ink">Kryefaqja</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#sherbimet" className="hover:text-ink">Shërbimet</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-ink">{s.title}</li>
            </ol>
          </nav>
          <div className="mt-8 max-w-3xl">
            <Eyebrow>Shërbimi {s.index} · {SITE.name}</Eyebrow>
            <h1 id="sherbimi-titulli" className="h1 mt-5">{s.h1}</h1>
            <p className="lead mt-6">{s.answer}</p>
            <div className="mt-8">
              <ContactButtons />
            </div>
          </div>
        </div>
        <ProfileRule />
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="space-y-12">
            <div>
              <h2 className="h2">Kur ju duhet ky shërbim</h2>
              <ul className="check-list mt-6">
                {s.problems.map((w) => (
                  <li key={w}><Check aria-hidden="true" />{w}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="h2">Çfarë përfshin</h2>
              <ul className="check-list mt-6">
                {s.work.map((w) => (
                  <li key={w}><Check aria-hidden="true" />{w}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="h2">Për kë punojmë</h2>
              <ul className="check-list mt-6">
                {s.forWhom.map((w) => (
                  <li key={w}><Check aria-hidden="true" />{w}</li>
                ))}
              </ul>
              <p className="mt-6 leading-relaxed text-muted">{AREA_NOTE}</p>
            </div>
            <div>
              <h2 className="h2">Nga çka varet çmimi</h2>
              <ul className="check-list mt-6">
                {s.price.map((w) => (
                  <li key={w}><Check aria-hidden="true" />{w}</li>
                ))}
              </ul>
              <p className="mt-6 leading-relaxed text-muted">
                Për këtë arsye çmimin e saktë e japim pas matjeve në objekt.
              </p>
            </div>
            <div>
              <h2 className="h2">Para se të porosisni</h2>
              <ul className="check-list mt-6">
                {s.beforeOrder.map((w) => (
                  <li key={w}><Check aria-hidden="true" />{w}</li>
                ))}
              </ul>
            </div>
            {s.photo && (
              <figure>
                <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-steel/30">
                  <Image
                    src={s.photo.src}
                    alt={s.photo.alt}
                    fill
                    quality={70}
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover object-[50%_45%]"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-muted">{s.photo.caption}</figcaption>
              </figure>
            )}
          </div>

          <aside aria-labelledby="oferta-titulli" className="self-start rounded-lg border border-line bg-paper p-6 md:p-8 lg:sticky lg:top-24">
            <h2 id="oferta-titulli" className="h3">Çfarë na duhet për ofertë</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed">
              {s.quote.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
            <p className="mt-5 text-sm text-muted">
              Fotot dhe përmasat mund t&apos;i dërgoni në WhatsApp. Oferta përfundimtare jepet pas matjeve në objekt.
            </p>
            <div className="mt-6">
              <ContactButtons />
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="pyetje-titulli" className="section border-t border-line bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <h2 id="pyetje-titulli" className="h2">Pyetje të shpeshta</h2>
          <Faq items={s.faq} />
        </div>
      </section>

      <section aria-labelledby="te-tjera-titulli" className="section border-t border-line bg-white">
        <div className="container-x">
          <h2 id="te-tjera-titulli" className="h2">Shërbime të lidhura</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {s.related.map((r) => (
              <li key={r.slug}>
                <Link href={`/sherbimet/${r.slug}`} className="block rounded-lg border border-line p-6 hover:border-ink">
                  <span className="h3">{getService(r.slug)?.title}</span>
                  <span className="mt-2 block text-muted">{r.why}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JsonLd data={pageGraph(`/sherbimet/${s.slug}`, s.h1, [serviceSchema(s), faqSchema(s.faq)])} />
    </>
  );
}
