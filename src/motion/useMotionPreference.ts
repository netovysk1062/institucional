"use client";

import { useEffect, useState } from "react";

const key = "traders-automatizados-motion";
const changeEvent = "tapf:motion-change";

export function useMotionPreference() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      let choice: string | null = null;
      try { choice = window.localStorage.getItem(key); } catch {}
      const active = choice === "full" || (choice !== "reduce" && !reduced.matches);
      document.documentElement.dataset.motion = active ? "full" : "reduce";
      setEnabled(active);
    };
    sync();
    reduced.addEventListener("change", sync);
    window.addEventListener(changeEvent, sync);
    return () => {
      reduced.removeEventListener("change", sync);
      window.removeEventListener(changeEvent, sync);
    };
  }, []);

  return enabled;
}

export function setMotionPreference(enabled: boolean) {
  try { window.localStorage.setItem(key, enabled ? "full" : "reduce"); } catch {}
  window.dispatchEvent(new Event(changeEvent));
}
