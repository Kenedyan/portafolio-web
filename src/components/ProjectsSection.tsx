import {
  Bot,
  Box,
  Building2,
  Coins,
  ExternalLink,
  FolderCode,
  GraduationCap,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { PROJECTS, type ProjectStatusVariant } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { ScrollReveal } from "./ScrollReveal";
import { SocLogbookModal } from "./SocLogbookModal";
import { SpotlightGrid } from "./SpotlightGrid";

const BADGE_STYLES: Record<
  ProjectStatusVariant,
  { badge: string; dot: string }
> = {
  production: {
    badge: "border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981]",
    dot: "bg-[#10B981]",
  },
  "in-progress": {
    badge: "border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#38BDF8]",
    dot: "bg-[#38BDF8]",
  },
  prototype: {
    badge: "border-amber-400/40 bg-amber-400/10 text-amber-300",
    dot: "bg-amber-400",
  },
};

const PROJECT_ICONS: Record<string, typeof Wrench> = {
  "automatizacion-ia-crm": Bot,
  "taller-lupita-pwa": Wrench,
  "plataforma-mls": Building2,
  "catalogo-italika-3d": Box,
  "erp-universitario": GraduationCap,
  "laboratorios-soc-infra": ShieldAlert,
  "blockchain-activos": Coins,
};

export function ProjectsSection() {
  return (
    <section
      id="proyectos"
      className="border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                Portafolio Técnico
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Proyectos Destacados
              </h2>
              <p className="text-base text-slate-300">
                Sistemas terminados en producción, automatizaciones operativas
                con IA, laboratorios activos de ciberseguridad SOC Level 1 y
                prototipos de arquitectura de datos.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-full border border-slate-800 bg-[#1E293B]/80 px-3.5 py-1.5 font-mono text-xs text-slate-300 sm:self-auto">
              <FolderCode
                className="h-4 w-4 text-[#38BDF8]"
                aria-hidden="true"
              />
              <span>{PROJECTS.length} proyectos y laboratorios</span>
            </div>
          </div>
        </ScrollReveal>

        <SpotlightGrid>
          {PROJECTS.map((project, index) => {
            const Icon = PROJECT_ICONS[project.id] ?? FolderCode;
            const badgeStyle =
              BADGE_STYLES[project.statusVariant ?? "production"];

            return (
              <ScrollReveal
                key={project.id}
                delayMs={index * 70}
                className={
                  project.fullWidth ? "md:col-span-2 lg:col-span-3" : ""
                }
              >
                <article
                  id={project.anchorId}
                  className="spotlight-card group flex h-full scroll-mt-24 flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#1E293B]/90 p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#38BDF8]/10"
                >
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] transition-colors duration-200 group-hover:border-[#38BDF8] group-hover:bg-[#38BDF8]/20">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        {project.liveBadge && (
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wide ${badgeStyle.badge}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${badgeStyle.dot} ${
                                project.statusVariant === "in-progress"
                                  ? "animate-pulse"
                                  : ""
                              }`}
                            />
                            {project.liveBadge}
                          </span>
                        )}
                        <span className="font-mono text-xs text-slate-400">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-[#38BDF8]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1 font-mono text-xs font-medium text-[#10B981]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 mt-6 flex items-center gap-3 border-t border-slate-700/70 pt-5">
                    {project.id === "laboratorios-soc-infra" ? (
                      <SocLogbookModal />
                    ) : project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#38BDF8]/15 px-3.5 py-2.5 text-xs font-semibold text-[#38BDF8] transition-all duration-200 hover:bg-[#38BDF8] hover:text-slate-950"
                      >
                        <ExternalLink
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        Demo en vivo
                      </a>
                    ) : null}

                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F172A]/75 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-all duration-200 hover:border-[#38BDF8]/60 hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      {project.demoUrl || project.id === "laboratorios-soc-infra"
                        ? "Código"
                        : "Repositorio en GitHub"}
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </SpotlightGrid>
      </div>
    </section>
  );
}
