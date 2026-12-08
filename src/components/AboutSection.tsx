"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bot, Database, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { SpotlightGrid } from "./SpotlightGrid";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  "Soy Licenciado en Informática Administrativa con Honores y Maestro en Bases de Datos. Uno ingeniería de datos, automatización con IA y ciberseguridad defensiva para generar resultados medibles.".split(
    " "
  );

const PILLARS = [
  {
    icon: Bot,
    index: "01",
    title: "Desarrollo Web & IA",
    description:
      "Aplicaciones web con Next.js y TypeScript integradas con flujos en n8n, GoHighLevel e IA generativa para eliminar tareas repetitivas y acelerar reportes.",
  },
  {
    icon: Database,
    index: "02",
    title: "Datos, Infraestructura & SLAs",
    description:
      "Maestría en Bases de Datos enfocada en integridad relacional, administración de redes (VPN, Active Directory) y planes de respaldo (DRP).",
  },
  {
    icon: ShieldCheck,
    index: "03",
    title: "Ciberseguridad SOC Level 1",
    description:
      "Preparación continua en monitoreo de alertas SIEM, análisis de tráfico, enumeración y buenas prácticas de defensa con Cisco CCNA y TryHackMe.",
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
