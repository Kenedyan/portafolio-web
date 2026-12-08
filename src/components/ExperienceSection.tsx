import { Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { TIMELINE_ITEMS } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";

export function ExperienceSection() {
  return (
    <section
      id="trayectoria"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-28"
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

        <div className="mt-12 divide-y divide-[var(--border-subtle)] rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          {TIMELINE_ITEMS.map((item, idx) => {
            const isEducation = item.type === "education";
            const Icon = isEducation ? GraduationCap : Briefcase;

            return (
              <ScrollReveal key={item.id} delayMs={idx * 65}>
                <article className="grid gap-4 p-6 transition-colors duration-200 hover:bg-[var(--bg-card-muted)]/70 sm:p-8 lg:grid-cols-12 lg:gap-8">
                  {/* Left metadata column */}
                  <div className="flex flex-col justify-between gap-2 lg:col-span-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                          isEducation
                            ? "border-[var(--accent-emerald)]/35 bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)]"
                            : "border-[var(--accent-sky)]/35 bg-[var(--accent-sky)]/10 text-[var(--accent-sky)]"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[var(--accent-sky)]">
                          {item.organization}
                        </p>
                        <p className="font-mono text-xs text-[var(--text-muted)]">
                          {item.period}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right narrative column */}
                  <div className="space-y-3 lg:col-span-8">
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      {item.role}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>

                    {item.impactBadge && (
                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-emerald)]/30 bg-[var(--accent-emerald)]/10 px-3 py-1 font-mono text-xs font-medium text-[var(--accent-emerald)]">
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
