"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Shield,
  Terminal,
  X,
} from "lucide-react";
import { SOC_LOGBOOK } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";

export function SocLogbookModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const modalContent =
    isOpen && typeof document !== "undefined"
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
            role="presentation"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="soc-logbook-modal-title"
              onClick={(e) => e.stopPropagation()}
              className="animate-modal-pop relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#9DBEBB]/25 bg-[#031926] shadow-2xl shadow-[#77ACA2]/15"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#9DBEBB]/15 bg-[#062436] px-6 py-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#77ACA2]/40 bg-[#468189]/25 text-[#77ACA2]">
                    <Terminal className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        id="soc-logbook-modal-title"
                        className="text-lg font-bold text-[#F4E9CD] sm:text-xl"
                      >
                        Bitácora SOC Level 1 &amp; Redes
                      </h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#77ACA2]/45 bg-[#468189]/25 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#9DBEBB]">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#77ACA2] opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#77ACA2]" />
                        </span>
                        En curso
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#9DBEBB]">
                      Registro técnico de prácticas Blue Team, análisis SIEM y
                      hardening
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Cerrar bitácora SOC"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#9DBEBB]/25 bg-[#031926] text-[#9DBEBB] transition-colors hover:border-[#77ACA2] hover:text-[#F4E9CD]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="space-y-6 overflow-y-auto px-6 py-6">
                {/* Progress Bar */}
                <div className="rounded-xl border border-[#9DBEBB]/15 bg-[#062436]/80 p-4">
                  <div className="mb-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-semibold text-[#F4E9CD]">
                      {SOC_LOGBOOK.pathLabel}
                    </span>
                    <span className="font-mono font-bold text-[#77ACA2]">
                      {SOC_LOGBOOK.progressPercent}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={SOC_LOGBOOK.progressPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Progreso en ruta SOC Level 1"
                    className="h-2.5 w-full overflow-hidden rounded-full bg-[#031926]"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#468189] via-[#77ACA2] to-[#F4E9CD] transition-all duration-500"
                      style={{ width: `${SOC_LOGBOOK.progressPercent}%` }}
                    />
                  </div>
                  <p className="mt-2 font-mono text-[11px] text-[#9DBEBB]">
                    Entrenamiento continuo en detección de amenazas, respuesta
                    inicial L1 y redes Cisco CCNA.
                  </p>
                </div>

                {/* Practiced Labs & Scenarios */}
                <div>
                  <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#77ACA2]">
                    <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                    Laboratorios y Escenarios Practicados
                  </h4>

                  <ul className="space-y-2.5">
                    {SOC_LOGBOOK.scenarios.map((scenario) => (
                      <li
                        key={scenario.title}
                        className="flex flex-col justify-between gap-2 rounded-xl border border-[#9DBEBB]/15 bg-[#062436]/75 p-3.5 sm:flex-row sm:items-center"
                      >
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#77ACA2]"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-sm font-medium text-[#F4E9CD]">
                              {scenario.title}
                            </p>
                            <p className="text-xs text-[#9DBEBB]">
                              {scenario.focus}
                            </p>
                          </div>
                        </div>

                        <span className="w-fit shrink-0 rounded-md border border-[#77ACA2]/35 bg-[#468189]/20 px-2.5 py-1 font-mono text-[11px] font-medium text-[#F4E9CD]">
                          {scenario.tool}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Alert Management Platforms Table */}
                <div>
                  <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#77ACA2]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Plataformas de gestión de alertas
                  </h4>

                  <div className="overflow-hidden rounded-xl border border-[#9DBEBB]/15 bg-[#062436]/75">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-[#9DBEBB]/15 bg-[#031926]/70 font-mono text-[11px] uppercase tracking-wider text-[#9DBEBB]">
                            <th className="px-3.5 py-2.5">Solución</th>
                            <th className="px-3.5 py-2.5">Ejemplos</th>
                            <th className="px-3.5 py-2.5">Descripción</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#9DBEBB]/10">
                          {SOC_LOGBOOK.alertPlatforms.map((platform) => (
                            <tr
                              key={platform.solution}
                              className="transition-colors hover:bg-[#468189]/15"
                            >
                              <td className="whitespace-nowrap px-3.5 py-3 font-semibold text-[#F4E9CD]">
                                {platform.solution}
                              </td>
                              <td className="whitespace-nowrap px-3.5 py-3">
                                <span className="inline-block rounded-md border border-[#77ACA2]/35 bg-[#468189]/20 px-2 py-0.5 font-mono text-[11px] font-medium text-[#9DBEBB]">
                                  {platform.examples}
                                </span>
                              </td>
                              <td className="px-3.5 py-3 leading-relaxed text-[#9DBEBB]">
                                {platform.description}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* SOC Metrics & SLAs Table */}
                <div>
                  <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#77ACA2]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Métricas y SLAs del equipo SOC
                  </h4>

                  <div className="overflow-hidden rounded-xl border border-[#9DBEBB]/15 bg-[#062436]/75">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-[#9DBEBB]/15 bg-[#031926]/70 font-mono text-[11px] uppercase tracking-wider text-[#9DBEBB]">
                            <th className="px-3.5 py-2.5">Métrica</th>
                            <th className="px-3.5 py-2.5">SLA común</th>
                            <th className="px-3.5 py-2.5">Descripción</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#9DBEBB]/10">
                          {SOC_LOGBOOK.socMetrics.map((item) => (
                            <tr
                              key={item.metric}
                              className="transition-colors hover:bg-[#468189]/15"
                            >
                              <td className="px-3.5 py-3 font-semibold text-[#F4E9CD]">
                                {item.metric}
                              </td>
                              <td className="whitespace-nowrap px-3.5 py-3">
                                <span className="inline-block rounded-md border border-[#77ACA2]/35 bg-[#468189]/20 px-2 py-0.5 font-mono text-[11px] font-medium text-[#F4E9CD]">
                                  {item.sla}
                                </span>
                              </td>
                              <td className="px-3.5 py-3 leading-relaxed text-[#9DBEBB]">
                                {item.description}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* TryHackMe Verified Live Progress & Badges Card */}
                <div className="rounded-xl border border-[#9DBEBB]/15 bg-[#062436]/75 p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Award
                        className="h-4 w-4 text-[#77ACA2]"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#F4E9CD]">
                        Perfil y Avance Verificado en TryHackMe
                      </span>
                    </div>
                    <a
                      href={SOC_LOGBOOK.tryhackmeProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[#77ACA2] underline decoration-[#77ACA2]/40 underline-offset-4 hover:text-[#F4E9CD]"
                    >
                      tryhackme.com/p/{SOC_LOGBOOK.tryhackmeUsername}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="space-y-4 rounded-lg border border-[#9DBEBB]/20 bg-[#031926]/90 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-mono text-sm font-semibold text-[#F4E9CD]">
                          @{SOC_LOGBOOK.tryhackmeUsername}
                        </p>
                        <p className="text-xs text-[#77ACA2]">
                          Nivel {SOC_LOGBOOK.tryhackmeLevel} · Score{" "}
                          {SOC_LOGBOOK.tryhackmeScore}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        <span className="rounded-md border border-[#77ACA2]/45 bg-[#468189]/30 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#F4E9CD]">
                          {SOC_LOGBOOK.tryhackmeRanking}
                        </span>
                        <span className="rounded-md border border-[#9DBEBB]/25 bg-[#062436] px-2.5 py-0.5 font-mono text-[11px] text-[#9DBEBB]">
                          Liga {SOC_LOGBOOK.tryhackmeLeague}
                        </span>
                        <span className="rounded-md border border-[#77ACA2]/35 bg-[#468189]/20 px-2.5 py-0.5 font-mono text-[11px] text-[#9DBEBB]">
                          Racha {SOC_LOGBOOK.tryhackmeStreak} días
                        </span>
                        <span className="rounded-md border border-[#9DBEBB]/20 bg-[#062436] px-2.5 py-0.5 font-mono text-[11px] text-[#9DBEBB]">
                          {SOC_LOGBOOK.tryhackmeQuestions} preguntas ·{" "}
                          {SOC_LOGBOOK.tryhackmeEvents} eventos
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-[#9DBEBB]/15 pt-3">
                      <p className="mb-2 font-mono text-[11px] text-[#77ACA2]">
                        Insignias desbloqueadas ({SOC_LOGBOOK.badges.length}):
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {SOC_LOGBOOK.badges.map((badge) => (
                          <span
                            key={badge}
                            className="rounded-md border border-[#77ACA2]/30 bg-[#468189]/20 px-2 py-0.5 font-mono text-[11px] text-[#F4E9CD]"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-[#9DBEBB]/15 pt-3">
                      <p className="mb-2 font-mono text-[11px] text-[#77ACA2]">
                        Salas Blue Team completadas (
                        {SOC_LOGBOOK.completedRooms.length}):
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {SOC_LOGBOOK.completedRooms.map((room) => (
                          <span
                            key={room}
                            className="rounded border border-[#9DBEBB]/20 bg-[#062436] px-2 py-0.5 text-[11px] text-[#9DBEBB]"
                          >
                            {room}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-col gap-3 border-t border-[#9DBEBB]/15 bg-[#062436] px-6 py-4 sm:flex-row">
                <a
                  href={SOC_LOGBOOK.tryhackmeProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#F4E9CD] px-4 py-2.5 text-xs font-semibold text-[#031926] transition-all hover:bg-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Ver perfil oficial en TryHackMe
                </a>

                <a
                  href={SOC_LOGBOOK.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#9DBEBB]/30 bg-[#031926] px-4 py-2.5 text-xs font-semibold text-[#F4E9CD] transition-colors hover:border-[#77ACA2]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  Repositorio en GitHub
                </a>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#F4E9CD] px-5 py-2.5 text-xs font-bold text-[#031926] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:bg-white sm:w-auto"
      >
        <Shield className="h-3.5 w-3.5" aria-hidden="true" />
        Ver Bitácora SOC
      </button>
      {modalContent}
    </>
  );
}
