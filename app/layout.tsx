import { JgnextAssistant } from "@/components/jgnext-assistant";
import { AdminDataPill } from '@/components/admin-data-pill';
import { A11yPolish } from '@/components/a11y-polish';
import CookieConsent from '@/components/cookie-consent';
import { AppNav } from "@/components/app-nav";
import { OfflineSyncBanner } from "@/components/offline-sync-banner";
import { SwRegister } from "@/components/sw-register";
import type { Metadata } from "next";
import { Inter, Archivo } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import GuidePill from "@/components/guide-pill";

const body = Inter({ subsets: ["latin"], weight: ["400","700"], variable: "--font-sans", display: "swap" });
const display = Archivo({ subsets: ["latin"], weight: ["400","700"], variable: "--font-display", display: "swap" });

const SITE_URL = process.env.NEXTAUTH_URL?.replace(/\/$/, "") || "https://service-clinic.jgnext.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Service Clinic — Manutenção especializada para consultórios odontológicos",
  description: "Manutenção preventiva e corretiva de equipamentos odontológicos e revenda de peças. Atendemos Volta Redonda, Pinheiral, Barra Mansa, Resende e Barra do Piraí.",
  openGraph: {
    title: "Service Clinic — Seu equipamento pronto, sua clínica sempre aberta",
    description: "Manutenção especializada para consultórios odontológicos no Sul Fluminense.",
    images: ["/og-image.png"],
    url: SITE_URL,
    siteName: "Service Clinic",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Service Clinic",
    description: "Manutenção especializada para consultórios odontológicos no Sul Fluminense.",
    images: ["/og-image.png"],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Service Clinic",
  description: "Manutenção preventiva e corretiva de equipamentos odontológicos e revenda de peças.",
  url: SITE_URL,
  telephone: "+5524999467392",
  image: `${SITE_URL}/og-image.png`,
  areaServed: [
    { "@type": "City", name: "Volta Redonda" },
    { "@type": "City", name: "Pinheiral" },
    { "@type": "City", name: "Barra Mansa" },
    { "@type": "City", name: "Resende" },
    { "@type": "City", name: "Barra do Piraí" },
  ],
  address: {
    "@type": "PostalAddress",
    addressRegion: "RJ",
    addressCountry: "BR",
  },
  priceRange: "$",
};

export const viewport = { width: 'device-width', initialScale: 1, maximumScale: 5 };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${body.variable} ${display.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <A11yPolish />
        <Providers>
          <OfflineSyncBanner />
          <AppNav />
          {children}
        </Providers>
        <SwRegister />
        <JgnextAssistant />
        <CookieConsent />
        <GuidePill />
        <div className="py-3 text-center"><a href="https://www.jgnext.com" target="_blank" rel="noopener" className="inline-block rounded-full bg-black/80 px-3 py-1 text-[11px] text-white/80 hover:text-white transition-colors">Feito com JGNEXT</a></div>
        <AdminDataPill />
      </body>
    </html>
  );
}
