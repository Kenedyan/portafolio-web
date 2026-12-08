"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHref, setActiveHref] = useState("#inicio");

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const pct =
        scrollable > 0
          ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100))
          : 0;
      setScrollProgress(pct);
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md transition-colors duration-300">
      {/* Top scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[var(--accent-emerald)] via-[var(--accent-sky)] to-[var(--accent-emerald)] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Minimal editorial signature */}
        <a
          href="#inicio"
          className="group flex items-center gap-2 text-lg font-black tracking-tighter text-[var(--text-primary)]"
        >
          <span>cm</span>
          <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent-emerald)] transition-transform duration-300 ease-expo group-hover:scale-150" />
          <span className="hidden text-xs font-medium tracking-normal text-[var(--text-muted)] sm:inline">
            / {PROFILE.shortName}
          </span>
        </a>

        {/* Centered floating pill navigation with active indicator */}
        <ul className="hidden items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 px-2 py-1 shadow-sm lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ease-expo ${
                    isActive
                      ? "bg-[var(--text-primary)] text-[var(--bg-page)] shadow-sm"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-page)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right actions: Theme toggle + CV */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <a
            href={PROFILE.cvUrl}
            download="CV_Carlos_David_Morales_Bautista.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--text-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-page)] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Descargar CV
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-sky)]"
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
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)]/95 px-4 pb-5 pt-3 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
            <a
              href={PROFILE.cvUrl}
              download="CV_Carlos_David_Morales_Bautista.pdf"
              onClick={closeMenu}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--bg-page)] transition-opacity hover:opacity-90"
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
