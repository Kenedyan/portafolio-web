"use client";

import { useEffect, useState } from "react";
import { Disc3, Download, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#inicio");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector(link.href)
    ).filter((el): el is Element => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    for (const sec of sections) observer.observe(sec);
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-expo ${
        scrolled
          ? "border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md"
          : "bg-gradient-to-b from-[#031926]/75 to-transparent text-[#F4E9CD]"
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        {/* Left signature */}
        <a
          href="#inicio"
          className={`group flex items-center gap-2.5 transition-colors ${
            scrolled ? "text-[var(--text-primary)]" : "text-[#F4E9CD]"
          }`}
        >
          <Disc3
            className="h-4 w-4 text-[#77ACA2] transition-transform duration-700 ease-expo group-hover:rotate-180"
            aria-hidden="true"
          />
          <span className="text-xl font-black tracking-tighter">
            {PROFILE.initials}
            <span className="text-[#77ACA2]">.</span>
          </span>
          <span className="text-sm font-medium opacity-85 transition-opacity group-hover:opacity-100">
            {PROFILE.shortName}
          </span>
        </a>

        {/* Right clean links + pill CTA */}
        <div className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-5">
            {NAV_LINKS.filter((l) => l.href !== "#contacto").map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`text-sm font-medium transition-colors duration-200 ${
                      scrolled
                        ? isActive
                          ? "text-[var(--text-primary)] underline decoration-[#77ACA2] decoration-2 underline-offset-4"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        : isActive
                          ? "text-[#F4E9CD] underline decoration-[#77ACA2] decoration-2 underline-offset-4"
                          : "text-[#9DBEBB] hover:text-[#F4E9CD]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={PROFILE.cvUrl}
                download="CV_Carlos_David_Morales_Bautista.pdf"
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${
                  scrolled
                    ? "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    : "text-[#9DBEBB] hover:text-[#F4E9CD]"
                }`}
              >
                <span>CV</span>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>

          <a
            href="#contacto"
            className={`inline-flex items-center rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ease-expo hover:-translate-y-0.5 ${
              scrolled
                ? "bg-[var(--text-primary)] text-[var(--bg-page)] hover:opacity-90"
                : "bg-[#F4E9CD] text-[#031926] hover:bg-white"
            }`}
          >
            Contactar
          </a>

          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              scrolled
                ? "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]"
                : "border-white/20 bg-black/40 text-white backdrop-blur"
            }`}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)]/95 px-5 pb-5 pt-3 text-[var(--text-primary)] backdrop-blur-md lg:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
            <a
              href={PROFILE.cvUrl}
              download="CV_Carlos_David_Morales_Bautista.pdf"
              onClick={closeMenu}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--bg-page)]"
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
