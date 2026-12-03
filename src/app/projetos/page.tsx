import { PageIntro } from "@/components/PageIntro";
import { WebPageStructuredData } from "@/components/WebPageStructuredData";
import { WorkGrid } from "@/components/WorkGrid";
import { metadataForPage } from "@/data/seo";

const title = "Produtos e plataformas | Traders Automatizados";
const description = "Conheça o FiboMat, o CycleFX PRO, a plataforma TAPF e o HUB do Parceiro, com detalhes de uso e acesso.";

export const metadata = metadataForPage(title, description, "/projetos/");

export default function ProjectsPage() {
  return (
    <main id="conteudo" className="route-page" data-route="projetos" tabIndex={-1}>
      <WebPageStructuredData title={title} description={description} path="/projetos/" />
      <PageIntro
        number="03"
        label="PROJETOS"
        title="Produtos e plataformas"
        accent="do ecossistema."
        description="Veja como funcionam as ferramentas de trading, onde consultar planos e licenças e o que você encontra no HUB do Parceiro."
      />

      <section className="route-section" aria-labelledby="projects-list-title">
        <div className="shell mx-auto">
          <div className="route-section__heading">
            <p className="eyebrow"><span className="eyebrow__line" /> PRODUTOS E ACESSOS</p>
            <h2 className="section-title" id="projects-list-title">
              O que cada produto <span>permite fazer.</span>
            </h2>
            <p className="body-copy">
              Consulte a função de cada solução e siga para a plataforma indicada para ver informações atualizadas.
            </p>
          </div>

          <WorkGrid />
          <p className="experience-disclaimer">
            O uso de ferramentas de trading envolve risco de mercado. Automação não elimina esse risco nem garante resultados financeiros.
          </p>
        </div>
      </section>
    </main>
  );
}
