"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotionPreference } from "@/motion/useMotionPreference";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function MotionScene({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionPreference();

  useGSAP(() => {
    const root = scope.current;
    if (!root || !motionEnabled) return;
    const media = gsap.matchMedia();

    media.add("(min-width: 0px)", () => {
      const wipe = root.querySelector<HTMLElement>(".page-wipe");
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (wipe) {
        intro.fromTo(wipe, { scaleY: 1, transformOrigin: "top center" }, {
          scaleY: 0, duration: 0.82, ease: "power4.inOut",
        });
      }

      const home = root.querySelector("[data-home-motion]");
      if (home) {
        intro
          .fromTo("[data-motion-kicker]", { autoAlpha: 0, y: 25 }, { autoAlpha: 1, y: 0, duration: 0.65 }, 0.18)
          .fromTo("[data-motion-title] > span", { autoAlpha: 0, y: 60 }, {
            autoAlpha: 1, y: 0, duration: 1.05, stagger: 0.13, ease: "power4.out",
          }, 0.27)
          .fromTo("[data-motion-summary]", { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.1 }, 0.62)
          .fromTo("[data-motion-actions]", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.84)
          .fromTo("[data-motion-art]", { autoAlpha: 0, scale: 0.88, y: 55 }, { autoAlpha: 1, scale: 1, y: 0, duration: 1.15 }, 0.48)
          .fromTo("[data-motion-node]", { autoAlpha: 0, scale: 0.78 }, { autoAlpha: 1, scale: 1, stagger: 0.1, duration: 0.6 }, 0.9)
          .fromTo("[data-motion-core]", { autoAlpha: 0, scale: 0.55 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "back.out(1.6)" }, 1.15);

        const heroScroll = gsap.timeline({ scrollTrigger: {
          trigger: home, start: "top top", end: "bottom top", scrub: 0.8,
        } });
        heroScroll
          .to("[data-motion-title]", { scale: 1.14, y: -110, autoAlpha: 0, ease: "none" }, 0)
          .to("[data-motion-summary], [data-motion-actions]", { y: -55, autoAlpha: 0, ease: "none" }, 0)
          .to("[data-motion-art]", { scale: 1.34, yPercent: -12, rotation: 3, ease: "none" }, 0);

        const bridge = root.querySelector<HTMLElement>(".motion-bridge");
        if (bridge) {
          const words = gsap.utils.toArray<HTMLElement>(".motion-bridge__words span", bridge);
          gsap.set(words.slice(1), { autoAlpha: 0, yPercent: 85 });
          const story = gsap.timeline({ scrollTrigger: {
            trigger: bridge,
            start: "top top",
            end: () => "+=" + Math.round(window.innerHeight * 2.2),
            scrub: 0.7,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          } });
          story
            .fromTo(".motion-bridge__progress", { scaleX: 0 }, { scaleX: 1, duration: 1.7, ease: "none" }, 0)
            .to(words[0], { autoAlpha: 0, yPercent: -85, ease: "none" }, 0.15)
            .to(".motion-bridge__orb", { scale: 1.5, rotation: 110, ease: "none" }, 0.15)
            .to(words[1], { autoAlpha: 1, yPercent: 0, ease: "none" }, 0.3)
            .to(words[1], { autoAlpha: 0, yPercent: -85, ease: "none" }, 0.9)
            .to(".motion-bridge__orb", { scale: 2.2, rotation: 220, ease: "none" }, 0.9)
            .to(words[2], { autoAlpha: 1, yPercent: 0, ease: "none" }, 1.05)
            .to(".motion-bridge__orb", { scale: 3, rotation: 315, autoAlpha: 0.45, ease: "none" }, 1.45);
        }

        const company = root.querySelector<HTMLElement>(".company-section");
        if (company) {
          const rows = gsap.utils.toArray<HTMLElement>("[data-company-step]", company);
          const numbers = gsap.utils.toArray<HTMLElement>(".company-section__visual-numbers span", company);
          const progress = company.querySelector<HTMLElement>(".company-section__visual-track span");

          rows.forEach((row) => gsap.fromTo(row,
            {
              autoAlpha: 0.38,
              x: () => window.innerWidth >= 960 ? 58 : 0,
              y: () => window.innerWidth < 960 ? 28 : 0,
            },
            { autoAlpha: 1, x: 0, y: 0, ease: "none", scrollTrigger: {
              trigger: row, start: "top 92%", end: "top 44%", scrub: 0.7,
              invalidateOnRefresh: true,
            } },
          ));

          if (numbers.length === 3 && progress) {
            gsap.set(numbers.slice(1), { autoAlpha: 0, y: 48 });
            const steps = gsap.timeline({ scrollTrigger: {
              trigger: company, start: "top 72%", end: "bottom 48%", scrub: 0.8,
            } });
            steps
              .fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: 3, ease: "none" }, 0)
              .to(numbers[0], { autoAlpha: 0, y: -48, duration: 0.42, ease: "none" }, 0.82)
              .to(numbers[1], { autoAlpha: 1, y: 0, duration: 0.42, ease: "none" }, 0.82)
              .to(numbers[1], { autoAlpha: 0, y: -48, duration: 0.42, ease: "none" }, 1.86)
              .to(numbers[2], { autoAlpha: 1, y: 0, duration: 0.42, ease: "none" }, 1.86);
          }
        }

        gsap.utils.toArray<HTMLElement>(".ecosystem-showcase__item", root).forEach((item) => {
          const art = item.querySelector<HTMLElement>(".ecosystem-showcase__art");
          if (!art) return;
          gsap.fromTo(art,
            { clipPath: "inset(0 0 100% 0)", scale: 1.12 },
            { clipPath: "inset(0 0 0% 0)", scale: 1, ease: "none", scrollTrigger: {
              trigger: item, start: "top 85%", end: "center 56%", scrub: 0.6,
            } },
          );
        });
      } else if (root.querySelector(".page-intro")) {
        intro
          .fromTo(".page-intro [data-motion-kicker]", { autoAlpha: 0, y: 25 }, { autoAlpha: 1, y: 0, duration: 0.65 }, 0.2)
          .fromTo(".page-intro [data-motion-title]", { autoAlpha: 0, y: 64 }, { autoAlpha: 1, y: 0, duration: 1.02, ease: "power4.out" }, 0.32)
          .fromTo(".page-intro [data-motion-summary]", { autoAlpha: 0, y: 38 }, { autoAlpha: 1, y: 0, duration: 0.86 }, 0.62);
      }

      const revealItems = gsap.utils.toArray<HTMLElement>(
        ".section-intro, [data-motion-reveal]", root,
      ).filter((item) => !item.closest(".work-grid-experience"));

      revealItems.forEach((item) => {
        gsap.fromTo(item,
          { autoAlpha: 0, y: 44 },
          { autoAlpha: 1, y: 0, ease: "none", scrollTrigger: {
            trigger: item,
            start: "top 88%",
            end: "top 58%",
            scrub: 0.45,
            invalidateOnRefresh: true,
          } },
        );
      });

      let leaving = false;
      const onInternalLink = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (!(event.target instanceof Element)) return;
        const link = event.target.closest<HTMLAnchorElement>("a[href]");
        if (!link || link.target || link.hasAttribute("download")) return;
        const destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
        if (!wipe) return;
        event.preventDefault();
        if (leaving) return;
        leaving = true;
        gsap.fromTo(wipe,
          { scaleY: 0, transformOrigin: "bottom center" },
          { scaleY: 1, duration: 0.62, ease: "power4.inOut", onComplete: () => window.location.assign(destination.href) },
        );
      };
      document.addEventListener("click", onInternalLink);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => document.removeEventListener("click", onInternalLink);
    });

    return () => media.revert();
  }, { scope, dependencies: [motionEnabled], revertOnUpdate: true });

  return <div className="motion-scene" ref={scope}><div className="page-wipe" aria-hidden="true" />{children}</div>;
}
