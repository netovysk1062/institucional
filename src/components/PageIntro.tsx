type PageIntroProps = {
  number: string;
  label: string;
  title: string;
  accent: string;
  description: string;
};

export function PageIntro({ number, label, title, accent, description }: PageIntroProps) {
  return (
    <section className="page-intro" aria-labelledby="page-title">
      <div className="shell mx-auto">
        <div className="page-intro__grid">
          <div>
            <p className="eyebrow" data-motion-kicker>
              <span className="eyebrow__line" />
              {number} / {label}
            </p>
            <h1 className="page-intro__title" id="page-title" data-motion-title>
              {title} <span>{accent}</span>
            </h1>
          </div>
          <p className="page-intro__description" data-motion-summary>{description}</p>
        </div>
      </div>
    </section>
  );
}
