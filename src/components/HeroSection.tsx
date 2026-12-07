import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  GraduationCap,
  Mail,
  MapPin,
  Shield,
  TrendingUp,
} from "lucide-react";
import { HERO_KPIS, PROFILE } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { HeroSpotlight } from "./HeroSpotlight";

export function HeroSection() {
  const hasProfilePhoto = fs.existsSync(
    path.join(process.cwd(), "public", "perfil.jpg")
  );

  return (
    <section id="inicio" className="relative border-b border-slate-800/70">
      <HeroSpotlight>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-70"
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left column: Intro & CTA */}
            <div className="space-y-6 lg:col-span-7">
              {/* System Status Console Badge */}
              <div className="inline-flex max-w-full items-center gap-2.5 rounded-lg border border-[#10B981]/35 bg-slate-950/80 px-3.5 py-2 font-mono text-xs text-slate-200 shadow-sm shadow-[#10B981]/10 backdrop-blur-sm">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                </span>
                <span className="shrink-0 font-semibold text-[#10B981]">
                  SYS_STATUS:
                </span>
                <span className="truncate sm:whitespace-normal">
                  {PROFILE.availability}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3.5 py-1.5 text-xs font-medium text-[#10B981]">
                  <GraduationCap
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{PROFILE.degree}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-[#1E293B]/80 px-3 py-1.5 text-xs text-slate-300">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <span>{PROFILE.location}</span>
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                  {PROFILE.name}
                </h1>
                <p className="font-mono text-base font-medium text-[#38BDF8] sm:text-lg">
                  {PROFILE.title}
                </p>
              </div>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {PROFILE.summary}
              </p>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#proyectos"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-[#38BDF8]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-300"
                >
                  Ver Proyectos
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#1E293B]/80 px-5 py-3 text-sm font-semibold text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </a>

                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#10B981]/40 bg-[#10B981]/10 px-5 py-3 text-sm font-semibold text-[#10B981] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10B981] hover:bg-[#10B981]/20"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Contactar
                </a>
              </div>
            </div>

            {/* Right column: Circular profile photo frame */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="relative flex items-center justify-center">
                {/* Ambient glow */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#38BDF8]/30 via-[#10B981]/20 to-transparent blur-2xl"
                />

                {/* Illuminated ring */}
                <div className="relative rounded-full bg-gradient-to-br from-[#38BDF8] via-slate-600 to-[#10B981] p-[3px] shadow-2xl shadow-[#38BDF8]/15">
                  <div className="relative flex h-64 w-64 flex-col items-center justify-center overflow-hidden rounded-full bg-[#1E293B] sm:h-72 sm:w-72">
                    {hasProfilePhoto ? (
                      <Image
                        src={PROFILE.avatarUrl}
                        alt={`Fotografía de perfil de ${PROFILE.name}`}
                        fill
                        priority
                        sizes="(min-width: 640px) 288px, 256px"
                        className="object-cover object-top"
                      />
                    ) : (
                      <>
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.18),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(16,185,129,0.16),transparent_55%)]"
                        />
                        <span className="relative font-mono text-5xl font-bold tracking-tighter text-white sm:text-6xl">
                          {PROFILE.initials}
                        </span>
                        <span className="relative mt-2.5 rounded-full border border-slate-700/80 bg-[#0F172A]/80 px-3 py-1 font-mono text-[11px] text-slate-300">
                          /perfil.jpg
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Live availability badge */}
                <div className="absolute -bottom-3 flex items-center gap-2 rounded-full border border-slate-700/90 bg-[#0F172A]/95 px-3.5 py-1.5 text-xs font-medium text-slate-200 shadow-lg backdrop-blur">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                  </span>
                  <span>Disponible para proyectos TI</span>
                </div>
              </div>
            </div>
          </div>

          {/* KPI Impact Bar */}
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {HERO_KPIS.map((kpi) => {
              const cardContent = (
                <>
                  <div className="flex items-center justify-between gap-2">
                    {kpi.isLiveStatus ? (
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2.5 w-2.5 shrink-0">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                        </span>
                        <span className="font-mono text-lg font-bold tracking-tight text-white sm:text-xl">
                          {kpi.value}
                        </span>
                      </div>
                    ) : (
                      <span className="font-mono text-2xl font-bold tracking-tight text-[#10B981] sm:text-3xl">
                        {kpi.value}
                      </span>
                    )}

                    {kpi.isLiveStatus ? (
                      <Shield
                        className="h-4 w-4 shrink-0 text-[#38BDF8] transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                    ) : (
                      <TrendingUp
                        className="h-4 w-4 shrink-0 text-[#38BDF8] opacity-75 transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="mt-1.5 flex items-end justify-between gap-2">
                    <p className="text-xs font-medium leading-snug text-slate-300 sm:text-sm">
                      {kpi.label}
                    </p>
                    {kpi.href && (
                      <ArrowDownRight
                        className="h-3.5 w-3.5 shrink-0 text-[#10B981] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {kpi.isLiveStatus && (
                    <span className="mt-2 inline-block font-mono text-[10px] uppercase tracking-wider text-[#10B981]">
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
                    className="group col-span-2 flex flex-col justify-between rounded-2xl border border-[#10B981]/35 bg-[#1E293B]/85 p-4 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/70 hover:bg-[#1E293B] hover:shadow-lg hover:shadow-[#38BDF8]/10 md:col-span-1 sm:p-5"
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <div
                  key={kpi.label}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#1E293B]/75 p-4 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10B981]/50 sm:p-5"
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
