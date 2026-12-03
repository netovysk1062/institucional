import { LanyardBadge } from "@/components/LanyardBadge";
import { PageIntro } from "@/components/PageIntro";
import { RouteCTA } from "@/components/RouteCTA";
import { WebPageStructuredData } from "@/components/WebPageStructuredData";
import { metadataForPage } from "@/data/seo";
import { siteRoutes } from "@/data/site";

const title = "História da Traders Automatizados | Empresa";
const description = "Conheça a origem da Traders Automatizados no mercado financeiro e a expansão para software e processos empresariais.";

export const metadata = metadataForPage(title, description, "/empresa/");

export default function CompanyPage() {
  return (
    <main id="conteudo" className="route-page" data-route="empresa" tabIndex={-1}>
      <WebPageStructuredData title={title} description={description} path="/empresa/" />
      <PageIntro
        number="01"
        label="EMPRESA"
        title="Do trading"
        accent="ao software empresarial."
        description="A empresa começou no mercado financeiro e ampliou sua atuação para atender também processos de negócio."
      />

      <section className="route-section" aria-labelledby="company-overview-title">
        <div className="shell mx-auto">
          <div className="company-summary">
            <div className="company-summary__identity">
              <p className="eyebrow"><span className="eyebrow__line" /> QUEM SOMOS</p>
              <h2 className="section-title" id="company-overview-title">
                Como a empresa <span>ampliou seu trabalho.</span>
              </h2>
              <LanyardBadge />
            </div>
            <div className="company-summary__copy" data-motion-reveal>
              <p className="lead-copy">
                A Traders Automatizados surgiu para desenvolver soluções que automatizam estratégias de trading.
              </p>
              <p className="body-copy">
                Ao longo de mais de dois anos de atuação, ampliamos o trabalho para o desenvolvimento de softwares e plataformas digitais e a automação de processos comerciais e empresariais. A tecnologia para o mercado financeiro continua ativa ao lado dessa nova frente.
              </p>
            </div>
          </div>

          <div className="company-principles" role="group" aria-label="Frentes da Traders Automatizados">
            <article className="company-principle" data-motion-reveal>
              <span className="company-principle__index">FINANCEIRO</span>
              <h3>Engenharia algorítmica</h3>
              <p>Automação de estratégias financeiras no MetaTrader 5.</p>
            </article>
            <article className="company-principle" data-motion-reveal>
              <span className="company-principle__index">EMPRESARIAL</span>
              <h3>Software e processos</h3>
              <p>Sistemas personalizados e automação empresarial pela marca especializada NeuroLicence.</p>
            </article>
            <article className="company-principle" data-motion-reveal>
              <span className="company-principle__index">PLATAFORMAS</span>
              <h3>Ecossistema digital</h3>
              <p>Soluções próprias que incluem a plataforma TAPF e o HUB do Parceiro.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="route-section route-section--raised" aria-labelledby="company-next-title">
        <div className="shell mx-auto">
          <RouteCTA
            eyebrow="CONTINUE EXPLORANDO"
            title="Conheça marcas, produtos e plataformas."
            description="O Ecossistema organiza os acessos. Em Projetos, você encontra o que cada produto faz."
            actions={[
              { href: siteRoutes.ecosystem, label: "Ver o ecossistema" },
              { href: siteRoutes.projects, label: "Ver projetos" },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
