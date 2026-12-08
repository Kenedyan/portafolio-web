"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface HeroViewfinderCardProps {
  children: ReactNode;
}

export function HeroViewfinderCard({ children }: HeroViewfinderCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [notesOpen, setNotesOpen] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof window === "undefined") return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isCoarse || prefersReduced) return;

    let rafId = 0;

    const handleMove = (event: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width - 0.5;
        const relY = (event.clientY - rect.top) / rect.height - 0.5;
        const rotateY = (relX * 9).toFixed(2);
        const rotateX = (-relY * 9).toFixed(2);
        el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -2px, 0)`;
      });
    };

    const handleLeave = () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.style.transform =
        "perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
    };

    el.addEventListener("mousemove", handleMove, { passive: true });
    el.addEventListener("mouseleave", handleLeave, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
      className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-3 shadow-2xl transition-transform duration-500 will-change-transform"
    >
      {/* Viewfinder top metadata strip with blinking exposure indicator */}
      <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="exposure-dot inline-block h-1.5 w-1.5 rounded-full bg-rose-500" />
          <span>REC · PORTAFOLIO</span>
        </span>
        <span className="font-bold text-[var(--accent-emerald)]">cm.</span>
      </div>

      {/* Portrait frame with subtle viewfinder corner reticles */}
      <div className="group relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-[var(--bg-card-muted)]">
        <div className="relative h-full w-full transition-transform duration-700 ease-expo group-hover:scale-[1.03]">
          {children}
        </div>

        {/* Viewfinder corner reticles */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-white/75 transition-transform duration-300 ease-expo group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-white/75 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-white/75 transition-transform duration-300 ease-expo group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-white/75 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:translate-y-0.5"
        />
      </div>

      {/* Editorial caption + expandable quick notes */}
      <div className="mt-3 flex items-center justify-between px-1 text-xs">
        <div>
          <p className="font-semibold text-[var(--text-primary)]">
            {PROFILE.name}
          </p>
          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            Chiapas, México
          </p>
        </div>

        <button
          type="button"
          onClick={() => setNotesOpen((prev) => !prev)}
          aria-expanded={notesOpen}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-emerald)]/35 bg-[var(--accent-emerald)]/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--accent-emerald)] transition-colors hover:bg-[var(--accent-emerald)]/20"
        >
          <span>Ficha rápida</span>
          <ChevronDown
            className={`h-3 w-3 transition-transform duration-300 ease-expo ${
              notesOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Expandable note-detail accordion using grid-template-rows */}
      <div className="note-detail" data-open={notesOpen}>
        <div>
          <ul className="mt-2.5 space-y-1.5 border-t border-[var(--border-subtle)] px-1 pt-2.5 font-mono text-[11px] text-[var(--text-secondary)]">
            <li>• Graduado con Honores + Maestría en BD</li>
            <li>• +700 inmuebles y PWA en producción</li>
            <li>• Entrenamiento activo SOC Level 1</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
