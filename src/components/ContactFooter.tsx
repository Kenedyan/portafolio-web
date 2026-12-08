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
  Shield,
} from "lucide-react";
import { NAV_LINKS, PROFILE, SOC_LOGBOOK } from "@/data/portfolio";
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
    <footer id="contacto" className="bg-[var(--bg-page)] pb-12 pt-20 sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 shadow-xl sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl"
              style={{ background: "var(--hero-sky-glow)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-56 w-56 rounded-full blur-3xl"
              style={{ background: "var(--hero-glow)" }}
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-emerald)]/35 bg-[var(--accent-emerald)]/10 px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-emerald)]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  San Cristóbal de las Casas o Remoto
                </span>

                <h2 className="text-4xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl">
                  Hablemos.
                </h2>

                <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                  Disponible para vacantes y colaboraciones en{" "}
                  <span className="font-semibold text-[var(--text-primary)]">
                    Desarrollo Web, Automatización con IA, Administración /
                    Soporte TI y Ciberseguridad SOC L1
                  </span>{" "}
                  en San Cristóbal de las Casas, Chiapas o remoto.
                </p>
              </div>

              <div className="space-y-3.5 lg:col-span-6">
                {/* Interactive Email Card */}
                <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] p-4 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-sky)]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-sky)]/10 text-[var(--accent-sky)]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="truncate font-mono text-xs sm:text-sm">
                      {PROFILE.email}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${
                      copied
                        ? "border border-[var(--accent-emerald)]/60 bg-[var(--accent-emerald)]/15 text-[var(--accent-emerald)]"
                        : "bg-[var(--text-primary)] text-[var(--bg-page)] hover:opacity-90"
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
                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-4 py-3 text-xs font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-emerald)] hover:text-[var(--accent-emerald)] sm:text-sm"
                  >
                    <Phone
                      className="h-4 w-4 text-[var(--accent-emerald)]"
                      aria-hidden="true"
                    />
                    <span className="font-mono">{PROFILE.phoneDisplay}</span>
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-sky)] hover:text-[var(--accent-sky)]"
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
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-sky)] hover:text-[var(--accent-sky)]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                    <ExternalLink
                      className="h-3 w-3 opacity-60"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={SOC_LOGBOOK.tryhackmeProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-emerald)] hover:text-[var(--accent-emerald)]"
                  >
                    <Shield
                      className="h-4 w-4 text-[var(--accent-emerald)]"
                      aria-hidden="true"
                    />
                    <span>TryHackMe</span>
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
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#inicio"
              aria-label="Volver arriba"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-sky)] hover:text-[var(--accent-sky)]"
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
