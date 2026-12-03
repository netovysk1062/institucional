import { HeroDiagram } from "@/components/HeroDiagram";
import { WebPageStructuredData } from "@/components/WebPageStructuredData";
import { siteLinks, siteRoutes } from "@/data/site";

function HomeHero() {
  return (
    <section className="hero-section" id="topo" data-home-motion aria-labelledby="hero-title">
      <div className="hero-section__glow" aria-hidden="true" />
      <div className="shell hero-section__inner mx-auto grid items-center gap-12 lg:grid-cols-2">
        <div className="hero-copy">
          <p className="eyebrow hero-copy__eyebrow" data-motion-kicker>
            <span className="eyebrow__line" /> SOFTWARE HOUSE · MERCADOS E EMPRESAS
          </p>
          <h1 className="hero-copy__title" id="hero-title" data-motion-title>
            <span>Software</span>
            <span className="hero-copy__accent">para mercados</span>
            <span>e empresas.</span>
          </h1>
          <p className="hero-copy__summary" data-motion-summary>
            Produtos próprios, automação de estratégias financeiras e software empresarial, desenvolvidos sob a mesma base de engenharia.
          </p>
          <div className="hero-copy__actions" data-motion-actions>
            <a className="button button--primary" href={siteLinks.tradingProducts} target="_blank" rel="noopener noreferrer">
              Produtos para traders <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link hero-copy__business-link" href={siteLinks.neuroLicence} target="_blank" rel="noopener noreferrer">
              Soluções para empresas <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="hero-copy__note" data-motion-summary>
            <span className="hero-copy__note-line" aria-hidden="true" /> Produtos próprios <span aria-hidden="true">/</span> Sistemas empresariais <span aria-hidden="true">/</span> Plataformas digitais
          </p>
        </div>

        <div className="hero-art" data-motion-art>
          <HeroDiagram />
        </div>
      </div>
      <a className="hero-scroll" href="#ecossistema">
        <span className="hero-scroll__label">Explore o ecossistema</span>
        <span className="hero-scroll__line" aria-hidden="true" />
      </a>
    </section>
  );
}

function MotionBridge() {
  return (
    <section className="motion-bridge" aria-hidden="true">
      <div className="motion-bridge__grid" />
      <div className="motion-bridge__orb"><img src="/assets/logo-160.webp" width="72" height="72" alt="" /></div>
      <span className="motion-bridge__index">TRADERS AUTOMATIZADOS / 01—03</span>
      <div className="motion-bridge__words">
        <span>MERCADOS</span>
        <span>EMPRESAS</span>
        <span>PLATAFORMAS</span>
      </div>
      <span className="motion-bridge__hint">ENGENHARIA PARA CADA CONTEXTO</span>
      <span className="motion-bridge__cue">ROLE PARA AVANÇAR</span>
      <span className="motion-bridge__progress" />
    </section>
  );
}

