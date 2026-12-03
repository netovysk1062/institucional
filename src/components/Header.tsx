"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteLinks, sitePages } from "@/data/site";
import { setMotionPreference, useMotionPreference } from "@/motion/useMotionPreference";

type ThemePreference = "auto" | "light" | "dark";
type Theme = "light" | "dark";

const themeLabels: Record<ThemePreference, string> = {
  auto: "Automático",
  light: "Claro",
  dark: "Escuro",
};

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

function applyTheme(preference: ThemePreference): Theme {
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const theme = preference === "auto" ? (systemTheme.matches ? "dark" : "light") : preference;
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.themePreference = preference;
  document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", theme);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#07080a" : "#f4f6f9");
  return theme;
}

function ThemeControl() {
  const [preference, setPreference] = useState<ThemePreference>("auto");
  const [effectiveTheme, setEffectiveTheme] = useState<Theme>("light");
  const [expanded, setExpanded] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const initializedRef = useRef(false);
  const preferenceRef = useRef<ThemePreference>("auto");

  useEffect(() => {
    let saved: ThemePreference = "auto";
    try {
      const stored = window.localStorage.getItem("traders-automatizados-theme");
      if (stored === "light" || stored === "dark") saved = stored;
    } catch {}

    preferenceRef.current = saved;
    setPreference(saved);
    setEffectiveTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");

    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      if (preferenceRef.current === "auto") setEffectiveTheme(applyTheme("auto"));
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key !== "traders-automatizados-theme" && event.key !== null) return;
      let next: ThemePreference = "auto";
      try {
        const stored = window.localStorage.getItem("traders-automatizados-theme");
        if (stored === "light" || stored === "dark") next = stored;
      } catch {}
      preferenceRef.current = next;
      setPreference(next);
      setEffectiveTheme(applyTheme(next));
    };

    systemTheme.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
      systemTheme.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (!initializedRef.current) {
      initializedRef.current = true;
      return;
    }

    preferenceRef.current = preference;
    setEffectiveTheme(applyTheme(preference));
    try {
      if (preference === "auto") {
        window.localStorage.removeItem("traders-automatizados-theme");
      } else {
        window.localStorage.setItem("traders-automatizados-theme", preference);
      }
    } catch {}
  }, [preference]);

  const chooseTheme = (next: ThemePreference) => {
    setPreference(next);
    setExpanded(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      className="theme-control"
      id="theme-control"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setExpanded(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !expanded) return;
        event.preventDefault();
        event.stopPropagation();
        setExpanded(false);
        triggerRef.current?.focus();
      }}
    >
      <button
        className="theme-trigger"
        id="theme-preference"
        type="button"
        aria-controls="theme-options"
        aria-expanded={expanded}
        aria-label={"Tema atual: " + themeLabels[preference] + ". Abrir opções de tema e movimento"}
        data-preference={preference}
        data-effective-theme={effectiveTheme}
        ref={triggerRef}
        onClick={() => setExpanded((current) => !current)}
      >
        <ThemeIcon preference={preference} />
        <span className="theme-trigger__label" id="theme-preference-label">
          {themeLabels[preference]}
        </span>
        <svg className="theme-trigger__chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>

      <div
        className="theme-options"
        id="theme-options"
        role="group"
        aria-label="Preferências visuais"
        hidden={!expanded}
      >
        {(["auto", "light", "dark"] as const).map((theme) => (
          <button
            className="theme-option"
            type="button"
            data-theme-value={theme}
            aria-pressed={preference === theme}
            key={theme}
            onClick={() => chooseTheme(theme)}
          >
            <ThemeIcon preference={theme} />
            <span>{themeLabels[theme]}</span>
          </button>
        ))}
        <span className="theme-options__divider" aria-hidden="true" />
        <MotionPreferenceOption />
      </div>
    </div>
  );
}

function ThemeIcon({ preference }: { preference: ThemePreference }) {
  if (preference === "light") {
    return (
      <svg className="theme-trigger__icon theme-trigger__icon--light" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2m0 15v2m9.5-9.5h-2m-15 0h-2m16.22-6.72-1.42 1.42M6.7 17.3l-1.42 1.42m13.44 0-1.42-1.42M6.7 6.7 5.28 5.28" />
      </svg>
    );
  }
  if (preference === "dark") {
    return (
      <svg className="theme-trigger__icon theme-trigger__icon--dark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20.1 15.2A8.5 8.5 0 0 1 8.8 3.9 8.7 8.7 0 1 0 20.1 15.2Z" />
      </svg>
    );
  }
  return (
    <svg className="theme-trigger__icon theme-trigger__icon--auto" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="4.5" width="17" height="12" rx="2" />
      <path d="M8.5 20h7m-3.5-3.5V20m0-12v4m-2-2h4" />
    </svg>
  );
}

