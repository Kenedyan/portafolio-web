import {
  ArrowUpRight,
  Bot,
  Box,
  Building2,
  Coins,
  FolderCode,
  Globe,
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
    badge:
      "border-[var(--accent-emerald)]/40 bg-[var(--accent-emerald)]/15 text-[var(--accent-emerald)]",
    dot: "bg-[var(--accent-emerald)]",
  },
  "in-progress": {
    badge:
      "border-[var(--accent-sky)]/40 bg-[var(--accent-sky)]/15 text-[var(--accent-sky)]",
    dot: "bg-[var(--accent-sky)]",
  },
  prototype: {
    badge: "border-amber-500/40 bg-amber-500/15 text-amber-500 dark:text-amber-300",
    dot: "bg-amber-500",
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

const PROJECT_GRID_SPANS: Record<string, string> = {
  "taller-lupita-pwa": "lg:col-span-3",
  "plataforma-mls": "lg:col-span-3",
  "automatizacion-ia-crm": "lg:col-span-2",
  "laboratorios-soc-infra": "lg:col-span-2",
  "erp-universitario": "lg:col-span-2",
  "catalogo-italika-3d": "lg:col-span-3",
  "blockchain-activos": "lg:col-span-3",
};

export function ProjectsSection() {
  return (
    <section
      id="proyectos"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-sky)]">
                02 // Trabajo Seleccionado
              </span>
              <h2 className="text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Proyectos Destacados
              </h2>
              <p className="text-base text-[var(--text-secondary)]">
                Sistemas terminados en producción, automatizaciones operativas
                con IA, laboratorios activos de ciberseguridad SOC Level 1 y
                prototipos de arquitectura de datos.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-1.5 font-mono text-xs text-[var(--text-secondary)] sm:self-auto">
              <FolderCode
                className="h-4 w-4 text-[var(--accent-sky)]"
                aria-hidden="true"
              />
              <span>{PROJECTS.length} proyectos y laboratorios</span>
            </div>
          </div>
        </ScrollReveal>

        <SpotlightGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {PROJECTS.map((project, index) => {
            const Icon = PROJECT_ICONS[project.id] ?? FolderCode;
            const badgeStyle =
              BADGE_STYLES[project.statusVariant ?? "production"];
            const spanClass = PROJECT_GRID_SPANS[project.id] ?? "lg:col-span-2";
            const numberLabel = String(index + 1).padStart(2, "0");
            const isFlagship = index < 2;

            return (
              <ScrollReveal
                key={project.id}
                delayMs={index * 70}
                className={spanClass}
              >
                <article
                  id={project.anchorId}
                  className="spotlight-card group flex h-full scroll-mt-24 flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 hover:-translate-y-1.5 hover:shadow-2xl sm:p-7"
                >
                  <div className="relative z-10 space-y-4">
                    {/* Top editorial index + status */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold tracking-widest text-[var(--text-muted)]">
                          /{numberLabel}
                        </span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-sky)]/30 bg-[var(--accent-sky)]/10 text-[var(--accent-sky)] transition-transform duration-200 group-hover:scale-105">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>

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
                      </div>
                    </div>

                    {/* Optional clean browser URL strip on flagship live projects */}
                    {isFlagship && project.demoUrl && (
                      <div className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-3 py-2 font-mono text-[11px] text-[var(--text-muted)]">
                        <Globe
                          className="h-3.5 w-3.5 shrink-0 text-[var(--accent-emerald)]"
                          aria-hidden="true"
                        />
                        <span className="truncate">
                          {project.demoUrl.replace(/^https?:\/\//, "")}
                        </span>
                      </div>
                    )}

                    <div>
                      <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        {project.category}
                      </p>
                      <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-sky)]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--accent-emerald)]/30 bg-[var(--accent-emerald)]/10 px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent-emerald)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 mt-6 flex items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                    {project.id === "laboratorios-soc-infra" ? (
                      <SocLogbookModal />
                    ) : project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--bg-page)] transition-all duration-300 ease-expo hover:opacity-90"
                      >
                        <span>Demo en vivo</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-300 ease-expo group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ) : null}

                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card-muted)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--accent-sky)] hover:text-[var(--accent-sky)]"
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
