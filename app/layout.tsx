import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileCta } from "@/components/mobile-cta";
import { Toaster } from "@/components/ui/sonner";
import { JsonLd } from "@/components/jsonld";
import { serviceAreas, site } from "@/content/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Landscape Design & Installation in North San Diego County | Advanced Landscape Management Inc.",
    template: "%s | Advanced Landscape Management Inc.",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Landscape Design & Installation in North San Diego County",
    description: site.description,
    images: [
      {
        url: "/media/a17ceec5b680f28fdc5fe1d162fc5d0c-1260.webp",
        width: 1260,
        height: 1020,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Landscape Design & Installation in North San Diego County",
    description: site.description,
    images: ["/media/a17ceec5b680f28fdc5fe1d162fc5d0c-1260.webp"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#12160f",
  width: "device-width",
  initialScale: 1,
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": ["LandscapeArchitect", "HomeAndConstructionBusiness"],
  "@id": `${site.url}/#business`,
  name: site.name,
  alternateName: "Advanced Landscape Management",
  url: site.url,
  telephone: "+1-760-751-1435",
  email: site.email,
  description: site.description,
  foundingDate: "2001",
  priceRange: "$$$",
  image: `${site.url}/media/a17ceec5b680f28fdc5fe1d162fc5d0c-1600.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line2,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "US",
  },
  areaServed: serviceAreas.map((name) => ({ "@type": "City", name })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "16:00",
    },
  ],
  sameAs: [site.instagram, site.facebook, site.bbb],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating.value,
    reviewCount: site.rating.count,
    bestRating: "5",
  },
  makesOffer: [
    "Landscape architecture and design",
    "Hardscape and construction",
    "Landscape lighting",
    "Irrigation systems",
    "Water management",
    "Estate maintenance",
  ].map((name) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileCta />
        <Toaster position="bottom-right" />
        <JsonLd data={localBusiness} />
      </body>
    </html>
  );
}
