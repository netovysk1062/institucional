import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

const socialImage = new URL("/og-cover.svg", siteConfig.url).href;
const socialImageAlt = "Traders Automatizados — engenharia, software e automação";

export function metadataForPage(title: string, description: string, path: string, robots?: Metadata["robots"]): Metadata {
  return {
    title,
    description,
    robots,
    alternates: { canonical: path },
    openGraph: {
      locale: "pt_BR",
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url: new URL(path, siteConfig.url).href,
      images: [{ url: socialImage, alt: socialImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}
