import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { SITE, SITE_URL } from "@/lib/site";
import { siteGraph } from "@/lib/schema";
import { Header } from "@/components/header";
import { SiteFooter } from "@/components/site-footer";
import { MobileBar } from "@/components/mobile-bar";
import { JsonLd } from "@/components/ui";

// One variable file; the width axis gives the condensed display headings.
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#16191e",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sq" className={archivo.variable}>
      <body>
        <a href="#main" className="skip-link">
          Kalo te përmbajtja
        </a>
        <Header />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileBar />
        <JsonLd data={siteGraph} />
      </body>
    </html>
  );
}