function CompanySection() {
  return (
    <section className="company-section section-space" id="empresa" aria-labelledby="company-title">
      <div className="shell mx-auto">
        <div className="company-section__grid grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <div className="section-intro">
            <p className="eyebrow"><span className="eyebrow__line" /> A EMPRESA</p>
            <h2 className="section-title" id="company-title">
              Uma base técnica. <span>Diferentes contextos.</span>
            </h2>
            <div className="company-section__visual" aria-hidden="true">
              <div className="company-section__visual-numbers">
                <span>01</span><span>02</span><span>03</span>
              </div>
              <span className="company-section__visual-label">TRÊS FRENTES · UMA BASE TÉCNICA</span>
              <span className="company-section__visual-track"><span /></span>
            </div>
          </div>

          <div className="company-section__copy" data-motion-reveal>
            <p className="lead-copy">
              A Traders Automatizados nasceu da engenharia algorítmica aplicada à automação de estratégias de trading.
            </p>
            <p className="body-copy">
              Essa base de engenharia também sustenta o desenvolvimento de software empresarial e plataformas digitais. A expansão amplia a atuação sem substituir a frente financeira original.
            </p>
            <div className="principles">
              <article className="principle" data-company-step>
                <span className="principle__index">01</span>
                <div>
                  <h3>Tecnologia financeira</h3>
                  <p>Engenharia algorítmica, MQL5 e automação de estratégias para traders.</p>
                </div>
              </article>
              <article className="principle" data-company-step>
                <span className="principle__index">02</span>
                <div>
                  <h3>Software empresarial</h3>
                  <p>Sistemas e automação de operações pela marca especializada NeuroLicence.</p>
                </div>
              </article>
              <article className="principle" data-company-step>
                <span className="principle__index">03</span>
                <div>
                  <h3>Plataformas próprias</h3>
                  <p>TAPF e HUB do Parceiro compõem a infraestrutura digital do ecossistema.</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EcosystemSection() {
  return (
    <section className="ecosystem-section section-space" id="ecossistema" aria-labelledby="ecosystem-title">
      <div className="shell mx-auto">
        <div className="section-heading section-heading--split" data-motion-reveal>
          <div>
            <p className="eyebrow"><span className="eyebrow__line" /> MARCAS, PRODUTOS E PLATAFORMAS</p>
            <h2 className="section-title" id="ecosystem-title">
              Tecnologia pensada <span>para cada operação.</span>
            </h2>
          </div>
          <p className="section-heading__aside body-copy">
            Da automação financeira aos sistemas empresariais e às plataformas próprias, cada solução atende a um contexto específico.
          </p>
        </div>

        <div className="ecosystem-showcase">
          <article className="ecosystem-showcase__item" data-motion-reveal>
            <div className="ecosystem-showcase__art ecosystem-showcase__art--business" aria-hidden="true">
              <div className="showcase-art__cap"><span>FLUXOS / SISTEMAS</span><span>01</span></div>
              <svg viewBox="0 0 680 400" fill="none" aria-hidden="true">
                <path className="showcase-gridline" d="M0 80H680M0 160H680M0 240H680M0 320H680M136 0V400M272 0V400M408 0V400M544 0V400" />
                <path className="showcase-path" d="M115 210h104m0 0 38-76h109m0 0 46 76h148" />
                <rect className="showcase-module" x="54" y="168" width="122" height="84" rx="2" />
                <rect className="showcase-module" x="258" y="92" width="122" height="84" rx="2" />
                <rect className="showcase-module" x="486" y="168" width="140" height="84" rx="2" />
                <circle className="showcase-point" cx="115" cy="210" r="7" />
                <circle className="showcase-point" cx="319" cy="134" r="7" />
                <circle className="showcase-point" cx="556" cy="210" r="7" />
                <path className="showcase-detail" d="M78 232h68m-68-15h46m158-5h70m-70-15h48m190 35h90m-90-15h58" />
              </svg>
              <span className="showcase-art__foot">AUTOMAÇÃO EMPRESARIAL <span>↗</span></span>
            </div>
            <div className="ecosystem-showcase__copy">
              <p className="eyebrow"><span className="eyebrow__line" /> EMPRESAS · NEUROLICENCE</p>
              <h3>Sistemas que acompanham o trabalho real.</h3>
              <p>Sistemas personalizados e automação de processos para negócios, desenvolvidos pela marca empresarial do ecossistema.</p>
              <a className="text-link" href={siteLinks.neuroLicence} target="_blank" rel="noopener noreferrer">
                Conhecer a NeuroLicence <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>

          <article className="ecosystem-showcase__item" data-motion-reveal>
            <div className="ecosystem-showcase__art ecosystem-showcase__art--trading" aria-hidden="true">
              <div className="showcase-art__cap"><span>LEITURA / EXECUÇÃO</span><span>02</span></div>
              <svg viewBox="0 0 680 400" fill="none" aria-hidden="true">
                <path className="showcase-gridline" d="M0 80H680M0 160H680M0 240H680M0 320H680M136 0V400M272 0V400M408 0V400M544 0V400" />
                <path className="showcase-chart-area" d="M0 275 76 264 130 226 184 246 240 190 292 207 345 158 400 176 450 126 510 144 570 92 625 115 680 62V400H0Z" />
                <path className="showcase-chart-line" d="M0 275 76 264 130 226 184 246 240 190 292 207 345 158 400 176 450 126 510 144 570 92 625 115 680 62" />
                <path className="showcase-detail" d="M88 285v-45m24 54v-76m24 52v-72m24 58v-42m24 44v-96m24 100v-64m24 71v-89m24 99v-48m24 18v-82m24 69v-45m24 36v-73m24 47V99m24 66v-43m24 14V87" />
              </svg>
              <span className="showcase-art__foot">TEORIA DOS CICLOS · PCM <span>↗</span></span>
            </div>
            <div className="ecosystem-showcase__copy">
              <p className="eyebrow"><span className="eyebrow__line" /> TRADERS · METATRADER 5</p>
              <h3>Estratégias traduzidas em ferramentas.</h3>
              <p>FiboMat automatiza etapas da execução no MetaTrader 5. CycleFX PRO reúne Teoria dos Ciclos e PCM quantitativo. Ambos são produtos próprios para traders.</p>
              <a className="text-link" href={siteLinks.tradingProducts} target="_blank" rel="noopener noreferrer">
                Consultar produtos e licenças <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>

          <article className="ecosystem-showcase__item" data-motion-reveal>
            <div className="ecosystem-showcase__art ecosystem-showcase__art--platform" aria-hidden="true">
              <div className="showcase-art__cap"><span>ACESSO / ECOSSISTEMA</span><span>03</span></div>
              <svg viewBox="0 0 680 400" fill="none" aria-hidden="true">
                <path className="showcase-gridline" d="M0 80H680M0 160H680M0 240H680M0 320H680M136 0V400M272 0V400M408 0V400M544 0V400" />
                <path className="showcase-path" d="M340 200V93m0 107L152 298m188-98 188 98" />
                <rect className="showcase-platform-node" x="280" y="148" width="120" height="104" rx="2" />
                <rect className="showcase-module" x="83" y="270" width="138" height="58" rx="2" />
                <rect className="showcase-module" x="459" y="270" width="138" height="58" rx="2" />
                <circle className="showcase-point" cx="340" cy="94" r="7" />
                <circle className="showcase-point" cx="152" cy="298" r="7" />
                <circle className="showcase-point" cx="528" cy="298" r="7" />
                <path className="showcase-detail" d="M306 184h68m-68 18h42m-42 18h56m-202 12h82m-82 16h52m294-16h82m-82 16h52" />
                <image href="/assets/logo-160.webp" x="314" y="164" width="52" height="52" preserveAspectRatio="xMidYMid meet" />
              </svg>
              <span className="showcase-art__foot">TAPF · HUB DO PARCEIRO <span>↗</span></span>
            </div>
            <div className="ecosystem-showcase__copy">
              <p className="eyebrow"><span className="eyebrow__line" /> PLATAFORMAS PRÓPRIAS</p>
              <h3>Produtos, licenças e suporte conectados.</h3>
              <p>Na TAPF, traders consultam produtos, planos e licenças. No HUB, acompanham licenças, dados, relatórios e conteúdo de suporte.</p>
              <a className="text-link" href={siteLinks.partnerHub} target="_blank" rel="noopener noreferrer">
                Acessar o HUB do Parceiro <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function EngineeringSection() {
  return (
    <section className="engineering-section section-space" id="engenharia" aria-labelledby="engineering-title">
      <div className="shell mx-auto">
        <div className="engineering-section__layout grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="engineering-section__intro" data-motion-reveal>
            <p className="eyebrow"><span className="eyebrow__line" /> ENGENHARIA DE SOFTWARE</p>
            <h2 className="section-title" id="engineering-title">
              Competências comuns. <span>Aplicações distintas.</span>
            </h2>
            <p className="body-copy engineering-section__body">
              A engenharia de software é a base técnica. Sistemas empresariais pela NeuroLicence e tecnologia financeira para trading seguem objetivos, públicos e escopos próprios.
            </p>
            <div className="engineering-section__tags" aria-label="Frentes de atuação">
              <span>EMPRESARIAL · Full Stack</span>
              <span>EMPRESARIAL · APIs e processos</span>
              <span>FINANCEIRO · MQL5 e trading algorítmico</span>
              <span>PLATAFORMAS · TAPF e HUB</span>
            </div>
          </div>
          <div className="capability-list">
            <article className="capability" data-motion-reveal>
              <span className="capability__icon" aria-hidden="true">
                <svg viewBox="0 0 28 28" fill="none">
                  <rect x="3.5" y="5" width="21" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M10 23h8M14 19v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
              <div className="capability__body">
                <h3>Engenharia Full Stack empresarial</h3>
                <p>Aplicações web, sistemas personalizados e ferramentas digitais para operações empresariais.</p>
              </div>
              <span className="capability__arrow" aria-hidden="true">↗</span>
            </article>
            <article className="capability" data-motion-reveal>
              <span className="capability__icon" aria-hidden="true">
                <svg viewBox="0 0 28 28" fill="none">
                  <circle cx="6" cy="14" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="22" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="22" cy="21" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="m8.2 12.9 11.4-4.8M8.2 15.1l11.4 4.8" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
              <div className="capability__body">
                <h3>APIs &amp; automação empresarial</h3>
                <p>APIs, bancos de dados e integrações conectam sistemas e automatizam processos operacionais e administrativos.</p>
              </div>
              <span className="capability__arrow" aria-hidden="true">↗</span>
            </article>
            <article className="capability" data-motion-reveal>
              <span className="capability__icon" aria-hidden="true">
                <svg viewBox="0 0 28 28" fill="none">
                  <path d="M4 21V7l6 6 6-6v14M16 21V7h3.5a4.5 4.5 0 0 1 0 9H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div className="capability__body">
                <h3>Engenharia algorítmica financeira</h3>
                <p>Automação de estratégias de trading com MQL5, Expert Advisors e MetaTrader 5.</p>
              </div>
              <span className="capability__arrow" aria-hidden="true">↗</span>
            </article>
            <article className="capability" data-motion-reveal>
              <span className="capability__icon" aria-hidden="true">
                <svg viewBox="0 0 28 28" fill="none">
                  <rect x="4" y="4" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="16" y="4" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="4" y="16" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="16" y="16" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
              <div className="capability__body">
                <h3>Plataformas e infraestrutura</h3>
                <p>TAPF e HUB do Parceiro formam a frente própria de infraestrutura digital do ecossistema.</p>
              </div>
              <span className="capability__arrow" aria-hidden="true">↗</span>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="contact-section section-space" id="contato" aria-labelledby="contact-title">
      <div className="shell mx-auto">
        <div className="contact-panel">
          <div className="contact-panel__glow" aria-hidden="true" />
          <div className="contact-panel__content" data-motion-reveal>
            <p className="eyebrow"><span className="eyebrow__line" /> PRÓXIMA CONVERSA</p>
            <h2 className="section-title" id="contact-title">
              Tem um projeto <span>em mente?</span>
            </h2>
            <p className="body-copy">
              Fale com a equipe sobre uma necessidade empresarial ou escolha o canal adequado na página de contato.
            </p>
          </div>
          <div className="contact-panel__actions" data-motion-reveal>
            <a className="button button--primary" href={siteLinks.neuroLicence} target="_blank" rel="noopener noreferrer">
              Conhecer a NeuroLicence <span aria-hidden="true">↗</span>
            </a>
            <a className="button button--outline" href={siteRoutes.contact}>
              Ver canais de contato <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main id="conteudo" className="home-page" data-route="home" tabIndex={-1}>
      <WebPageStructuredData
        title="Traders Automatizados | Engenharia que transforma ideias em tecnologia real"
        description="Soluções da Traders Automatizados para automatizar estratégias de trading e processos empresariais."
        path="/"
      />
      <HomeHero />
      <MotionBridge />
      <CompanySection />
      <EcosystemSection />
      <EngineeringSection />
      <ContactSection />
    </main>
  );
}
