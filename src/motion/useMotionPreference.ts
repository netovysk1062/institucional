"use client";

import { useEffect, useState } from "react";

export function useMotionPreference() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const active = !reduced.matches;
      document.documentElement.dataset.motion = active ? "full" : "reduce";
      setEnabled(active);
    };
    sync();
    reduced.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return enabled;
}
