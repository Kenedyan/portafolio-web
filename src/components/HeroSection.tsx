import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  GraduationCap,
  Mail,
  MapPin,
  Shield,
  TrendingUp,
} from "lucide-react";
import { HERO_KPIS, PROFILE } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { HeroSpotlight } from "./HeroSpotlight";
import { HeroViewfinderCard } from "./HeroViewfinderCard";

export function HeroSection() {
  const hasProfilePhoto = fs.existsSync(
    path.join(process.cwd(), "public", "perfil.jpg")
  );

  return (
    <section
      id="inicio"
      className="relative border-b border-[var(--border-subtle)]"
    >
      <HeroSpotlight>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full blur-3xl"
          style={{ background: "var(--hero-glow)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-10 h-80 w-80 rounded-full blur-3xl"
          style={{ background: "var(--hero-sky-glow)" }}
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6 sm:pb-24 sm:pt-32 lg:px-8">
          {/* Top console status bar */}
          <div className="animate-hero-fade mb-8 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[var(--accent-emerald)]/35 bg-[var(--bg-card)]/90 px-3.5 py-1.5 font-mono text-xs text-[var(--text-secondary)] shadow-sm backdrop-blur-sm">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-emerald)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
              </span>
              <span className="font-semibold text-[var(--accent-emerald)]">
                SYS_STATUS:
              </span>
              <span className="truncate">{PROFILE.availability}</span>
            </div>

            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
              <MapPin
                className="h-3.5 w-3.5 text-[var(--accent-sky)]"
                aria-hidden="true"
              />
              {PROFILE.location}
            </span>
          </div>

          {/* Editorial Split Cover */}
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column: Giant Masked Display Typography */}
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-4">
                <div
                  style={{ animationDelay: "60ms" }}
                  className="animate-hero-fade inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                >
                  <GraduationCap
                    className="h-3.5 w-3.5 text-[var(--accent-emerald)]"
                    aria-hidden="true"
                  />
                  <span>{PROFILE.degree}</span>
                </div>

                <h1 className="text-[clamp(3rem,7.2vw,5.4rem)] font-black uppercase leading-[0.88] tracking-[-0.045em] text-[var(--text-primary)]">
                  <span className="block overflow-hidden">
                    <span
                      style={{ animationDelay: "90ms" }}
                      className="animate-hero-line block"
                    >
                      Carlos
                    </span>
                  </span>
                  <span className="block overflow-hidden text-[var(--accent-sky)]">
                    <span
                      style={{ animationDelay: "190ms" }}
                      className="animate-hero-line block"
                    >
                      Morales
                    </span>
                  </span>
                </h1>

                <p
                  style={{ animationDelay: "260ms" }}
                  className="animate-hero-fade font-mono text-sm font-medium uppercase tracking-wider text-[var(--text-secondary)] sm:text-base"
                >
                  {PROFILE.title}
                </p>
              </div>

              <p
                style={{ animationDelay: "330ms" }}
                className="animate-hero-fade max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
              >
                {PROFILE.summary}
              </p>

              {/* Action buttons */}
              <div
                style={{ animationDelay: "400ms" }}
                className="animate-hero-fade flex flex-wrap items-center gap-3 pt-1"
              >
                <a
                  href="#proyectos"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-3 text-sm font-semibold text-[var(--bg-page)] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:opacity-90"
                >
                  Ver Proyectos
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[var(--accent-sky)] hover:text-[var(--accent-sky)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </a>

                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-emerald)]/40 bg-[var(--accent-emerald)]/10 px-5 py-3 text-sm font-semibold text-[var(--accent-emerald)] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[var(--accent-emerald)] hover:bg-[var(--accent-emerald)]/20"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Contactar
                </a>
              </div>
            </div>

            {/* Right column: Editorial 3D Parallax Viewfinder Portrait */}
            <div
              style={{ animationDelay: "220ms" }}
              className="animate-hero-fade flex justify-center lg:col-span-5 lg:justify-end"
            >
              <div className="relative w-full max-w-[340px]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[var(--accent-emerald)]/20 via-[var(--accent-sky)]/15 to-transparent blur-2xl"
                />

                <HeroViewfinderCard>
                  {hasProfilePhoto ? (
                    <Image
                      src={PROFILE.avatarUrl}
                      alt={`Fotografía de perfil de ${PROFILE.name}`}
                      fill
                      priority
                      sizes="(min-width: 1024px) 340px, 300px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center">
                      <span className="font-mono text-5xl font-bold text-[var(--text-primary)]">
                        {PROFILE.initials}
                      </span>
                    </div>
                  )}
                </HeroViewfinderCard>
              </div>
            </div>
          </div>

          {/* KPI Impact Strip */}
          <div className="mt-14 grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:grid-cols-5">
            {HERO_KPIS.map((kpi, idx) => {
              const cardContent = (
                <>
                  <div className="flex items-center justify-between gap-2">
                    {kpi.isLiveStatus ? (
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2.5 w-2.5 shrink-0">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-emerald)] opacity-75" />
                          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-emerald)]" />
                        </span>
                        <span className="font-mono text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                          {kpi.value}
                        </span>
                      </div>
                    ) : (
                      <span className="font-mono text-2xl font-bold tracking-tight text-[var(--accent-emerald)] sm:text-3xl">
                        {kpi.value}
                      </span>
                    )}

                    {kpi.isLiveStatus ? (
                      <Shield
                        className="h-4 w-4 shrink-0 text-[var(--accent-sky)] transition-transform duration-300 ease-expo group-hover:scale-110"
                        aria-hidden="true"
                      />
                    ) : (
                      <TrendingUp
                        className="h-4 w-4 shrink-0 text-[var(--accent-sky)] opacity-80 transition-transform duration-300 ease-expo group-hover:scale-110"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="mt-1.5 flex items-end justify-between gap-2">
                    <p className="text-xs font-medium leading-snug text-[var(--text-secondary)] sm:text-sm">
                      {kpi.label}
                    </p>
                    {kpi.href && (
                      <ArrowDownRight
                        className="h-3.5 w-3.5 shrink-0 text-[var(--accent-emerald)] transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {kpi.isLiveStatus && (
                    <span className="mt-2 inline-block font-mono text-[10px] uppercase tracking-wider text-[var(--accent-emerald)]">
                      En curso · Ver bitácora
                    </span>
                  )}
                </>
              );

              if (kpi.href) {
                return (
                  <a
                    key={kpi.label}
                    href={kpi.href}
                    style={{ animationDelay: `${450 + idx * 60}ms` }}
                    className="animate-hero-fade group col-span-2 flex flex-col justify-between rounded-2xl border border-[var(--accent-emerald)]/35 bg-[var(--bg-card)]/90 p-4 backdrop-blur-sm transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-[var(--accent-sky)] hover:shadow-lg md:col-span-1 sm:p-5"
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <div
                  key={kpi.label}
                  style={{ animationDelay: `${450 + idx * 60}ms` }}
                  className="animate-hero-fade group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/85 p-4 backdrop-blur-sm transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-[var(--accent-emerald)]/50 sm:p-5"
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      </HeroSpotlight>
    </section>
  );
}
