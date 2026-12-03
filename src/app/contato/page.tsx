import { PageIntro } from "@/components/PageIntro";
import { WebPageStructuredData } from "@/components/WebPageStructuredData";
import { metadataForPage } from "@/data/seo";
import { siteLinks } from "@/data/site";

const title = "Contato Traders Automatizados | Canais oficiais";
const description = "Encontre o canal da NeuroLicence para projetos empresariais, a plataforma comercial dos produtos de trading ou o contato institucional.";

export const metadata = metadataForPage(title, description, "/contato/");

export default function ContactPage() {
  return (
    <main id="conteudo" className="route-page" data-route="contato" tabIndex={-1}>
      <WebPageStructuredData title={title} description={description} path="/contato/" />
      <PageIntro
        number="05"
        label="CONTATO"
        title="Fale com a equipe"
        accent="da Traders Automatizados."
        description="Escolha o canal conforme o assunto: desenvolvimento para empresas, produtos de trading ou contato institucional."
      />

      <section className="route-section" aria-labelledby="contact-options-title">
        <div className="shell mx-auto">
          <div className="route-section__heading">
            <p className="eyebrow"><span className="eyebrow__line" /> FALE COM A EQUIPE</p>
            <h2 className="section-title" id="contact-options-title">
              Qual assunto <span>você quer tratar?</span>
            </h2>
          </div>

          <div className="contact-options">
            <article className="contact-option" data-motion-reveal>
              <span className="company-principle__index">EMPRESAS</span>
              <h2>Desenvolvimento empresarial</h2>
              <p>
                Converse com a NeuroLicence sobre sistemas personalizados e automação de processos. E-mail oficial:{" "}
                <a className="contact-option__email" href={"mailto:" + siteLinks.neuroLicenceEmail}>{siteLinks.neuroLicenceEmail}</a>.
              </p>
              <a className="button button--primary" href={siteLinks.neuroLicence} target="_blank" rel="noopener noreferrer">
                Conhecer a NeuroLicence <span aria-hidden="true">↗</span>
              </a>
            </article>

            <article className="contact-option" data-motion-reveal>
              <span className="company-principle__index">TRADERS</span>
              <h2>Produtos de trading</h2>
              <p>Consulte recursos, planos, compatibilidade e regras de licença no canal comercial.</p>
              <a className="button button--outline" href={siteLinks.tradingProducts} target="_blank" rel="noopener noreferrer">
                Consultar produtos e planos <span aria-hidden="true">↗</span>
              </a>
            </article>

            <article className="contact-option" data-motion-reveal>
              <span className="company-principle__index">INSTITUCIONAL</span>
              <h2>Assuntos corporativos</h2>
              <p>Para propostas, parcerias ou outros assuntos da Traders Automatizados.</p>
              <a className="text-link contact-option__email" href={"mailto:" + siteLinks.institutionalEmail}>
                {siteLinks.institutionalEmail}
              </a>
              <a className="text-link" href={siteLinks.instagram} target="_blank" rel="noopener noreferrer">
                Instagram institucional <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
