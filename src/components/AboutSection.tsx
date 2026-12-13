"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bot, Database, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { SpotlightGrid } from "./SpotlightGrid";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  "Soy Licenciado en Informática Administrativa y Maestro en Bases de Datos, ambos con Honores. Uno ingeniería de datos, automatización con IA y ciberseguridad defensiva para generar resultados medibles.".split(
    " "
  );

const PILLARS = [
  {
    icon: Database,
    index: "01",
    title: "Ingeniería de Datos & SLAs",
    description:
      "Maestría en Bases de Datos con Honores enfocada en arquitectura relacional (PostgreSQL, Prisma, Supabase), integridad de datos y planes críticos de respaldo (DRP).",
  },
  {
    icon: ShieldCheck,
    index: "02",
    title: "Ciberseguridad Defensiva SOC L1",
    description:
      "Análisis SIEM, triaje de incidentes, métricas MTTD/MTTA/MTTR, redes VPN/Active Directory y defensa continua con Cisco CCNA y TryHackMe (Top 30%).",
  },
  {
    icon: Bot,
    index: "03",
    title: "Automatización con IA & Full-Stack 3D",
    description:
      "Orquestación en n8n y GoHighLevel (-40% tiempos operativos), además de plataformas web Next.js, TypeScript y Three.js desplegadas en producción.",
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const words = section.querySelectorAll(".approach-word");
      gsap.fromTo(
        words,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: ".approach-text",
            start: "top 82%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sobre-mi"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-card-muted)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <div className="max-w-4xl space-y-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              01 // Mi Enfoque &amp; Trayectoria
            </span>

            {/* Scroll-scrubbed statement matching approach-text */}
            <h2 className="approach-text text-2xl font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-4xl sm:leading-snug">
              {STATEMENT_WORDS.map((word, idx) => (
                <span key={`${word}-${idx}`} className="approach-word mr-[0.26em] inline-block">
                  {word}
                </span>
              ))}
            </h2>
          </div>

          <SpotlightGrid className="grid gap-5 sm:grid-cols-3">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal key={pillar.title} delayMs={idx * 80}>
                  <div className="spotlight-card flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 hover:-translate-y-1 hover:shadow-xl">
                    <div className="relative z-10">
                      <div className="mb-4 flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-muted)] text-[var(--text-primary)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-hand text-xl font-semibold text-[var(--accent-warm)]">
                          /{pillar.index}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[var(--text-primary)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </SpotlightGrid>
        </div>
      </div>
    </section>
  );
}
