"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Shield } from "lucide-react";
import { HERO_KPIS, PROFILE } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface HeroNote {
  id: string;
  part: string;
  title: string;
  detail: string;
  side: "left" | "right";
  pin: [number, number]; // Normalized [x, y] target on portrait stage
  boxTopPct: number;
  loopRx: number;
  loopRy: number;
}

const HERO_NOTES: HeroNote[] = [
  {
    id: "formacion",
    part: "01 / Formación",
    title: "Maestría en Bases de Datos",
    detail:
      "Univ. de los Altos de Chiapas + Lic. en Informática (Graduado con Honores).",
    side: "left",
    pin: [0.43, 0.34],
    boxTopPct: 24,
    loopRx: 26,
    loopRy: 18,
  },
  {
    id: "ia-crm",
    part: "02 / Impacto IA",
    title: "-40% tiempos operativos",
    detail:
      "Flujos automatizados con n8n, GoHighLevel e IA generativa (+30% reportes).",
    side: "left",
    pin: [0.41, 0.62],
    boxTopPct: 54,
    loopRx: 34,
    loopRy: 22,
  },
  {
    id: "produccion",
    part: "03 / Producción",
    title: "Sistemas reales en vivo",
    detail:
      "Taller Lupita PWA (vendida en Netlify) & Cartera EasyBroker (+700 inmuebles).",
    side: "right",
    pin: [0.58, 0.36],
    boxTopPct: 25,
    loopRx: 28,
    loopRy: 19,
  },
  {
    id: "soc-l1",
    part: "04 / Blue Team",
    title: "SOC Level 1 en curso",
    detail:
      "TryHackMe (@bau.morales0695), análisis SIEM, redes VPN/AD, DRP y Cisco CCNA.",
    side: "right",
    pin: [0.57, 0.61],
    boxTopPct: 54,
    loopRx: 30,
    loopRy: 20,
  },
];

