import { PageIntro } from "@/components/PageIntro";
import { RouteCTA } from "@/components/RouteCTA";
import { WebPageStructuredData } from "@/components/WebPageStructuredData";
import { metadataForPage } from "@/data/seo";
import { siteRoutes } from "@/data/site";

const title = "Processo de desenvolvimento | Traders Automatizados";
const description = "Veja como a Traders Automatizados analisa necessidades, define escopo, desenvolve soluções e testa os fluxos previstos em cada projeto.";

export const metadata = metadataForPage(title, description, "/engenharia/");

export default function EngineeringPage() {
  return (
    <main id="conteudo" className="route-page" data-route="engenharia" tabIndex={-1}>
      <WebPageStructuredData title={title} description={description} path="/engenharia/" />
      <PageIntro
        number="04"
        label="ENGENHARIA"
        title="Como transformamos"
        accent="necessidades em software."
        description="Conheça as etapas de desenvolvimento e os tipos de solução que construímos."
      />

      <section className="route-section" aria-labelledby="engineering-capabilities-title">
        <div className="shell mx-auto">
          <div className="route-section__heading">
            <p className="eyebrow"><span className="eyebrow__line" /> EXEMPLOS DE APLICAÇÃO</p>
            <h2 className="section-title" id="engineering-capabilities-title">
              Sistemas e automações <span>para tarefas reais.</span>
            </h2>
            <p className="body-copy">
              A necessidade define o que será desenvolvido. Estes exemplos mostram os tipos de problema que a engenharia pode resolver.
            </p>
          </div>

          <div className="technology-grid">
            <article className="technology-card" data-motion-reveal>
              <span className="technology-card__index">01 / SOFTWARE EMPRESARIAL</span>
              <h3>Aplicações e integrações</h3>
              <p>Desenvolvemos sistemas web e conectamos ferramentas por APIs e bancos de dados para automatizar tarefas comerciais e administrativas.</p>
              <div className="technology-card__tags" role="group" aria-label="Áreas de desenvolvimento">
                <span>Sistemas web</span><span>APIs</span><span>Automações</span>
              </div>
            </article>
            <article className="technology-card" data-motion-reveal>
              <span className="technology-card__index">02 / PRODUTOS FINANCEIROS</span>
              <h3>Automação para MetaTrader 5</h3>
              <p>Com MQL5, desenvolvemos ferramentas de execução baseadas em regras operacionais. FiboMat e CycleFX PRO são produtos próprios para essa plataforma.</p>
              <div className="technology-card__tags" role="group" aria-label="Tecnologias e produtos">
                <span>MQL5</span><span>MetaTrader 5</span><span>FiboMat</span><span>CycleFX PRO</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="route-section" aria-labelledby="engineering-method-title">
        <div className="shell mx-auto">
          <div className="route-section__heading">
            <p className="eyebrow"><span className="eyebrow__line" /> ETAPAS DE DESENVOLVIMENTO</p>
            <h2 className="section-title" id="engineering-method-title">
              Da rotina descrita <span>à validação.</span>
            </h2>
            <p className="body-copy">Antes de começar, alinhamos o que será feito e como a entrega será verificada. As etapas acompanham o escopo de cada projeto.</p>
          </div>
          <ol className="company-process">
            <li className="process-step" data-motion-reveal><h3>Entender a rotina</h3><p>Conversamos sobre a tarefa, quem vai usar a solução e o ambiente atual.</p></li>
            <li className="process-step" data-motion-reveal><h3>Definir a solução</h3><p>Combinamos o escopo, as integrações necessárias e os critérios de aceite.</p></li>
            <li className="process-step" data-motion-reveal><h3>Desenvolver</h3><p>Construímos as telas, regras, integrações ou automações previstas.</p></li>
            <li className="process-step" data-motion-reveal><h3>Testar</h3><p>Verificamos os fluxos principais e as integrações no ambiente previsto.</p></li>
            <li className="process-step" data-motion-reveal><h3>Entregar</h3><p>Disponibilizamos a solução e orientamos o uso conforme o combinado.</p></li>
          </ol>
        </div>
      </section>

      <section className="route-section route-section--raised" aria-label="Próximas etapas">
        <div className="shell mx-auto">
          <RouteCTA
            eyebrow="PRÓXIMAS ETAPAS"
            title="Quer conversar sobre um projeto?"
            description="Fale com a equipe ou veja em detalhe as ferramentas desenvolvidas para trading."
            actions={[
              { href: siteRoutes.contact, label: "Falar com a equipe" },
              { href: siteRoutes.projects, label: "Ver produtos" },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
