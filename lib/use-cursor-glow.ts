"use client";

import { useEffect, useRef } from "react";

/**
 * Faint warm glow that trails the cursor across the black canvas.
 * Pointer-driven, rAF-throttled, and fully disabled for touch input and
 * users who prefer reduced motion. Returns a ref for the glow element.
 */
export function useCursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      el.classList.add("is-visible");
      if (!raf) raf = requestAnimationFrame(apply);
    };

    const apply = () => {
      raf = 0;
      el.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    };

    const onLeave = () => el.classList.remove("is-visible");

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return ref;
}
