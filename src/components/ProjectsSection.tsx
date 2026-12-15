"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Bot,
  Box,
  Building2,
  Coins,
  Globe,
  GraduationCap,
  Palette,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { SocLogbookModal } from "./SocLogbookModal";
import { SpotlightGrid } from "./SpotlightGrid";
import { TryHackMeCard } from "./TryHackMeCard";

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_THEMES: Record<
  string,
  { bg: string; panelBg: string; accent: string; icon: typeof Wrench }
> = {
  "taller-lupita-pwa": {
    bg: "#052536",
    panelBg: "rgba(244, 233, 205, 0.06)",
    accent: "#F4E9CD",
    icon: Wrench,
  },
  "pixel-and-print": {
    bg: "#0e3a4b",
    panelBg: "rgba(119, 172, 162, 0.12)",
    accent: "#F4E9CD",
    icon: Palette,
  },
  "plataforma-mls": {
    bg: "#154652",
    panelBg: "rgba(157, 190, 187, 0.10)",
    accent: "#F4E9CD",
    icon: Building2,
  },
  "automatizacion-ia-crm": {
    bg: "#2d6067",
    panelBg: "rgba(244, 233, 205, 0.08)",
    accent: "#F4E9CD",
    icon: Bot,
  },
  "laboratorios-soc-infra": {
    bg: "#0a3342",
    panelBg: "rgba(119, 172, 162, 0.10)",
    accent: "#9DBEBB",
    icon: ShieldAlert,
  },
};

