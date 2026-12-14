import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight, Geist_Mono } from "next/font/google";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ShopChrome } from "@/components/shop/Chrome";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});
const sans = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});
const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const title = "EZZYY Originals: ready-to-wear boxy shirts from Lagos";
const description =
  "Simple, stylish, original. The EZZYY Originals Boxy Shirt in fifteen colourways, ₦28,000, sizes M to XXL. Lagos-based, delivered nationwide.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s · EZZYY Originals" },
  description,
  keywords: ["EZZYY Originals", "ezzyy.originals", "boxy shirt", "ready to wear shirts Lagos", "men's satin shirt Nigeria", "camp collar shirt"],
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: site.full,
    type: "website",
    locale: "en_NG",
    images: ["/img/peach-front.webp"],
  },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#12110f" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: site.full,
  url: site.url,
  telephone: site.phoneIntl,
  email: site.email,
  sameAs: [site.instagram],
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "NG" },
  areaServed: "NG",
  priceRange: "₦28,000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Decide before first paint whether the homepage intro plays, so the hero text never flashes. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(location.pathname==="/"&&!sessionStorage.getItem("ezzyy-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro")}catch(e){}`,
          }}
        />
      </head>
      <body>
        <SmoothScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <ShopChrome />
      </body>
    </html>
  );
}