/** Quadratic bezier arrow path from note card edge to portrait pin + arrowhead */
function buildCurvedArrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  side: "left" | "right"
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const bend = dist * 0.17 * (side === "left" ? -1 : 1);
  const cx = (x1 + x2) / 2 + (-dy / dist) * bend;
  const cy = (y1 + y2) / 2 + (dx / dist) * bend;
  const angle = Math.atan2(y2 - cy, x2 - cx);

  const head = (offsetAngle: number, len: number) =>
    `M${x2.toFixed(1)} ${y2.toFixed(1)}l${(-Math.cos(angle + offsetAngle) * len).toFixed(1)} ${(-Math.sin(angle + offsetAngle) * len).toFixed(1)}`;

  return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}${head(0.5, 11)}${head(-0.42, 9)}`;
}

/** Organic hand-drawn imperfect oval loop around target pin */
function buildHandLoop(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  seed: number
) {
  const startAngle = -2.3 + seed * 0.4;
  const tilt = -0.12 + seed * 0.05;
  let path = "";
  const steps = 52;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = startAngle + t * Math.PI * 2 * 1.14;
    const wobble =
      (0.95 + 0.09 * t) * (1 + 0.025 * Math.sin(angle * 3 + seed * 2));
    const px = Math.cos(angle) * rx * wobble;
    const py = Math.sin(angle) * ry * wobble;
    const x = cx + px * Math.cos(tilt) - py * Math.sin(tilt);
    const y = cy + px * Math.sin(tilt) + py * Math.cos(tilt);
    path += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return path;
}

interface HeroCinematicProps {
  portrait: ReactNode;
}

export function HeroCinematic({ portrait }: HeroCinematicProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);

  const layoutArrows = useCallback(() => {
    const stage = stageRef.current;
    const overlay = overlayRef.current;
    if (!stage || !overlay || overlay.offsetWidth === 0) return;

    const stageRect = stage.getBoundingClientRect();
    const w = stageRect.width;
    const h = stageRect.height;

    HERO_NOTES.forEach((note, idx) => {
      const card = stage.querySelector<HTMLElement>(
        `[data-note-card="${note.id}"]`
      );
      const linePath = stage.querySelector<SVGPathElement>(
        `[data-note-line="${note.id}"]`
      );
      const loopPath = stage.querySelector<SVGPathElement>(
        `[data-note-loop="${note.id}"]`
      );
      if (!card || !linePath || !loopPath) return;

      const cardRect = card.getBoundingClientRect();
      const startX =
        note.side === "left"
          ? cardRect.right - stageRect.left + 10
          : cardRect.left - stageRect.left - 10;
      const startY = cardRect.top - stageRect.top + 28;

      const targetX = note.pin[0] * w;
      const targetY = note.pin[1] * h;

      linePath.setAttribute(
        "d",
        buildCurvedArrow(startX, startY, targetX, targetY, note.side)
      );
      loopPath.setAttribute(
        "d",
        buildHandLoop(targetX, targetY, note.loopRx, note.loopRy, idx)
      );
      const len = loopPath.getTotalLength();
      loopPath.style.strokeDasharray = `${len}`;
      if (openNoteId !== note.id) {
        loopPath.style.strokeDashoffset = `${len}`;
      } else {
        loopPath.style.strokeDashoffset = "0";
      }
    });
  }, [openNoteId]);

  useLayoutEffect(() => {
    layoutArrows();
    const overlay = overlayRef.current;
    if (!overlay) return;

    const ro = new ResizeObserver(() => layoutArrows());
    ro.observe(overlay);
    document.fonts?.ready?.then(() => layoutArrows());
    window.addEventListener("resize", layoutArrows);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", layoutArrows);
    };
  }, [layoutArrows]);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      // Initial entrance animations (expo.out staggered reveals)
      gsap.from(".cover-word", {
        yPercent: 120,
        opacity: 0,
        duration: 1.15,
        ease: "expo.out",
        stagger: 0.12,
      });

      gsap.from(".hero-fade", {
        y: 26,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.18,
      });

      // Draw arrows on initial load
      gsap.from("[data-note-line]", {
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        delay: 0.35,
        ease: "power2.out",
      });

      // Subtle pointer parallax on desktop
      if (isFinePointer) {
        const typeEl = stage.querySelectorAll(".cover-type");
        const mediaEl = stage.querySelectorAll(".cover-photo, .note-overlay");
        const qTypeX = gsap.quickTo(typeEl, "x", {
          duration: 1.1,
          ease: "power3.out",
        });
        const qTypeY = gsap.quickTo(typeEl, "y", {
          duration: 1.1,
          ease: "power3.out",
        });
        const qMediaX = gsap.quickTo(mediaEl, "x", {
          duration: 1.35,
          ease: "power3.out",
        });
        const qMediaY = gsap.quickTo(mediaEl, "y", {
          duration: 1.35,
          ease: "power3.out",
        });

        const handlePointer = (e: PointerEvent) => {
          const rect = stage.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
          qTypeX(nx * -18);
          qTypeY(ny * -9);
          qMediaX(nx * 8);
          qMediaY(ny * 4);
        };

        const handleLeave = () => {
          qTypeX(0);
          qTypeY(0);
          qMediaX(0);
          qMediaY(0);
        };

        stage.addEventListener("pointermove", handlePointer);
        stage.addEventListener("pointerleave", handleLeave);
      }

      // GSAP ScrollTrigger pinned cinematic morph (desktop)
      if (isDesktop) {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".hero-pin",
            start: "top top",
            end: "+=135%",
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
          },
        });

        tl.to(
          ".hero-frame",
          {
            clipPath: "inset(9% 29% 9% 29% round 28px)",
            duration: 1,
          },
          0
        )
          .fromTo(
            ".hero-image",
            { scale: 1.07 },
            { scale: 1, duration: 1 },
            0
          )
          .to(
            ".hero-first",
            { xPercent: -48, opacity: 0, duration: 0.55, ease: "power2.in" },
            0
          )
          .to(
            ".hero-last",
            { xPercent: 48, opacity: 0, duration: 0.55, ease: "power2.in" },
            0
          )
          .to(
            ".hero-lead",
            { y: -28, opacity: 0, duration: 0.3, ease: "power1.in" },
            0
          )
          .to(
            ".note-overlay",
            { autoAlpha: 0, duration: 0.22, ease: "power1.in" },
            0
          )
          .from(
            ".statement-reveal",
            {
              y: 36,
              opacity: 0,
              duration: 0.42,
              stagger: 0.08,
              ease: "power3.out",
            },
            0.58
          )
          .to({}, { duration: 0.25 });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const toggleNote = (id: string) => {
    setOpenNoteId((prev) => (prev === id ? null : id));
  };

  return (
    <div ref={rootRef} className="relative bg-[#0b110d] text-[#f4f4f1]">
      <div
        ref={stageRef}
        data-has-open={openNoteId ? "true" : "false"}
        className="hero-sequence hero-pin relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0b110d]"
      >
        {/* Full-bleed atmospheric portrait stage */}
        <div
          className="hero-frame absolute inset-0 overflow-hidden bg-[#0b110d]"
          style={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
        >
          {/* Ambient deep forest & warm amber glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(21,128,61,0.22),rgba(11,17,13,0.92)_68%)]"
          />

          {/* Centered editorial portrait */}
          <div className="cover-photo hero-image pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="relative h-[78svh] w-full max-w-[560px] overflow-hidden opacity-90 sm:h-[84svh]">
              {portrait}
              {/* Soft edge fade into #0b110d */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_38%,#0b110d_92%)]"
              />
            </div>
          </div>

          {/* Scrim for crisp contrast */}
          <div
            aria-hidden="true"
            className="hero-scrim pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-[#0b110d]/95"
          />
        </div>

        {/* Viewfinder corner reticles & live status */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5%] z-10 hidden border border-[#f4f4f1]/10 md:block"
        >
          <span className="absolute -left-1 -top-1 h-4 w-4 border-l-2 border-t-2 border-[#f4f4f1]/45" />
          <span className="absolute -right-1 -top-1 h-4 w-4 border-r-2 border-t-2 border-[#f4f4f1]/45" />
          <span className="absolute -bottom-1 -left-1 h-4 w-4 border-b-2 border-l-2 border-[#f4f4f1]/45" />
          <span className="absolute -bottom-1 -right-1 h-4 w-4 border-b-2 border-r-2 border-[#f4f4f1]/45" />
        </div>

        {/* Giant editorial cover typography (CARLOS left / MORALES right) */}
        <div className="cover-type pointer-events-none relative z-20 mx-auto flex w-full max-w-7xl items-start justify-between px-5 pt-24 sm:px-8 sm:pt-28">
          <h1 className="sr-only">
            {PROFILE.name} — {PROFILE.title}
          </h1>

          <div
            aria-hidden="true"
            className="hero-first overflow-hidden text-[clamp(2.8rem,8.5vw,7.4rem)] font-black uppercase leading-[0.86] tracking-[-0.04em] text-[#f4f4f1]"
          >
            <span className="cover-word block">Carlos</span>
          </div>

          <div
            aria-hidden="true"
            className="hero-last overflow-hidden text-right text-[clamp(2.8rem,8.5vw,7.4rem)] font-black uppercase leading-[0.86] tracking-[-0.04em] text-[#f4f4f1]/95"
          >
            <span className="cover-word block">Morales</span>
          </div>
        </div>

        {/* Handwritten Caveat callouts & SVG curved arrows overlay (desktop) */}
        <div
          ref={overlayRef}
          className="note-overlay pointer-events-none absolute inset-0 z-30 hidden lg:block"
        >
          {/* SVG arrows & loops layer */}
          <svg
            aria-hidden="true"
            className="note-glow absolute inset-0 h-full w-full overflow-visible"
            fill="none"
            stroke="#fff1dc"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {HERO_NOTES.map((note) => {
              const isOpen = openNoteId === note.id;
              return (
                <g key={note.id}>
                  <path
                    data-note-loop={note.id}
                    data-open={isOpen ? "true" : "false"}
                    strokeWidth={2.25}
                  />
                  <path
                    data-note-line={note.id}
                    data-open={isOpen ? "true" : "false"}
                    strokeWidth={2}
                  />
                </g>
              );
            })}
          </svg>

          {/* Interactive handwritten callout cards */}
          <ul aria-label="Notas destacadas del perfil">
            {HERO_NOTES.map((note) => {
              const isOpen = openNoteId === note.id;
              return (
                <li
                  key={note.id}
                  data-note-card={note.id}
                  data-open={isOpen ? "true" : "false"}
                  style={{ top: `${note.boxTopPct}%` }}
                  className={`note-light pointer-events-auto absolute w-[16.5rem] transition-opacity duration-300 ${
                    note.side === "left"
                      ? "left-[max(2rem,4vw)] text-right"
                      : "right-[max(2rem,4vw)] text-left"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleNote(note.id)}
                    onMouseEnter={() => setOpenNoteId(note.id)}
                    onMouseLeave={() => setOpenNoteId(null)}
                    className={`block w-full cursor-pointer rounded-md px-1 py-0.5 text-[#fff7ec] ${
                      note.side === "left" ? "text-right" : "text-left"
                    }`}
                  >
                    <span className="font-hand block text-[21px] font-medium leading-none text-[#ffd29a]">
                      {note.part}
                    </span>
                    <span className="font-hand mt-1 block text-[28px] font-semibold leading-[1.02]">
                      {note.title}
                    </span>
                    <span
                      className="note-detail"
                      data-open={isOpen ? "true" : "false"}
                    >
                      <span className="font-hand block pt-1 text-[21px] font-medium leading-[1.1] text-[#fff7ec]/85">
                        {note.detail}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Scroll-pinned Statement Reveal (appears when Hero morphs on scroll) */}
        <div className="pointer-events-none absolute inset-0 z-25 hidden items-center justify-center px-6 text-center lg:flex">
          <div className="max-w-3xl space-y-5">
            <p className="statement-reveal text-3xl font-bold leading-tight tracking-tight text-[#f4f4f1] xl:text-4xl">
              Diseño y construyo{" "}
              <span className="text-[#ffd29a]">software en producción</span>,
              automatizo procesos con IA y protejo datos e infraestructura.
            </p>
            <div className="statement-reveal flex flex-wrap justify-center gap-2.5 font-mono text-xs text-[#f4f4f1]/85">
              {HERO_KPIS.map((k) => (
                <span
                  key={k.label}
                  className="rounded-full border border-white/15 bg-black/55 px-3 py-1 backdrop-blur-sm"
                >
                  <strong className="text-[#ffd29a]">{k.value}</strong> ·{" "}
                  {k.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom hero lead + CTAs + exposure bar matching ref_hero.png */}
        <div className="hero-lead relative z-30 mx-auto w-full max-w-7xl px-5 pb-10 sm:px-8 sm:pb-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="hero-fade max-w-xl space-y-3">
              {/* System status pill */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/40 bg-black/55 px-3 py-1 font-mono text-[11px] text-[#f4f4f1] backdrop-blur-sm">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                </span>
                <span className="font-semibold text-[#10B981]">
                  SYS_STATUS:
                </span>
                <span>{PROFILE.availability}</span>
              </div>

              <p className="text-sm font-semibold text-[#f4f4f1] sm:text-base">
                {PROFILE.title} ·{" "}
                <span className="text-[#ffd29a]">{PROFILE.location}</span>
              </p>

              <p className="text-base leading-relaxed text-[#f4f4f1]/85 sm:text-lg">
                {PROFILE.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#proyectos"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f4f4f1] px-5 py-2.5 text-sm font-semibold text-[#111315] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:bg-white"
                >
                  <span>Ver proyectos</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.cvUrl}
                  download="CV_Carlos_David_Morales_Bautista.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#f4f4f1]/30 bg-black/35 px-5 py-2.5 text-sm font-semibold text-[#f4f4f1] backdrop-blur-sm transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[#ffd29a] hover:text-[#ffd29a]"
                >
                  <span>Currículum</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#proyecto-laboratorios-soc"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/40 bg-[#10B981]/15 px-4 py-2.5 font-mono text-xs font-semibold text-[#10B981] backdrop-blur-sm transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:bg-[#10B981]/25"
                >
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>SOC Level 1 (En curso)</span>
                </a>
              </div>
            </div>

            {/* Right viewfinder telemetry + mobile notes */}
            <div className="hero-fade flex flex-col items-start gap-2 lg:items-end">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#f4f4f1]/75">
                <span className="exposure-dot inline-block h-2 w-2 rounded-full bg-[#ff6b5b]" />
                <span>EXP 1/125s · MAESTRÍA BD · HONORES</span>
              </div>

              {/* Compact handwritten notes for mobile / tablet */}
              <div className="mt-2 grid w-full grid-cols-2 gap-2 lg:hidden">
                {HERO_NOTES.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-xl border border-white/10 bg-black/50 p-2.5 backdrop-blur-sm"
                  >
                    <span className="font-hand block text-sm text-[#ffd29a]">
                      {n.part}
                    </span>
                    <span className="font-hand block text-lg font-semibold leading-tight text-[#fff7ec]">
                      {n.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Summary Bar right below the cover */}
      <div className="border-y border-[var(--border-subtle)] bg-[var(--bg-page)] py-8 text-[var(--text-primary)]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3.5 px-4 sm:px-6 md:grid-cols-3 lg:grid-cols-5 lg:px-8">
          {HERO_KPIS.map((kpi) => {
            const inner = (
              <>
                <div className="flex items-center justify-between gap-2">
                  {kpi.isLiveStatus ? (
                    <span className="inline-flex items-center gap-2 font-mono text-lg font-bold text-[var(--text-primary)]">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                      {kpi.value}
                    </span>
                  ) : (
                    <span className="font-mono text-2xl font-bold text-[#ffd29a] dark:text-[#ffd29a] [.light_&]:text-[#b45309]">
                      {kpi.value}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                  {kpi.label}
                </p>
              </>
            );

            if (kpi.href) {
              return (
                <a
                  key={kpi.label}
                  href={kpi.href}
                  className="col-span-2 flex flex-col justify-between rounded-2xl border border-[#10B981]/35 bg-[var(--bg-card)] p-4 transition-transform duration-300 ease-expo hover:-translate-y-1 hover:border-[#ffd29a] md:col-span-1"
                >
                  {inner}
                </a>
              );
            }

            return (
              <div
                key={kpi.label}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4"
              >
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
