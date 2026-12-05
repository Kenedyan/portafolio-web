import { Code2, Database, ServerCog, ShieldCheck } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  "web-dev": Code2,
  "ai-data-automation": Database,
  "support-networks": ServerCog,
  "security-management": ShieldCheck,
};

export function SkillsSection() {
  return (
    <section
      id="habilidades"
      className="border-b border-slate-800/70 bg-slate-950/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
              Competencias Técnicas
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Stack Técnico
            </h2>
            <p className="text-base text-slate-300">
              Herramientas, lenguajes, plataformas de datos e infraestructura de
              redes y ciberseguridad con enfoque operativo.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;

            return (
              <ScrollReveal key={category.id} delayMs={idx * 75}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-[#1E293B]/80 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/50">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-semibold text-white">
                        {category.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm text-slate-300">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#10B981] transition-colors duration-200 hover:border-[#10B981]/60 hover:bg-[#10B981]/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
