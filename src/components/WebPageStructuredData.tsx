import { siteConfig } from "@/data/site";

export function WebPageStructuredData({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const canonical = new URL(path, siteConfig.url).href;
  const data = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": canonical + "#webpage",
    name: title,
    description,
    url: canonical,
    inLanguage: "pt-BR",
    isPartOf: { "@id": new URL("#website", siteConfig.url).href },
    about: { "@id": new URL("#organization", siteConfig.url).href },
    primaryImageOfPage: new URL("/og-cover.svg", siteConfig.url).href,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
