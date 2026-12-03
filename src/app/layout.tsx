import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteConfig, siteLinks } from "@/data/site";
import { MotionScene } from "@/motion/MotionScene";
import "../styles/global.css";
import "../styles/editorial.css";
import "../styles/react-enhancements.css";

const organizationId = new URL("#organization", siteConfig.url).href;
const websiteId = new URL("#website", siteConfig.url).href;
const socialImage = new URL("/og-cover.svg", siteConfig.url).href;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: siteConfig.url,
      email: siteLinks.institutionalEmail,
      sameAs: [siteLinks.instagram],
      brand: {
        "@type": "Brand",
        name: siteConfig.brand.name,
        url: siteConfig.brand.url,
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: siteConfig.name,
      url: siteConfig.url,
      inLanguage: "pt-BR",
      publisher: { "@id": organizationId },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Traders Automatizados | Engenharia que transforma ideias em tecnologia real",
    template: "%s",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    locale: "pt_BR",
    type: "website",
    siteName: siteConfig.name,
    title: "Traders Automatizados | Engenharia que transforma ideias em tecnologia real",
    description: siteConfig.description,
    url: siteConfig.url,
    images: [
      {
        url: socialImage,
        alt: "Traders Automatizados — engenharia, software e automação",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Traders Automatizados | Engenharia que transforma ideias em tecnologia real",
    description: siteConfig.description,
    images: [socialImage],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080a" },
    { media: "(prefers-color-scheme: light)", color: "#f4f6f9" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <meta name="author" content={siteConfig.name} />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <link
          rel="preload"
          href="/fonts/open-sans-v44-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/poppins-v24-500-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/poppins-v24-600-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <Script src="/theme-init.js" strategy="beforeInteractive" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Header />
        <MotionScene>{children}<Footer /></MotionScene>
      </body>
    </html>
  );
}
