import { Code2, Database, ServerCog, ShieldCheck } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";
import { SpotlightGrid } from "./SpotlightGrid";

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  "web-dev": Code2,
  "ai-data-automation": Database,
  "support-networks": ServerCog,
  "security-management": ShieldCheck,
};

const BENTO_LAYOUT: Record<
  string,
  { spanClass: string; codeLabel: string; orderClass: string }
> = {
  "ai-data-automation": {
    spanClass: "md:col-span-7",
    codeLabel: "01 // DATOS, IA & AUTOMATIZACIÓN",
    orderClass: "md:order-1",
  },
  "security-management": {
    spanClass: "md:col-span-5",
    codeLabel: "02 // SOC L1 & DEFENSA",
    orderClass: "md:order-2",
  },
  "web-dev": {
    spanClass: "md:col-span-7",
    codeLabel: "03 // FULL-STACK, 3D & BLOCKCHAIN",
    orderClass: "md:order-3",
  },
  "support-networks": {
    spanClass: "md:col-span-5",
    codeLabel: "04 // INFRA, REDES & DRP",
    orderClass: "md:order-4",
  },
};

export function SkillsSection() {
  return (
    <section
      id="habilidades"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-card-muted)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              03 // Competencias Técnicas
            </span>
            <h2 className="text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Stack Técnico
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              Herramientas, lenguajes, plataformas de datos e infraestructura de
              redes y ciberseguridad con enfoque operativo.
            </p>
          </div>
        </ScrollReveal>

        <SpotlightGrid className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            const bento = BENTO_LAYOUT[category.id] ?? {
              spanClass: "md:col-span-6",
              codeLabel: "STACK",
              orderClass: "",
            };

            return (
              <ScrollReveal
                key={category.id}
                delayMs={idx * 75}
                className={`${bento.spanClass} ${bento.orderClass}`}
              >
                <div className="spotlight-card group flex h-full flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 hover:-translate-y-1.5 hover:shadow-2xl">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-muted)] text-[var(--text-primary)] transition-transform duration-300 ease-expo group-hover:scale-105">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="text-lg font-bold text-[var(--text-primary)]">
                          {category.title}
                        </h3>
                      </div>

                      <span className="hidden font-mono text-[10px] tracking-wider text-[var(--text-muted)] sm:inline">
                        {bento.codeLabel}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-[var(--text-secondary)]">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[var(--accent-warm)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </SpotlightGrid>
      </div>
    </section>
  );
}
