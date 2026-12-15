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
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./BrandIcons";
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
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-xl sm:p-10 lg:p-12">
            <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="min-w-0 space-y-4 lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card-muted)] px-3 py-1 font-mono text-xs font-semibold text-[var(--text-secondary)]">
                    <MapPin
                      className="h-3.5 w-3.5 text-[#77ACA2]"
                      aria-hidden="true"
                    />
                    San Cristóbal de las Casas o Remoto
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#77ACA2]/40 bg-[var(--bg-card-muted)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#77ACA2]" />
                    {PROFILE.availability}
                  </span>
                </div>

                <h2 className="text-4xl font-black tracking-tight text-[var(--text-primary)] sm:text-6xl">
                  Hablemos
                  <span className="text-[#77ACA2]">.</span>
                </h2>

                <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                  Disponible para vacantes y colaboraciones en{" "}
                  <span className="font-semibold text-[var(--text-primary)]">
                    Bases de Datos, Automatización con IA, Desarrollo Web,
                    Administración / Soporte TI y Ciberseguridad SOC Jr
                  </span>{" "}
                  en San Cristóbal de las Casas, Chiapas o remoto.
                </p>
              </div>

              <div className="min-w-0 space-y-3.5 lg:col-span-7">
                {/* Interactive Email Card */}
                <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:p-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 flex-1 items-center gap-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-warm)]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 truncate font-mono text-[11px] sm:text-xs xl:text-sm">
                      {PROFILE.email}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 ease-expo ${
                      copied
                        ? "border border-[#77ACA2]/60 bg-[#468189]/25 text-[#9DBEBB]"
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

                {/* WhatsApp, Phone & Socials */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-contact-btn="whatsapp"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[#22c55e] hover:bg-[#22c55e]/10 hover:text-[#4ade80] hover:shadow-[0_0_24px_rgba(34,197,94,0.45),inset_0_0_12px_rgba(34,197,94,0.16)] sm:col-span-2"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[var(--text-secondary)] transition-colors duration-300 group-hover:text-[#22c55e]" />
                    <span>WhatsApp</span>
                    <span className="font-mono text-xs text-[var(--text-secondary)] transition-colors duration-300 group-hover:text-[#86efac]">
                      {PROFILE.phoneDisplay}
                    </span>
                    <ExternalLink
                      className="h-3.5 w-3.5 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PROFILE.phoneHref}
                    data-contact-btn="phone"
                    className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-4 py-3 text-xs font-medium text-[var(--text-primary)] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[var(--accent-warm)] sm:text-sm"
                  >
                    <Phone
                      className="h-4 w-4 text-[#77ACA2]"
                      aria-hidden="true"
                    />
                    <span className="font-mono">{PROFILE.phoneDisplay}</span>
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-contact-btn="github"
                    className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[#f8fafc] hover:bg-[#000000] hover:text-white hover:shadow-[0_0_24px_rgba(255,255,255,0.38),0_0_8px_rgba(255,255,255,0.55),inset_0_0_16px_rgba(0,0,0,0.95)]"
                  >
                    <GitHubIcon className="h-4 w-4 text-[var(--text-secondary)] transition-colors duration-300 group-hover:text-white" />
                    <span>GitHub</span>
                    <ExternalLink
                      className="h-3 w-3 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-contact-btn="linkedin"
                    className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#38bdf8]/10 hover:text-[#7dd3fc] hover:shadow-[0_0_24px_rgba(56,189,248,0.45),inset_0_0_12px_rgba(56,189,248,0.16)]"
                  >
                    <LinkedInIcon className="h-4 w-4 text-[var(--text-secondary)] transition-colors duration-300 group-hover:text-[#38bdf8]" />
                    <span>LinkedIn</span>
                    <ExternalLink
                      className="h-3 w-3 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={SOC_LOGBOOK.tryhackmeProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-contact-btn="tryhackme"
                    className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[#ef4444] hover:bg-[#ef4444]/10 hover:text-[#fca5a5] hover:shadow-[0_0_24px_rgba(239,68,68,0.45),inset_0_0_12px_rgba(239,68,68,0.16)]"
                  >
                    <Shield
                      className="h-4 w-4 text-[var(--text-secondary)] transition-colors duration-300 group-hover:text-[#ef4444]"
                      aria-hidden="true"
                    />
                    <span>TryHackMe</span>
                    <ExternalLink
                      className="h-3 w-3 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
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

          <div className="flex flex-wrap items-center justify-center gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            ))}
            <span
              className="hidden h-3 w-px bg-[var(--border-subtle)] xl:inline-block"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-footer-social="linkedin"
                className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-[var(--text-secondary)] transition-all duration-300 ease-expo hover:border-[#38bdf8] hover:bg-[#38bdf8]/10 hover:text-[#7dd3fc] hover:shadow-[0_0_16px_rgba(56,189,248,0.4)]"
              >
                <LinkedInIcon className="h-3.5 w-3.5 transition-colors duration-300 group-hover:text-[#38bdf8]" />
                <span>LinkedIn</span>
                <ExternalLink
                  className="h-2.5 w-2.5 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-footer-social="github"
                className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-[var(--text-secondary)] transition-all duration-300 ease-expo hover:border-[#f8fafc] hover:bg-[#000000] hover:text-white hover:shadow-[0_0_16px_rgba(255,255,255,0.35)]"
              >
                <GitHubIcon className="h-3.5 w-3.5 transition-colors duration-300 group-hover:text-white" />
                <span>GitHub</span>
                <ExternalLink
                  className="h-2.5 w-2.5 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>

              <a
                href={SOC_LOGBOOK.tryhackmeProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-footer-social="tryhackme"
                className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-[var(--text-secondary)] transition-all duration-300 ease-expo hover:border-[#ef4444] hover:bg-[#ef4444]/10 hover:text-[#fca5a5] hover:shadow-[0_0_16px_rgba(239,68,68,0.4)]"
              >
                <Shield
                  className="h-3.5 w-3.5 transition-colors duration-300 group-hover:text-[#ef4444]"
                  aria-hidden="true"
                />
                <span>TryHackMe</span>
                <ExternalLink
                  className="h-2.5 w-2.5 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
            </div>
            <a
              href="#inicio"
              aria-label="Volver arriba"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-warm)] hover:text-[var(--text-primary)]"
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
