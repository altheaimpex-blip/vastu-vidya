import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Alex_Brush,
  Allura,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppConcierge } from "@/components/WhatsAppConcierge";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-alex-brush",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-allura",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Vastu Vidya | Architectural Vastu Consulting by Ar. Rahul Khode",
    template: "%s | Vastu Vidya",
  },
  description:
    "Vastu Vidya, founded by Architect Rahul Khode in Nagpur (Est. 2004), integrates classical Vastu Shastra with architectural planning, land selection, and customized spatial solutions.",
  keywords: [
    "Vastu Vidya",
    "Architect Rahul Khode",
    "Vastu Shastra Consultant Nagpur",
    "Architectural Vastu",
    "Holistic Vastu Counselling",
    "Strategic Land Selection",
    "Vastu Corrections",
  ],
  authors: [{ name: SITE_CONFIG.founder.name, url: `${SITE_CONFIG.siteUrl}/about` }],
  creator: SITE_CONFIG.founder.name,
  publisher: SITE_CONFIG.brandName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.brandName,
    title: "Vastu Vidya | Architectural Vastu Consulting by Ar. Rahul Khode",
    description:
      "Integrating classical Vastu Shastra with modern architectural precision. Founded by Architect Rahul Khode (22+ years experience, Nagpur).",
    images: [
      {
        url: "/images/rahul-khode.jpg",
        width: 640,
        height: 640,
        alt: "Architect Rahul Khode — Founder of Vastu Vidya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vastu Vidya | Architectural Vastu Consulting by Ar. Rahul Khode",
    description:
      "Classical Vastu Shastra integrated with contemporary architectural planning in Nagpur.",
    images: ["/images/rahul-khode.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.brandName,
    description:
      "Architectural Vastu Shastra consultancy founded by Architect Rahul Khode, offering holistic counselling, land selection, master planning, and remedial solutions.",
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.founder.name,
      jobTitle: SITE_CONFIG.founder.title,
    },
    foundingDate: String(SITE_CONFIG.founder.graduatedYear),
    telephone: SITE_CONFIG.contact.whatsappDisplay,
    email: SITE_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1st Floor, 96, Abhyankar Nagar",
      addressLocality: SITE_CONFIG.contact.city,
      addressRegion: SITE_CONFIG.contact.state,
      postalCode: SITE_CONFIG.contact.postalCode,
      addressCountry: "IN",
    },
    areaServed: ["Nagpur", "Maharashtra", "India"],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${alexBrush.variable} ${allura.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-obsidian focus:text-ivory focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppConcierge />
      </body>
    </html>
  );
}
