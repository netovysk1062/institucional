"use client";

import { useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { siteLinks } from "@/data/site";
import { useMotionPreference } from "@/motion/useMotionPreference";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Product = {
  id: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  action: string;
  artwork: "fibomat" | "cycle" | "tapf" | "hub";
};

const products: Product[] = [
  {
    id: "fibomat",
    index: "01 / TRADING ALGORÍTMICO · METATRADER 5",
    title: "FiboMat",
    description: "O FiboMat automatiza etapas repetitivas da execução no MetaTrader 5. A leitura operacional continua com o trader.",
    tags: ["Automação financeira", "MetaTrader 5", "MQL5"],
    href: siteLinks.tradingProducts,
    action: "Ver FiboMat e suas condições",
    artwork: "fibomat",
  },
  {
    id: "cyclefx",
    index: "02 / TEORIA DOS CICLOS · PCM",
    title: "CycleFX PRO",
    description: "O CycleFX PRO reúne Teoria dos Ciclos e PCM quantitativo para analisar o contexto, definir parâmetros e executar no MetaTrader 5.",
    tags: ["Teoria dos Ciclos", "PCM", "MetaTrader 5"],
    href: siteLinks.tradingProducts,
    action: "Ver CycleFX PRO e suas condições",
    artwork: "cycle",
  },
  {
    id: "tapf",
    index: "03 / PLATAFORMA COMERCIAL · TAPF",
    title: "Plataforma TAPF",
    description: "Na plataforma comercial, traders consultam os produtos disponíveis, comparam planos e conferem as condições de licença atualizadas.",
    tags: ["Produtos", "Planos", "Licenças"],
    href: siteLinks.tradingProducts,
    action: "Consultar catálogo e licenças",
    artwork: "tapf",
  },
  {
    id: "hub",
    index: "04 / PAINEL DO PARCEIRO · HUB",
    title: "HUB do Parceiro",
    description: "O painel permite acompanhar o status da licença e da conta, consultar dados e relatórios e acessar suporte e conteúdo técnico do ecossistema.",
    tags: ["Acompanhamento", "Suporte", "Conteúdo técnico"],
    href: siteLinks.partnerHub,
    action: "Abrir o HUB do Parceiro",
    artwork: "hub",
  },
];

function ProductArtwork({ kind }: { kind: Product["artwork"] }) {
  if (kind === "fibomat") {
    return (
      <svg viewBox="0 0 280 116" fill="none" aria-hidden="true">
        <path d="M12 82h42l18-27 22 16 24-35 22 25 24-15 29 5 20-28 23 14 34-21" stroke="#3080F0" strokeOpacity=".82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 101h256M12 61h256" stroke="#D2D2DC" strokeOpacity=".17" strokeDasharray="4 6" />
        <circle cx="246" cy="37" r="4" fill="#3020A0" />
      </svg>
    );
  }
  if (kind === "cycle") {
    return (
      <svg viewBox="0 0 280 116" fill="none" aria-hidden="true">
        <circle cx="140" cy="58" r="39" stroke="#3020A0" strokeOpacity=".8" strokeWidth="1.5" />
        <circle cx="140" cy="58" r="25" stroke="#3080F0" strokeOpacity=".8" strokeWidth="1.5" />
        <path d="M140 19v13m39 26h-13m-26 39V84m-39-26h13" stroke="#D2D2DC" strokeOpacity=".55" strokeWidth="1.5" />
        <circle cx="140" cy="58" r="5" fill="#3080F0" />
        <circle cx="140" cy="19" r="3" fill="#3080F0" />
        <circle cx="179" cy="58" r="3" fill="#3020A0" />
      </svg>
    );
  }
  if (kind === "tapf") {
    return (
      <svg viewBox="0 0 280 116" fill="none" aria-hidden="true">
        <rect x="27" y="19" width="226" height="78" rx="7" stroke="#D2D2DC" strokeOpacity=".28" />
        <path d="M28 38h224" stroke="#D2D2DC" strokeOpacity=".22" />
        <circle cx="41" cy="29" r="2.5" fill="#3080F0" />
        <circle cx="51" cy="29" r="2.5" fill="#3020A0" />
        <rect x="45" y="53" width="61" height="30" rx="4" stroke="#3080F0" strokeOpacity=".8" />
        <rect x="121" y="53" width="48" height="30" rx="4" stroke="#D2D2DC" strokeOpacity=".44" />
        <path d="M176 58h48M176 67h38M176 76h43" stroke="#D2D2DC" strokeOpacity=".42" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 280 116" fill="none" aria-hidden="true">
      <path d="M140 58H55m85 0h85M140 58v-33m0 33v33" stroke="#D2D2DC" strokeOpacity=".35" strokeWidth="1.5" />
      <rect x="16" y="42" width="40" height="32" rx="6" stroke="#3080F0" strokeWidth="1.5" />
      <rect x="224" y="42" width="40" height="32" rx="6" stroke="#3020A0" strokeWidth="1.5" />
      <rect x="120" y="9" width="40" height="32" rx="6" stroke="#3080F0" strokeWidth="1.5" />
      <rect x="120" y="75" width="40" height="32" rx="6" stroke="#3020A0" strokeWidth="1.5" />
      <circle cx="140" cy="58" r="6" fill="#E9E9E9" />
    </svg>
  );
}

function ProductCard({ product, map = false }: { product: Product; map?: boolean }) {
  return (
    <article className={"project-card" + (map ? " work-canvas__card" : "")}>
      <span className="project-card__index">{product.index}</span>
      <div className="project-card__art" aria-hidden="true">
        <ProductArtwork kind={product.artwork} />
      </div>
      <div className="project-card__body">
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <div className="project-card__tags" role="group" aria-label="Tecnologias e contexto">
          {product.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
      <a className="text-link" href={product.href} target="_blank" rel="noopener noreferrer">
        {product.action} <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

function WorkCanvas() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, pointerId: -1, x: 0, y: 0, left: 0, top: 0 });

  const beginPan = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || event.button !== 0) return;
    if ((event.target as HTMLElement).closest("a, button")) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      left: viewport.scrollLeft,
      top: viewport.scrollTop,
    };
    viewport.setPointerCapture(event.pointerId);
    viewport.dataset.dragging = "true";
  };

  const movePan = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const viewport = viewportRef.current;
    if (!drag.active || event.pointerId !== drag.pointerId || !viewport) return;
    viewport.scrollLeft = drag.left - (event.clientX - drag.x);
    viewport.scrollTop = drag.top - (event.clientY - drag.y);
  };

  const endPan = (event: ReactPointerEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (viewport?.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    if (viewport) delete viewport.dataset.dragging;
    dragRef.current.active = false;
  };

  return (
    <div
      className="work-canvas"
      id="projetos-mapa"
      role="region"
      aria-label="Mapa interativo dos produtos e plataformas"
      aria-describedby="work-canvas-help"
      tabIndex={0}
      ref={viewportRef}
      onPointerDown={beginPan}
      onPointerMove={movePan}
      onPointerUp={endPan}
      onPointerCancel={endPan}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        const step = event.shiftKey ? 240 : 96;
        if (event.key === "ArrowLeft") viewportRef.current!.scrollBy({ left: -step, behavior: "auto" });
        if (event.key === "ArrowRight") viewportRef.current!.scrollBy({ left: step, behavior: "auto" });
        if (event.key === "ArrowUp") viewportRef.current!.scrollBy({ top: -step, behavior: "auto" });
        if (event.key === "ArrowDown") viewportRef.current!.scrollBy({ top: step, behavior: "auto" });
      }}
    >
      <p className="visually-hidden" id="work-canvas-help">
        Arraste para explorar o mapa. Também é possível usar as setas do teclado quando a área estiver selecionada. Em telas sensíveis ao toque, use a rolagem horizontal nativa.
      </p>
      <div className="work-canvas__board">
        <svg className="work-canvas__connections" viewBox="0 0 1360 900" fill="none" aria-hidden="true">
          <path d="M384 243H530v207h79m367-207H830v207h-79M391 458v-8h218m360 8v-8H751" />
          <circle cx="680" cy="450" r="10" />
        </svg>
        <div className="work-canvas__core">
          <img src="/assets/logo-160.webp" width="48" height="48" alt="" loading="lazy" decoding="async" />
          <span>TRADERS<br />AUTOMATIZADOS</span>
        </div>
        {products.map((product) => (
          <div className={"work-canvas__position work-canvas__position--" + product.id} key={product.id}>
            <ProductCard product={product} map />
          </div>
        ))}
      </div>
    </div>
  );
}