function MotionPreferenceOption() {
  const enabled = useMotionPreference();
  return (
    <button
      className="theme-option"
      type="button"
      aria-pressed={enabled}
      onClick={() => setMotionPreference(!enabled)}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {enabled ? <path d="M8 5v14m8-14v14" /> : <path d="m8 5 11 7-11 7V5Z" />}
      </svg>
      <span>{enabled ? "Animações ativadas" : "Movimento reduzido"}</span>
    </button>
  );
}

const autoScrollPixelsPerSecond = 55;
const manualScrollKeys = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);

function AutoScrollControl({ onStart }: { onStart: () => void }) {
  const [running, setRunning] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setRunning(false);
  }, [pathname]);

  useEffect(() => {
    if (!running) return;

    let frame = 0;
    let previousTime = 0;
    let targetPosition = window.scrollY;
    const stop = () => setRunning(false);
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && buttonRef.current?.contains(event.target)) return;
      stop();
    };
    const onTouchStart = (event: TouchEvent) => {
      if (event.target instanceof Node && buttonRef.current?.contains(event.target)) return;
      stop();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { stop(); return; }
      if (event.key === " " && event.target instanceof Node && buttonRef.current?.contains(event.target)) return;
      if (manualScrollKeys.has(event.key)) stop();
    };
    const onVisibilityChange = () => { if (document.hidden) stop(); };
    const advance = (time: number) => {
      const limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (previousTime) {
        const elapsed = Math.max(0, time - previousTime);
        targetPosition = Math.min(limit, Math.max(targetPosition, window.scrollY) + elapsed * autoScrollPixelsPerSecond / 1000);
        const next = targetPosition;
        window.scrollTo({ top: next, behavior: "instant" });
        if (limit - next <= 1) { stop(); return; }
      }
      previousTime = time;
      frame = window.requestAnimationFrame(advance);
    };

    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("visibilitychange", onVisibilityChange);
    frame = window.requestAnimationFrame(advance);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [running]);

  const label = running ? "Pausar rolagem automática" : "Iniciar rolagem automática lenta";
  return (
    <button
      className="auto-scroll-control"
      type="button"
      aria-label={label}
      aria-pressed={running}
      title={label}
      ref={buttonRef}
      onClick={() => {
        if (!running) {
          onStart();
          const limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          if (limit - window.scrollY <= 1) window.scrollTo({ top: 0, behavior: "instant" });
        }
        setRunning((current) => !current);
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {running ? <path d="M8 5v14m8-14v14" /> : <path d="m8 5 11 7-11 7V5Z" />}
      </svg>
    </button>
  );
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const currentPath = normalizePath(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header">
      <div className="site-header__inner shell mx-auto flex items-center justify-between">
        <a
          className="brand-lockup"
          href="/"
          aria-current={currentPath === "/" ? "page" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          <img
            className="brand-lockup__logo"
            src="/assets/logo-160.webp"
            width="160"
            height="160"
            alt=""
            loading="eager"
            decoding="async"
          />
          <span className="brand-lockup__name">
            <span>TRADERS</span>
            <span>AUTOMATIZADOS</span>
          </span>
        </a>

        <nav
          className={"site-nav" + (menuOpen ? " is-open" : "")}
          id="menu-principal"
          aria-label="Navegação principal"
          onKeyDown={(event) => {
            if (event.key !== "Escape" || !menuOpen) return;
            setMenuOpen(false);
            menuButtonRef.current?.focus();
          }}
        >
          <ul className="site-nav__list">
            {sitePages.map((link) => {
              const isCurrent = normalizePath(link.href) === currentPath;
              return (
                <li key={link.href}>
                  <a
                    className="site-nav__link"
                    href={link.href}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="site-nav__theme">
              <ThemeControl />
            </li>
            <li className="site-nav__mobile-action">
              <a
                className="button button--primary site-nav__mobile-cta"
                href={siteLinks.neuroLicence}
                target="_blank"
                rel="noopener noreferrer"
              >
                Soluções empresariais <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="site-header__actions">
          <AutoScrollControl onStart={() => setMenuOpen(false)} />
          <a
            className="button button--header"
            href={siteLinks.neuroLicence}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conhecer as soluções empresariais da NeuroLicence"
          >
            Soluções empresariais <span aria-hidden="true">↗</span>
          </a>
          <button
            className={"menu-toggle" + (menuOpen ? " is-open" : "")}
            type="button"
            aria-controls="menu-principal"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            ref={menuButtonRef}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span className="menu-toggle__lines" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
