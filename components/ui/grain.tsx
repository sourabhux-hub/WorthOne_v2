"use client";

import { useCursorGlow } from "@/lib/use-cursor-glow";

/**
 * Fixed, non-interactive ambient overlays: film grain, edge vignette, and a
 * faint cursor-trailing glow. All pointer-events: none and aria-hidden.
 */
export function Grain() {
  const glowRef = useCursorGlow();

  return (
    <>
      <div className="vignette-overlay" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
    </>
  );
}
