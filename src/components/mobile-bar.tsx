import { Phone } from "lucide-react";
import { PHONES, WHATSAPP } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui";

/** Fixed call/WhatsApp bar on small screens — the two actions that convert. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-paper sm:hidden">
      <a href={PHONES[0].tel} className="flex h-14 items-center justify-center gap-2 bg-brand font-semibold text-white">
        <Phone className="h-4 w-4" aria-hidden="true" />
        Thirr tani
      </a>
      <a
        href={WHATSAPP.href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 items-center justify-center gap-2 bg-whatsapp font-semibold text-white"
      >
        <WhatsAppIcon className="h-4 w-4" />
        WhatsApp
      </a>
    </div>
  );
}
