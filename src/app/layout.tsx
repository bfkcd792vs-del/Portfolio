import type { Metadata } from "next";
import { Inter, Archivo_Black, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { config } from "@/data/config";

import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import Script from "next/script";
import AppOverlays from "@/components/app-overlays";
import { Providers } from "@/components/providers";
import { Analytics } from "@vercel/analytics/react";

// Données structurées pour Google (fiche personne)
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: config.author,
  url: config.site,
  email: `mailto:${config.email}`,
  jobTitle: "Étudiant ingénieur en Génie Industriel & Matériaux",
  description: config.description.short,
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Mines Nancy" },
    { "@type": "CollegeOrUniversity", name: "IAE Nancy" },
  ],
  knowsAbout: [
    "Génie industriel",
    "Supply chain",
    "Lean Manufacturing",
    "Planification de production",
    "Power BI",
    "Python",
    "Intelligence artificielle appliquée à l'industrie",
  ],
  knowsLanguage: ["fr", "en"],
  sameAs: [config.social.linkedin, config.social.github],
};

export const metadata: Metadata = {
  metadataBase: new URL(config.site),
  alternates: { canonical: "/" },
  title: config.title,
  description: config.description.long,
  keywords: config.keywords,
  authors: [{ name: config.author }],
  openGraph: {
    title: config.title,
    description: config.description.short,
    url: config.site,
    images: [
      {
        url: config.ogImg,
        width: 800,
        height: 600,
        alt: "Portfolio preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: config.title,
    description: config.description.short,
    images: [config.ogImg],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={[inter.variable, archivoBlack.variable, jetbrainsMono.variable].join(" ")} suppressHydrationWarning>
      <head>
        <Script
          defer
          src={process.env.UMAMI_DOMAIN}
          data-website-id={process.env.UMAMI_SITE_ID}
        ></Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <Providers>
          <Header />
          {children}
          <Footer />
          <AppOverlays />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
