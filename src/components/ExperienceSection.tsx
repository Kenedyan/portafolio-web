import { Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { TIMELINE_ITEMS } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";

export function ExperienceSection() {
  return (
    <section
      id="trayectoria"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl space-y-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-sky)]">
              04 // Historial Laboral &amp; Académico
            </span>
            <h2 className="text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Experiencia y Formación
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              Evolución continua desde la formación en informática y bases de
              datos hasta la operación TI, soporte financiero y automatización
              con IA.
            </p>
          </div>
        </ScrollReveal>

        <div className="glass-card mt-12 divide-y divide-[var(--border-subtle)] overflow-hidden rounded-3xl">
          {TIMELINE_ITEMS.map((item, idx) => {
            const isEducation = item.type === "education";
            const Icon = isEducation ? GraduationCap : Briefcase;

            return (
              <ScrollReveal key={item.id} delayMs={idx * 55}>
                <article className="relative z-10 grid gap-4 p-6 transition-colors duration-200 hover:bg-white/[0.02] sm:p-8 lg:grid-cols-12 lg:gap-8">
                  <div className="flex flex-col justify-between gap-2 lg:col-span-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                          isEducation
                            ? "border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]"
                            : "border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[var(--text-primary)]">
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
                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 font-mono text-xs font-medium text-[#10B981]">
                        <Sparkles
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item.impactBadge}</span>
                      </div>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
