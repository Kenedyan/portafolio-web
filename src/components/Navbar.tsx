"use client";

import { useState } from "react";
import { Download, Menu, ShieldCheck, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800/80 bg-[#0F172A]/80 backdrop-blur-md">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#inicio"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 font-mono text-xs font-bold text-[#38BDF8] transition-all duration-200 group-hover:scale-105 group-hover:border-[#38BDF8] group-hover:bg-[#38BDF8]/20">
            {PROFILE.initials}
          </span>
          <span className="flex flex-col leading-none">
            <span>{PROFILE.shortName}</span>
            <span className="mt-0.5 flex items-center gap-1 font-mono text-[10px] font-normal text-[#10B981]">
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              TI · IA · SOC L1
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-[#38BDF8]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={PROFILE.cvUrl}
            download="CV_Carlos_David_Morales_Bautista.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/50 bg-[#38BDF8]/15 px-3.5 py-2 text-sm font-semibold text-[#38BDF8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-slate-950 hover:shadow-lg hover:shadow-[#38BDF8]/20"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Descargar CV
          </a>
        </div>

        {/* Mobile / Tablet menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#1E293B]/80 text-slate-200 transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#0F172A]/95 px-4 pb-5 pt-3 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-[#1E293B] hover:text-[#38BDF8]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-slate-800/80 pt-3">
            <a
              href={PROFILE.cvUrl}
              download="CV_Carlos_David_Morales_Bautista.pdf"
              onClick={closeMenu}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Descargar CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
