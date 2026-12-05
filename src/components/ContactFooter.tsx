"use client";

import { useState } from "react";
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { ScrollReveal } from "./ScrollReveal";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <footer
      id="contacto"
      className="bg-[#0B1120] pb-10 pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-[#1E293B] via-[#1E293B]/95 to-[#0F172A] p-8 shadow-2xl sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#38BDF8]/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-56 w-56 rounded-full bg-[#10B981]/12 blur-3xl"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3 py-1 font-mono text-xs font-semibold text-[#10B981]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  San Cristóbal de las Casas o Remoto
                </span>

                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  ¿Listo para colaborar en tu próximo proyecto o equipo TI?
                </h2>

                <p className="max-w-xl text-base leading-relaxed text-slate-300">
                  Abierto a vacantes en{" "}
                  <span className="font-medium text-white">
                    Desarrollo Web, Automatización con IA, Soporte TI y
                    Ciberseguridad SOC L1
                  </span>{" "}
                  en San Cristóbal de las Casas, Chiapas o modalidad remota.
                </p>
              </div>

              <div className="space-y-3.5 lg:col-span-6">
                {/* Interactive Email Card */}
                <div className="flex flex-col gap-3 rounded-2xl border border-slate-700/80 bg-[#0F172A]/85 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-3 text-sm font-medium text-slate-200 transition-colors hover:text-[#38BDF8]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8]/10 text-[#38BDF8]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="truncate font-mono text-xs sm:text-sm">
                      {PROFILE.email}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${
                      copied
                        ? "border border-[#10B981]/60 bg-[#10B981]/15 text-[#10B981]"
                        : "bg-[#38BDF8] text-slate-950 hover:bg-sky-300"
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ¡Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copiar correo
                      </>
                    )}
                  </button>
                </div>

                {/* Phone & Socials */}
                <div className="grid gap-3 sm:grid-cols-3">
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#0F172A]/75 px-4 py-3 text-xs font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10B981]/60 hover:text-[#10B981] sm:text-sm"
                  >
                    <Phone className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                    <span className="font-mono">{PROFILE.phoneDisplay}</span>
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#0F172A]/75 px-4 py-3 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                    <ExternalLink
                      className="h-3 w-3 opacity-60"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#0F172A]/75 px-4 py-3 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                    <ExternalLink
                      className="h-3 w-3 opacity-60"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#38BDF8]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#inicio"
              aria-label="Volver arriba"
              className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-[#1E293B] px-2.5 py-1 text-slate-300 transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Subir
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
