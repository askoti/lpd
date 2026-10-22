import { Plus } from "lucide-react";

/** Native <details>: no JS, answers stay in the HTML for crawlers and find-in-page. */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} className="faq group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold">
            <h3>{item.q}</h3>
            <Plus className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
