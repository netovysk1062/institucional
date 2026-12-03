import { PageIntro } from "@/components/PageIntro";
import { RouteCTA } from "@/components/RouteCTA";
import { WebPageStructuredData } from "@/components/WebPageStructuredData";
import { metadataForPage } from "@/data/seo";
import { siteLinks, siteRoutes } from "@/data/site";

const title = "Marcas e plataformas | Traders Automatizados";
const description = "Encontre a NeuroLicence para soluções empresariais, FiboMat e CycleFX PRO para traders e os acessos ao HUB do Parceiro.";

export const metadata = metadataForPage(title, description, "/ecossistema/");

function EcosystemCard({
  label,
  eyebrow,
  title,
  description,
  href,
  action,
  kind,
}: {
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  action: string;
  kind: "neuro" | "trading" | "platform";
}) {
  return (
    <article className={"ecosystem-card ecosystem-overview__card ecosystem-card--" + kind} data-motion-reveal>
      <div className="ecosystem-card__top">
        <span className="card-index">{label}</span>
        <span className="card-arrow" aria-hidden="true">↗</span>
      </div>
      <div className="ecosystem-card__main">
        <div className={"ecosystem-card__symbol ecosystem-card__symbol--" + kind} aria-hidden="true">
          {kind === "neuro" && (
            <svg viewBox="0 0 40 40" fill="none">
              <path d="M9 29V11l11 12 11-12v18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="11" r="2" fill="currentColor" />
              <circle cx="31" cy="11" r="2" fill="currentColor" />
            </svg>
          )}
          {kind === "trading" && (
            <svg viewBox="0 0 40 40" fill="none">
              <path d="M7 29h26M9 24l7-8 6 5 9-11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="31" cy="10" r="2.4" fill="currentColor" />
            </svg>
          )}
          {kind === "platform" && (
            <svg viewBox="0 0 40 40" fill="none">
              <rect x="7" y="8" width="26" height="10" rx="3" stroke="currentColor" strokeWidth="1.6" />
              <rect x="7" y="22" width="26" height="10" rx="3" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="13" cy="13" r="1.5" fill="currentColor" />
              <circle cx="13" cy="27" r="1.5" fill="currentColor" />
              <path d="M19 13h8M19 27h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          )}
        </div>
        <p className="eyebrow eyebrow--small">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <a className="ecosystem-card__link" href={href} target="_blank" rel="noopener noreferrer">
        {action} <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

export default function EcosystemPage() {
  return (
    <main id="conteudo" className="route-page" data-route="ecossistema" tabIndex={-1}>
      <WebPageStructuredData title={title} description={description} path="/ecossistema/" />
      <PageIntro
        number="02"
        label="ECOSSISTEMA"
        title="Marcas, produtos e"
        accent="plataformas do ecossistema."
        description="Encontre a marca de desenvolvimento empresarial, os produtos para trading e os acessos às plataformas da Traders Automatizados."
      />

      <section className="route-section" aria-labelledby="ecosystem-map-title">
        <div className="shell mx-auto">
          <div className="route-section__heading">
            <p className="eyebrow"><span className="eyebrow__line" /> EXPLORE O ECOSSISTEMA</p>
            <h2 className="section-title" id="ecosystem-map-title">
              O que você <span>está procurando?</span>
            </h2>
            <p className="body-copy">Cada opção leva ao serviço ou à plataforma voltada ao seu uso.</p>
          </div>

          <div className="ecosystem-overview" role="group" aria-label="Três frentes do ecossistema Traders Automatizados">
            <div className="ecosystem-overview__core" data-motion-reveal>
              <img src="/assets/logo-160.webp" width="160" height="160" alt="" loading="lazy" decoding="async" />
              <span id="ecosystem-core-label">Traders Automatizados</span>
            </div>
            <EcosystemCard
              label="PARA EMPRESAS"
              eyebrow="DESENVOLVIMENTO EMPRESARIAL"
              title="NeuroLicence"
              description="A marca de desenvolvimento empresarial da Traders Automatizados LTDA. Conheça os sistemas personalizados e as automações para negócios."
              href={siteLinks.neuroLicence}
              action="Conhecer soluções empresariais"
              kind="neuro"
            />
            <EcosystemCard
              label="PARA TRADERS"
              eyebrow="AUTOMAÇÃO NO METATRADER 5"
              title="FiboMat e CycleFX PRO"
              description="O FiboMat automatiza etapas da execução no MetaTrader 5. O CycleFX PRO reúne Teoria dos Ciclos e PCM quantitativo. Ambos são voltados a traders."
              href={siteLinks.tradingProducts}
              action="Consultar produtos e licenças"
              kind="trading"
            />
            <EcosystemCard
              label="ACESSO E ACOMPANHAMENTO"
              eyebrow="PLATAFORMAS DA TRADERS AUTOMATIZADOS"
              title="Ecossistema & HUB do Parceiro"
              description="Na TAPF, traders consultam produtos, planos e licenças. No HUB do Parceiro, acompanham a licença, consultam dados e relatórios e acessam suporte e conteúdo técnico."
              href={siteLinks.partnerHub}
              action="Abrir o HUB do Parceiro"
              kind="platform"
            />
          </div>
        </div>
      </section>

      <section className="route-section" aria-label="Continue explorando">
        <div className="shell mx-auto">
          <RouteCTA
            eyebrow="PRÓXIMA ETAPA"
            title="Quer conhecer as funções de cada produto?"
            description="A página Projetos reúne descrições mais detalhadas dos produtos e plataformas."
            actions={[
              { href: siteRoutes.projects, label: "Ver projetos" },
              { href: siteRoutes.contact, label: "Falar com a equipe" },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
