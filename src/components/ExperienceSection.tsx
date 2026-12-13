"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { TIMELINE_ITEMS } from "@/data/portfolio";
import { InstitutionBadge3D } from "./InstitutionBadge3D";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const rows = section.querySelectorAll(".exp-row");
      const marks = section.querySelectorAll(".word-mark");

      gsap.from(rows, {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: ".exp-board",
          start: "top 95%",
          toggleActions: "play none none none",
          invalidateOnRefresh: true,
        },
      });

      gsap.fromTo(
        marks,
        { "--mark": "0%" },
        {
          "--mark": "100%",
          duration: 0.75,
          ease: "power2.inOut",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".exp-board",
            start: "top 90%",
            toggleActions: "play none none none",
            invalidateOnRefresh: true,
          },
        }
      );

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="trayectoria"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
            04 // Historial Laboral &amp; Académico
          </span>
          <h2 className="text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Experiencia y Formación
          </h2>
          <p className="text-base text-[var(--text-secondary)]">
            Evolución continua desde la formación en informática y bases de
            datos hasta la operación TI, soporte financiero y automatización con
            IA.
          </p>
        </div>

        <div className="exp-board mt-12 divide-y divide-[var(--border-subtle)] rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          {TIMELINE_ITEMS.map((item) => {
            const isEducation = item.type === "education";

            return (
              <article
                key={item.id}
                className="exp-row group/row grid gap-5 p-6 transition-colors duration-200 hover:bg-[var(--bg-card-muted)]/70 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-8"
              >
                <div className="flex flex-col justify-between gap-2 lg:col-span-4">
                  <div className="flex items-center gap-4">
                    <InstitutionBadge3D
                      id={item.id}
                      organization={item.organization}
                    />
                    <div className="min-w-0">
                      <span className="mb-1 inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        {isEducation ? "Formación" : "Experiencia"}
                      </span>
                      <p className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                        {item.organization}
                      </p>
                      <p className="font-mono text-xs text-[var(--text-muted)]">
                        {item.period}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 lg:col-span-8">
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {item.role}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>

                  {item.impactBadge && (
                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-primary)]">
                      <Sparkles
                        className="h-3.5 w-3.5 shrink-0 text-[var(--accent-warm)]"
                        aria-hidden="true"
                      />
                      <span className="word-mark">{item.impactBadge}</span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