const PROTOTYPE_ICONS: Record<string, typeof Box> = {
  "erp-universitario": GraduationCap,
  "catalogo-italika-3d": Box,
  "blockchain-activos": Coins,
};

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const flagshipChapters = PROJECTS.slice(0, 5);
  const prototypeProjects = PROJECTS.slice(5);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (prefersReduced || !isDesktop) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".chapter-card");

      cards.slice(0, -1).forEach((card, i) => {
        const nextCard = cards[i + 1];
        if (!nextCard) return;

        const shade = card.querySelector(".chapter-shade");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: nextCard,
            start: "top bottom",
            end: "top 80px",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          card,
          {
            scale: 0.9,
            borderRadius: 28,
            ease: "none",
          },
          0
        );

        if (shade) {
          tl.to(shade, { opacity: 0.45, ease: "none" }, 0);
        }
      });

      // Subtle tilt-in on chapter art panels
      cards.forEach((card) => {
        const art = card.querySelector(".chapter-art");
        if (!art) return;
        gsap.fromTo(
          art,
          { yPercent: 10, rotate: -2 },
          {
            yPercent: 0,
            rotate: 0,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "top 20%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
      document.fonts?.ready?.then(() => ScrollTrigger.refresh());
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="proyectos"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Giant editorial title matching Selected Work. */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              Trabajo Seleccionado
            </span>
            <h2 className="mt-2 text-[clamp(2.75rem,7vw,5.75rem)] font-black leading-[0.88] tracking-[-0.04em] text-[var(--text-primary)]">
              Proyectos
              <span className="block">
                reales
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-[0.18em] w-[0.18em] rounded-full bg-[#77ACA2] align-baseline"
                />
              </span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-[var(--text-secondary)]">
            Sistemas desplegados en producción, automatización operativa con IA,
            laboratorios activos SOC Level 1 y prototipos de arquitectura de
            datos.
          </p>
        </div>

        {/* Stacking Color-Blocked Chapters */}
        <SpotlightGrid className="chapter-stack relative flex flex-col gap-8 pb-6 lg:gap-0">
          {flagshipChapters.map((project, idx) => {
            const theme = CHAPTER_THEMES[project.id] ?? {
              bg: "#18181b",
              panelBg: "rgba(255,255,255,0.06)",
              accent: "#ffd29a",
              icon: Wrench,
            };
            const Icon = theme.icon;
            const num = String(idx + 1).padStart(2, "0");
            const isLastChapter = idx === flagshipChapters.length - 1;

            return (
              <article
                key={project.id}
                id={project.anchorId}
                style={{ backgroundColor: theme.bg, zIndex: idx + 1 }}
                className={`chapter-card spotlight-card overflow-hidden rounded-[28px] border border-white/15 text-[#f4f4f1] shadow-2xl lg:sticky lg:top-20 lg:flex lg:min-h-[62svh] lg:items-center ${
                  isLastChapter ? "" : "lg:mb-[28svh]"
                }`}
              >
                {/* Shade overlay darkened by ScrollTrigger when next card overlaps */}
                <div
                  aria-hidden="true"
                  className="chapter-shade pointer-events-none absolute inset-0 z-20 bg-black opacity-0"
                />

                <div className="relative z-10 grid w-full grid-cols-1 gap-6 p-5 sm:gap-8 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-12">
                  {/* Left narrative column */}
                  <div className="min-w-0 space-y-4 sm:space-y-5 lg:col-span-7">
                    <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
                      <span
                        className="break-words font-mono text-[11px] font-bold tracking-wider sm:text-xs sm:tracking-widest"
                        style={{ color: theme.accent }}
                      >
                        /{num} · {project.category.toUpperCase()}
                      </span>

                      {project.liveBadge && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9DBEBB]/30 bg-[#031926]/45 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#F4E9CD] sm:px-3 sm:text-[11px]">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              project.statusVariant === "in-progress"
                                ? "animate-pulse bg-[#77ACA2]"
                                : "bg-[#9DBEBB]"
                            }`}
                          />
                          {project.liveBadge}
                        </span>
                      )}
                    </div>

                    <h3 className="break-words text-xl font-black leading-tight tracking-tight text-[#F4E9CD] sm:text-4xl">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#9DBEBB] sm:text-base">
                      {project.description}
                    </p>

                    {/* Stack badges */}
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#9DBEBB]/25 bg-[#031926]/35 px-3 py-1 font-mono text-xs font-medium text-[#F4E9CD]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {project.id === "laboratorios-soc-infra" ? (
                        <div className="w-full sm:w-auto">
                          <SocLogbookModal />
                        </div>
                      ) : project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex items-center gap-1.5 rounded-full bg-[#F4E9CD] px-5 py-2.5 text-xs font-bold text-[#031926] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:bg-white"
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
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/25 px-5 py-2.5 text-xs font-semibold text-white transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-white/60"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>
                          {project.demoUrl ||
                          project.id === "laboratorios-soc-infra"
                            ? "Código"
                            : "Repositorio en GitHub"}
                        </span>
                      </a>
                    </div>
                  </div>

                  {/* Right visual art panel (animated tilt on scroll) */}
                  <div className="min-w-0 lg:col-span-5">
                    {project.id === "laboratorios-soc-infra" ? (
                      <div className="chapter-art min-w-0">
                        <TryHackMeCard compact />
                      </div>
                    ) : (
                      <div
                        style={{ backgroundColor: theme.panelBg }}
                        className="chapter-art min-w-0 rounded-2xl border border-white/15 p-4 backdrop-blur-sm sm:p-6"
                      >
                        <div className="mb-4 flex items-center justify-between gap-2">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-black/25 text-white sm:h-12 sm:w-12">
                            <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs text-white/60">
                            CAPÍTULO {num}
                          </span>
                        </div>

                        {project.demoUrl ? (
                          <div className="mb-4 flex min-w-0 items-center gap-2 rounded-lg border border-[#9DBEBB]/20 bg-[#031926]/45 px-3 py-2 font-mono text-xs text-[#F4E9CD]">
                            <Globe
                              className="h-3.5 w-3.5 shrink-0 text-[#77ACA2]"
                              aria-hidden="true"
                            />
                            <span className="min-w-0 truncate">
                              {project.demoUrl.replace(/^https?:\/\//, "")}
                            </span>
                          </div>
                        ) : null}

                        <div className="space-y-2 border-t border-[#9DBEBB]/20 pt-4 font-hand text-xl leading-snug text-[#F4E9CD]">
                          {project.id === "taller-lupita-pwa" && (
                            <p>
                              “Control completo de órdenes, tiempos por maquinaria y
                              roles en producción real.”
                            </p>
                          )}
                          {project.id === "pixel-and-print" && (
                            <p>
                              “Visor 3D interactivo, generador neón, cotizaciones
                              y panel administrativo conectado a Supabase.”
                            </p>
                          )}
                          {project.id === "plataforma-mls" && (
                            <p>
                              “Más de 700 inmuebles sincronizados en tiempo real con
                              EasyBroker y citas por WhatsApp.”
                            </p>
                          )}
                          {project.id === "automatizacion-ia-crm" && (
                            <p>
                              “-40% en tiempos operativos y +30% de agilidad en
                              reportes con n8n, GoHighLevel e IA.”
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </SpotlightGrid>

        {/* Prototypes & WIP Grid */}
        <div className="mt-20 border-t border-[var(--border-subtle)] pt-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#77ACA2]">
                En desarrollo &amp; experimentación
              </span>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Prototipos y Arquitectura en Curso
              </h3>
            </div>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              Sin presentar como sistemas finalizados en producción
            </p>
          </div>

          <SpotlightGrid className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {prototypeProjects.map((project, idx) => {
              const Icon = PROTOTYPE_ICONS[project.id] ?? Box;
              const num = String(flagshipChapters.length + idx + 1).padStart(
                2,
                "0"
              );

              return (
                <article
                  key={project.id}
                  className={`spotlight-card group flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 hover:-translate-y-1 hover:shadow-xl ${
                    idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#77ACA2]/40 bg-[#468189]/15 text-[#77ACA2]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-md border border-[#77ACA2]/40 bg-[#468189]/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#9DBEBB]">
                        {project.liveBadge}
                      </span>
                    </div>

                    <div>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        /{num} · {project.category}
                      </span>
                      <h4 className="mt-1 text-lg font-bold text-[var(--text-primary)]">
                        {project.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 mt-6 border-t border-[var(--border-subtle)] pt-4">
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card-muted)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-sky)] hover:text-[var(--accent-sky)]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      Repositorio en GitHub
                    </a>
                  </div>
                </article>
              );
            })}
          </SpotlightGrid>
        </div>
      </div>
    </section>
  );
}
