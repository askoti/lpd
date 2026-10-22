import Link from "next/link";
import { Phone } from "lucide-react";
import { NAV_LINKS, PHONES } from "@/lib/site";
import { Logo } from "@/components/ui";
import { MobileMenu } from "@/components/mobile-menu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-18">
        <Link href="/" aria-label="Llamarinë Punues Doni — Kryefaqja" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Navigimi kryesor" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="nav-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={PHONES[0].tel} className="btn btn-primary hidden sm:inline-flex">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {PHONES[0].display}
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
