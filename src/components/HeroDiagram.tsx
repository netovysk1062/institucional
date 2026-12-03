export function HeroDiagram() {
  return (
    <div
      className="hero-diagram"
      role="img"
      aria-label="Diagrama ilustrativo: a base de engenharia de software conecta tecnologia financeira, soluções empresariais da NeuroLicence e plataformas próprias."
    >
      <div className="hero-diagram__head">
        <span className="hero-diagram__eyebrow">ECOSSISTEMA TECNOLÓGICO</span>
        <span className="hero-diagram__index">MAPA DE SISTEMAS</span>
      </div>
      <div className="hero-diagram__map">
        <svg className="hero-diagram__connections" viewBox="0 0 540 350" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="path-gradient" x1="270" y1="50" x2="270" y2="300" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3080F0" stopOpacity=".12" />
              <stop offset=".5" stopColor="#3080F0" stopOpacity=".72" />
              <stop offset="1" stopColor="#3020A0" stopOpacity=".5" />
            </linearGradient>
          </defs>
          <path d="M270 79V132M128 175H196M344 175H412M270 218V271" stroke="url(#path-gradient)" strokeWidth="1.5" />
          <circle cx="270" cy="106" r="3" fill="#3080F0" />
          <circle cx="165" cy="175" r="3" fill="#3080F0" />
          <circle cx="375" cy="175" r="3" fill="#3020A0" />
          <circle cx="270" cy="244" r="3" fill="#3020A0" />
        </svg>
        <div className="diagram-node diagram-node--top" data-motion-node>
          <span className="diagram-node__number">01 / FINANCEIRO</span>
          <span className="diagram-node__label">Trading · MQL5</span>
        </div>
        <div className="diagram-node diagram-node--left" data-motion-node>
          <span className="diagram-node__number">02 / EMPRESAS</span>
          <span className="diagram-node__label">Sistemas · NeuroLicence</span>
        </div>
        <div className="diagram-node diagram-node--right" data-motion-node>
          <span className="diagram-node__number">03 / INFRAESTRUTURA</span>
          <span className="diagram-node__label">HUB do Parceiro</span>
        </div>
        <div className="diagram-node diagram-node--bottom" data-motion-node>
          <span className="diagram-node__number">BASE TÉCNICA</span>
          <span className="diagram-node__label">Engenharia de software</span>
        </div>
        <div className="diagram-core" data-motion-core>
          <span className="diagram-core__orbit diagram-core__orbit--outer" />
          <span className="diagram-core__orbit diagram-core__orbit--inner" />
          <img
            className="diagram-core__logo"
            src="/assets/logo-160.webp"
            width="160"
            height="160"
            alt=""
            loading="eager"
            decoding="async"
          />
          <span className="diagram-core__caption">NÚCLEO TÉCNICO</span>
        </div>
      </div>
      <div className="hero-diagram__foot">
        <span className="hero-diagram__status"><span /> ESTRUTURA CONECTADA</span>
        <span className="hero-diagram__footnote">FINANCEIRO&nbsp; · &nbsp;EMPRESARIAL&nbsp; · &nbsp;PLATAFORMAS</span>
      </div>
    </div>
  );
}
