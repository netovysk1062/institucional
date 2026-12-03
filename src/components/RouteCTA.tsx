type CTAAction = {
  href: string;
  label: string;
};

export function RouteCTA({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions: CTAAction[];
}) {
  return (
    <div className="route-cta" data-motion-reveal>
      <div>
        <p className="eyebrow"><span className="eyebrow__line" /> {eyebrow}</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="route-cta__actions">
        {actions.map((action, index) => (
          <a
            className={"button " + (index === 0 ? "button--primary" : "button--outline")}
            href={action.href}
            key={action.href}
          >
            {action.label} <span aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </div>
  );
}
