import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { RouteCTA } from "@/components/RouteCTA";
import { WebPageStructuredData } from "@/components/WebPageStructuredData";
import { metadataForPage } from "@/data/seo";
import { siteRoutes } from "@/data/site";

const title = "Página não encontrada | Traders Automatizados";
const description = "O endereço solicitado não corresponde a uma página da Traders Automatizados.";

export const metadata: Metadata = {
  ...metadataForPage(title, description, "/404.html", { index: false, follow: true }),
};

export default function NotFound() {
  return (
    <main id="conteudo" className="route-page" data-route="404" tabIndex={-1}>
      <WebPageStructuredData title={title} description={description} path="/404.html" />
      <PageIntro
        number="404"
        label="PÁGINA NÃO ENCONTRADA"
        title="Não encontramos"
        accent="essa página."
        description="Confira o endereço ou escolha um dos caminhos para continuar."
      />
      <section className="route-section" aria-label="Continue navegando">
        <div className="shell mx-auto">
          <RouteCTA
            eyebrow="CONTINUE NAVEGANDO"
            title="Volte ao site institucional."
            description="Acesse a apresentação da empresa ou explore as marcas e plataformas do ecossistema."
            actions={[
              { href: siteRoutes.home, label: "Ir para o início" },
              { href: siteRoutes.ecosystem, label: "Ver ecossistema" },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