export function WorkGrid() {
  const [view, setView] = useState<"grid" | "map">("grid");
  const motionEnabled = useMotionPreference();
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!motionEnabled || !scope.current) return;
    const cards = gsap.utils.toArray<HTMLElement>(".project-card", scope.current);
    gsap.timeline({ scrollTrigger: {
      trigger: scope.current,
      start: "top 85%",
      end: "top 45%",
      scrub: 0.65,
      invalidateOnRefresh: true,
    } }).fromTo(cards,
      { autoAlpha: 0, y: 56, scale: 0.96 },
      { autoAlpha: 1, y: 0, scale: 1, stagger: 0.14, duration: 1, ease: "none" },
    );

    if (view === "grid") {
      const artwork = gsap.utils.toArray<SVGElement>(".project-card__art svg", scope.current);
      artwork.forEach((art, index) => gsap.fromTo(art,
        { y: index % 2 ? -8 : 8 },
        { y: index % 2 ? 14 : -14, ease: "none", scrollTrigger: {
          trigger: scope.current, start: "top bottom", end: "bottom top", scrub: 0.8,
        } },
      ));
    }
  }, { scope, dependencies: [view, motionEnabled], revertOnUpdate: true });

  return (
    <div className="work-grid-experience" ref={scope}>
      <div className="work-grid-toolbar" aria-label="Modo de visualização">
        <span className="work-grid-toolbar__label">VISUALIZAÇÃO</span>
        <div className="work-grid-toolbar__controls" role="group" aria-label="Escolher visualização dos projetos">
          <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")}>
            Grade
          </button>
          <button type="button" aria-pressed={view === "map"} onClick={() => setView("map")}>
            Mapa
          </button>
        </div>
      </div>

      {view === "grid" ? (
        <div className="project-grid work-grid" id="projetos-grade">
          {products.map((product) => <ProductCard product={product} key={product.id} />)}
        </div>
      ) : (
        <WorkCanvas />
      )}
    </div>
  );
}
