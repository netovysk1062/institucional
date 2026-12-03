"use client";

import { useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotionPreference } from "@/motion/useMotionPreference";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function LanyardBadge() {
  const badgeRef = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionPreference();
  const tiltRef = useRef<{ x: (value: number) => void; y: (value: number) => void; px: (value: number) => void; py: (value: number) => void } | null>(null);

  useGSAP(() => {
    if (!motionEnabled) return;
    if (!badgeRef.current) return;
    gsap.fromTo(badgeRef.current,
      { rotationZ: -18, y: 34, autoAlpha: 0 },
      { rotationZ: 0, y: 0, autoAlpha: 1, duration: 1.55, ease: "elastic.out(1, 0.55)",
        scrollTrigger: { trigger: badgeRef.current, start: "top 84%", once: true } },
    );
    tiltRef.current = {
      x: gsap.quickTo(badgeRef.current, "rotationX", { duration: 0.48, ease: "power3.out" }),
      y: gsap.quickTo(badgeRef.current, "rotationY", { duration: 0.48, ease: "power3.out" }),
      px: gsap.quickTo(badgeRef.current, "x", { duration: 0.58, ease: "power3.out" }),
      py: gsap.quickTo(badgeRef.current, "y", { duration: 0.58, ease: "power3.out" }),
    };
  }, { scope: badgeRef, dependencies: [motionEnabled], revertOnUpdate: true });

  const moveBadge = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!motionEnabled) return;
    if (event.pointerType === "touch" || !tiltRef.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    tiltRef.current.x(-y * 17);
    tiltRef.current.y(x * 20);
    tiltRef.current.px(x * 22);
    tiltRef.current.py(y * 18);
  };

  const resetBadge = () => {
    tiltRef.current?.x(0);
    tiltRef.current?.y(0);
    tiltRef.current?.px(0);
    tiltRef.current?.py(0);
  };

  return (
    <div className="lanyard-badge" aria-hidden="true" onPointerMove={moveBadge} onPointerLeave={resetBadge}>
      <span className="lanyard-badge__strap" />
      <div className="lanyard-badge__hardware" />
      <div className="lanyard-badge__card" ref={badgeRef}>
        <img src="/assets/logo-160.webp" width="64" height="64" alt="" loading="lazy" decoding="async" />
        <span className="lanyard-badge__name">TRADERS<br />AUTOMATIZADOS</span>
        <span className="lanyard-badge__rule" />
        <span className="lanyard-badge__area">TECNOLOGIA FINANCEIRA<br />SOFTWARE EMPRESARIAL</span>
      </div>
    </div>
  );
}
