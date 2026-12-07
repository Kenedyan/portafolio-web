"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface SpotlightGridProps {
  children: ReactNode;
  className?: string;
}

/**
 * Updates --mouse-x and --mouse-y CSS variables on each child .spotlight-card
 * in a single requestAnimationFrame pass. Disabled on coarse/touch devices.
 */
export function SpotlightGrid({
  children,
  className = "mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3",
}: SpotlightGridProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || typeof window === "undefined") return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isCoarse || prefersReduced) return;

    let rafId = 0;

    const handleMouseMove = (event: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const cards = grid.querySelectorAll<HTMLElement>(".spotlight-card");
        for (const card of cards) {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          card.style.setProperty("--mouse-x", `${x}px`);
          card.style.setProperty("--mouse-y", `${y}px`);
        }
      });
    };

    grid.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      grid.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div ref={gridRef} className={className}>
      {children}
    </div>
  );
}
