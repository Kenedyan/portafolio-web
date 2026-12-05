import { Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { TIMELINE_ITEMS } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";

export function ExperienceSection() {
  return (
    <section
      id="trayectoria"
      className="border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl space-y-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
              Historial Laboral &amp; Académico
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Experiencia Profesional y Formación Académica
            </h2>
            <p className="text-base text-slate-300">
              Evolución continua desde la formación en informática y bases de
              datos hasta la operación TI, soporte financiero y automatización
              con IA.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative mt-12 space-y-6 before:absolute before:bottom-3 before:left-5 before:top-3 before:w-px before:bg-gradient-to-b before:from-[#38BDF8]/60 before:via-slate-700 before:to-[#10B981]/50 sm:before:left-6">
          {TIMELINE_ITEMS.map((item, idx) => {
            const isEducation = item.type === "education";
            const Icon = isEducation ? GraduationCap : Briefcase;

            return (
              <ScrollReveal key={item.id} delayMs={idx * 75}>
                <div className="relative pl-14 sm:pl-16">
                  {/* Timeline node */}
                  <span
                    className={`absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-[#0F172A] shadow-md sm:h-12 sm:w-12 ${
                      isEducation
                        ? "border-[#10B981] text-[#10B981]"
                        : "border-[#38BDF8] text-[#38BDF8]"
                    }`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </span>

                  <article className="rounded-2xl border border-slate-800 bg-[#1E293B]/80 p-6 transition-all duration-200 hover:border-[#38BDF8]/50">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-[#38BDF8]">
                          {item.organization}
                        </p>
                      </div>

                      <span className="inline-flex w-fit items-center rounded-full border border-slate-700 bg-[#0F172A]/80 px-3 py-1 font-mono text-xs text-slate-300">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>

                    {item.impactBadge && (
                      <div className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#10B981]">
                        <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.impactBadge}</span>
                      </div>
                    )}
                  </article>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
