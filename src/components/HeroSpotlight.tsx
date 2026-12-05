"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface HeroSpotlightProps {
  children: ReactNode;
}

/**
 * Provides a 60 FPS radial spotlight effect on the Hero background using CSS variables
 * (--mouse-x, --mouse-y). Disabled automatically on coarse/touch pointers.
 */
export function HeroSpotlight({ children }: HeroSpotlightProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === "undefined") return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isCoarse || prefersReduced) return;

    let rafId = 0;

    const handleMouseMove = (event: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        el.style.setProperty("--mouse-x", `${x}px`);
        el.style.setProperty("--mouse-y", `${y}px`);
      });
    };

    const handleMouseLeave = () => {
      el.style.setProperty("--mouse-x", "50%");
      el.style.setProperty("--mouse-y", "35%");
    };

    el.addEventListener("mousemove", handleMouseMove, { passive: true });
    el.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      {/* Cursor-reactive radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(620px circle at var(--mouse-x, 50%) var(--mouse-y, 35%), rgba(56, 189, 248, 0.14), rgba(16, 185, 129, 0.05) 45%, transparent 72%)",
        }}
      />
      {children}
    </div>
  );
}
