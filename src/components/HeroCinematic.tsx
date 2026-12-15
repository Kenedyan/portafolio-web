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
import { ArrowDown, ArrowUpRight, ExternalLink, Shield } from "lucide-react";
import { HERO_KPIS, PROFILE, SOC_LOGBOOK } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { RoboDog3D } from "./RoboDog3D";

gsap.registerPlugin(ScrollTrigger);

interface HeroNote {
  id: string;
  part: string;
  title: string;
  detail: string;
  side: "left" | "right";
  pin: [number, number]; // Normalized [x, y] target on portrait stage
  loopRx: number;
  loopRy: number;
}

interface ArrowGeometry {
  line: string;
  loop: string;
  loopLen: number;
}

const HERO_NOTES: HeroNote[] = [
  {
    id: "formacion",
    part: "01 / Doble Honores",
    title: "Maestría BD & Lic. TI",
    detail:
      "Maestría en Bases de Datos y Lic. en Informática — ambos grados titulados con Honores.",
    side: "left",
    pin: [0.43, 0.27],
    loopRx: 26,
    loopRy: 18,
  },
  {
    id: "ia-crm",
    part: "02 / Impacto IA",
    title: "-40% tiempos operativos",
    detail:
      "Orquestación en n8n, GoHighLevel e IA generativa (-40% operación y +30% agilidad en reportes).",
    side: "left",
    pin: [0.42, 0.42],
    loopRx: 32,
    loopRy: 20,
  },
  {
    id: "produccion",
    part: "03 / Producción",
    title: "SaaS, MLS y Visor 3D",
    detail:
      "Apps reales en Vercel y Netlify: Pixel & Print 3D, Cartera EasyBroker (+700 inmuebles) y PWA vendido.",
    side: "right",
    pin: [0.57, 0.28],
    loopRx: 28,
    loopRy: 19,
  },
  {
    id: "soc-l1",
    part: "04 / Formación SOC L1",
    title: "SOC L1 en curso (TryHackMe)",
    detail:
      "Estudiando SOC Level 1 en TryHackMe (@placefsociety · Top 30%), prácticas SIEM, redes VPN/AD y Cisco CCNA.",
    side: "right",
    pin: [0.56, 0.43],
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
  const bend = dist * 0.08 * (side === "left" ? 1 : -1);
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
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);
  const [arrows, setArrows] = useState<Record<string, ArrowGeometry>>({});

  const computeArrows = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const stageRect = stage.getBoundingClientRect();
    const w = stageRect.width;
    const h = stageRect.height;
    if (w < 1024 || h === 0) return;

    // Position note stacks dynamically below CARLOS / MORALES across all desktop widths
    let maxCoverBottom = 0;
    stage.querySelectorAll<HTMLElement>(".hero-first, .hero-last").forEach((box) => {
      const rect = box.getBoundingClientRect();
      if (rect.height > 0) {
        maxCoverBottom = Math.max(maxCoverBottom, rect.bottom - stageRect.top);
      }
    });
    if (maxCoverBottom > 0) {
      const targetNotesTop = Math.max(166, Math.round(maxCoverBottom + 18));
      stage
        .querySelectorAll<HTMLElement>("[data-note-list]")
        .forEach((list) => {
          list.style.top = `${targetNotesTop}px`;
        });
    }

    const nextArrows: Record<string, ArrowGeometry> = {};

    HERO_NOTES.forEach((note, idx) => {
      const card = stage.querySelector<HTMLElement>(
        `[data-note-card="${note.id}"]`
      );
      if (!card) return;

      const cardRect = card.getBoundingClientRect();
      if (cardRect.width === 0) return;

      const startX =
        note.side === "left"
          ? cardRect.right - stageRect.left + 12
          : cardRect.left - stageRect.left - 12;
      const startY = cardRect.top - stageRect.top + 26;

      const targetX = note.pin[0] * w;
      const targetY = note.pin[1] * h;

      const line = buildCurvedArrow(startX, startY, targetX, targetY, note.side);
      const loop = buildHandLoop(targetX, targetY, note.loopRx, note.loopRy, idx);
      const approxLen =
        Math.PI * (3 * (note.loopRx + note.loopRy) - Math.sqrt((3 * note.loopRx + note.loopRy) * (note.loopRx + 3 * note.loopRy))) * 1.18;

      nextArrows[note.id] = {
        line,
        loop,
        loopLen: Math.round(approxLen),
      };
    });

    if (Object.keys(nextArrows).length > 0) {
      setArrows(nextArrows);
    }
  }, []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const frame = requestAnimationFrame(() => computeArrows());
    const ro = new ResizeObserver(() => computeArrows());
    ro.observe(stage);
    stage
      .querySelectorAll<HTMLElement>("[data-note-card], .hero-first, .hero-last")
      .forEach((el) => ro.observe(el));
    document.fonts?.ready?.then(() => computeArrows());
    window.addEventListener("resize", computeArrows);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("resize", computeArrows);
    };
  }, [computeArrows]);

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    const syncWhileAnimating = (now: number) => {
      computeArrows();
      if (now - start < 420) {
        rafId = requestAnimationFrame(syncWhileAnimating);
      }
    };
    rafId = requestAnimationFrame(syncWhileAnimating);
    return () => cancelAnimationFrame(rafId);
  }, [openNoteId, computeArrows]);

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
    <div ref={rootRef} className="relative bg-[#031926] text-[#F4E9CD]">
      <div
        ref={stageRef}
        data-has-open={openNoteId ? "true" : "false"}
        className="hero-sequence hero-pin relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#031926] lg:min-h-[max(100svh,44rem)]"
      >
        {/* Full-bleed atmospheric portrait stage */}
        <div
          className="hero-frame absolute inset-0 overflow-hidden bg-[#031926]"
          style={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(70,129,137,0.34),rgba(3,25,38,0.94)_68%)]"
          />

          <div className="cover-photo hero-image pointer-events-none absolute inset-0 flex items-start justify-center pt-16 lg:items-center lg:pt-0">
            <div className="relative h-[50svh] w-full max-w-[540px] overflow-hidden opacity-90 sm:h-[58svh] lg:h-[84svh]">
              {portrait}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_38%,#031926_92%)]"
              />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hero-scrim pointer-events-none absolute inset-0 bg-gradient-to-b from-[#031926]/65 via-[#031926]/60 to-[#031926] lg:from-[#031926]/55 lg:via-transparent lg:to-[#031926]/95"
          />
        </div>

        {/* Viewfinder corner reticles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3%] z-10 hidden border border-[#9DBEBB]/15 md:block xl:inset-[4.5%]"
        >
          <span className="absolute -left-1 -top-1 h-4 w-4 border-l-2 border-t-2 border-[#77ACA2]/60" />
          <span className="absolute -right-1 -top-1 h-4 w-4 border-r-2 border-t-2 border-[#77ACA2]/60" />
          <span className="absolute -bottom-1 -left-1 h-4 w-4 border-b-2 border-l-2 border-[#77ACA2]/60" />
          <span className="absolute -bottom-1 -right-1 h-4 w-4 border-b-2 border-r-2 border-[#77ACA2]/60" />
        </div>

        {/* Giant editorial cover typography (CARLOS left / MORALES right) */}
        <div className="cover-type pointer-events-none relative z-20 mx-auto flex w-full max-w-7xl items-start justify-between gap-3 px-4 pt-20 sm:px-8 sm:pt-[4.75rem]">
          <h1 className="sr-only">
            {PROFILE.name} — {PROFILE.title}
          </h1>

          <div
            aria-hidden="true"
            className="hero-first overflow-hidden text-[clamp(1.85rem,6.4vw,3.4rem)] font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#F4E9CD] sm:text-[clamp(2.3rem,5.5vw,5rem)]"
          >
            <span className="cover-word block">Carlos</span>
          </div>

          <div
            aria-hidden="true"
            className="hero-last overflow-hidden text-right text-[clamp(1.85rem,6.4vw,3.4rem)] font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#F4E9CD]/95 sm:text-[clamp(2.3rem,5.5vw,5rem)]"
          >
            <span className="cover-word block">Morales</span>
          </div>
        </div>

        {/* Handwritten Caveat callouts & SVG curved arrows overlay (desktop) */}
        <div className="note-overlay pointer-events-none absolute inset-0 z-30 hidden lg:block">
          <svg
            aria-hidden="true"
            className="note-glow absolute inset-0 h-full w-full overflow-visible"
            fill="none"
            stroke="#77ACA2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {HERO_NOTES.map((note) => {
              const isOpen = openNoteId === note.id;
              const geom = arrows[note.id];
              return (
                <g key={note.id}>
                  {geom ? (
                    <>
                      <path
                        data-note-loop={note.id}
                        data-open={isOpen ? "true" : "false"}
                        d={geom.loop}
                        strokeWidth={2.4}
                        style={{
                          strokeDasharray: geom.loopLen,
                          strokeDashoffset: isOpen ? 0 : geom.loopLen,
                        }}
                      />
                      <path
                        data-note-line={note.id}
                        data-open={isOpen ? "true" : "false"}
                        d={geom.line}
                        strokeWidth={2.2}
                      />
                    </>
                  ) : null}
                </g>
              );
            })}
          </svg>

          {(["left", "right"] as const).map((side) => (
            <ul
              key={side}
              data-note-list={side}
              aria-label={
                side === "left"
                  ? "Notas destacadas del perfil (izquierda)"
                  : "Notas destacadas del perfil (derecha)"
              }
              className={`pointer-events-none absolute top-[11rem] flex w-[16.25rem] flex-col gap-2 ${
                side === "left"
                  ? "left-[max(2rem,3.5vw)]"
                  : "right-[max(2rem,3.5vw)]"
              }`}
            >
              {HERO_NOTES.filter((note) => note.side === side).map((note) => {
                const isOpen = openNoteId === note.id;
                return (
                  <li
                    key={note.id}
                    data-note-card={note.id}
                    data-open={isOpen ? "true" : "false"}
                    className={`note-light pointer-events-auto relative w-full transition-opacity duration-300 ${
                      side === "left" ? "text-right" : "text-left"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleNote(note.id)}
                      onMouseEnter={() => setOpenNoteId(note.id)}
                      onMouseLeave={() => setOpenNoteId(null)}
                      className={`block w-full cursor-pointer rounded-xl border border-[#77ACA2]/40 bg-[#031926]/80 px-3 py-1.5 text-[#F4E9CD] shadow-lg shadow-[#468189]/20 backdrop-blur-sm transition-colors duration-200 hover:border-[#9DBEBB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#77ACA2] ${
                        side === "left" ? "text-right" : "text-left"
                      }`}
                    >
                      <span className="font-hand block text-[16px] font-semibold leading-none text-[#77ACA2]">
                        {note.part}
                      </span>
                      <span className="font-hand mt-0.5 block text-[21px] font-bold leading-[1.04] text-[#F4E9CD]">
                        {note.title}
                      </span>
                      <span
                        className="note-detail"
                        data-open={isOpen ? "true" : "false"}
                      >
                        <span className="font-hand block pt-1 text-[16px] font-medium leading-[1.12] text-[#9DBEBB]">
                          {note.detail}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>

        {/* Scroll-pinned Statement Reveal */}
        <div className="pointer-events-none absolute inset-0 z-25 hidden items-center justify-center px-6 text-center lg:flex">
          <div className="max-w-3xl space-y-5">
            <p className="statement-reveal text-3xl font-bold leading-tight tracking-tight text-[#F4E9CD] drop-shadow-[0_4px_24px_rgba(3,25,38,0.95)] xl:text-4xl">
              Maestro en Bases de Datos e Informática (Honores):{" "}
              <span className="text-[#9DBEBB] underline decoration-[#77ACA2]/70 decoration-2 underline-offset-4">
                bases de datos, automatización con IA y desarrollo web
              </span>{" "}
              con formación en SOC Level 1.
            </p>
            <div className="statement-reveal flex flex-wrap justify-center gap-2.5 font-mono text-xs text-[#9DBEBB]">
              {HERO_KPIS.map((k) => (
                <span
                  key={k.label}
                  className="rounded-full border border-[#77ACA2]/35 bg-[#031926]/75 px-3 py-1 backdrop-blur-sm"
                >
                  <strong className="text-[#F4E9CD]">{k.value}</strong> ·{" "}
                  {k.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom hero lead + CTAs + exposure bar */}
        <div className="hero-lead relative z-30 mx-auto mt-[28svh] w-full max-w-7xl px-4 pb-8 sm:mt-[34svh] sm:px-8 sm:pb-10 lg:mt-0 lg:px-10 lg:pb-12">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end lg:gap-6">
            <div className="hero-fade w-full max-w-2xl space-y-2.5 rounded-2xl border border-[#77ACA2]/25 bg-[#031926]/85 p-4 shadow-xl backdrop-blur-md lg:max-w-[33rem] lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none xl:max-w-[39rem]">
              <p className="text-sm font-semibold text-[#F4E9CD] sm:text-base">
                {PROFILE.title} ·{" "}
                <span className="text-[#77ACA2]">{PROFILE.location}</span>
              </p>

              <p className="text-left text-sm leading-relaxed text-[#9DBEBB] sm:text-justify">
                {PROFILE.summary}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1.5 sm:gap-3">
                <a
                  href="#proyectos"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F4E9CD] px-4 py-2 text-xs font-semibold text-[#031926] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:bg-white sm:px-5 sm:py-2.5 sm:text-sm"
                >
                  <span>Ver proyectos</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.cvUrl}
                  download="CV_Carlos_David_Morales_Bautista.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#77ACA2]/45 bg-[#031926]/85 px-4 py-2 text-xs font-semibold text-[#F4E9CD] backdrop-blur-sm transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[#F4E9CD] hover:text-[#77ACA2] sm:px-5 sm:py-2.5 sm:text-sm"
                >
                  <span>Currículum</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#proyecto-laboratorios-soc"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#468189]/70 bg-[#062436]/95 px-3.5 py-2 font-mono text-xs font-semibold text-[#9DBEBB] backdrop-blur-sm transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:bg-[#468189]/40 hover:text-[#F4E9CD] lg:bg-[#468189]/25 lg:px-4 lg:py-2.5"
                >
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>SOC Level 1 (En curso)</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hero-social="linkedin"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-[#77ACA2]/35 bg-[#031926]/70 px-3.5 py-1.5 text-xs font-medium text-[#F4E9CD] backdrop-blur-sm transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#38bdf8]/10 hover:text-[#7dd3fc] hover:shadow-[0_0_20px_rgba(56,189,248,0.45),inset_0_0_10px_rgba(56,189,248,0.16)]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 text-[#9DBEBB] transition-colors duration-300 group-hover:text-[#38bdf8]" />
                  <span>LinkedIn</span>
                  <ExternalLink
                    className="h-3 w-3 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hero-social="github"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-[#77ACA2]/35 bg-[#031926]/70 px-3.5 py-1.5 text-xs font-medium text-[#F4E9CD] backdrop-blur-sm transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[#f8fafc] hover:bg-[#000000] hover:text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.38),0_0_8px_rgba(255,255,255,0.55),inset_0_0_12px_rgba(0,0,0,0.95)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5 text-[#9DBEBB] transition-colors duration-300 group-hover:text-white" />
                  <span>GitHub</span>
                  <ExternalLink
                    className="h-3 w-3 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SOC_LOGBOOK.tryhackmeProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hero-social="tryhackme"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-[#77ACA2]/35 bg-[#031926]/70 px-3.5 py-1.5 text-xs font-medium text-[#F4E9CD] backdrop-blur-sm transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[#ef4444] hover:bg-[#ef4444]/10 hover:text-[#fca5a5] hover:shadow-[0_0_20px_rgba(239,68,68,0.45),inset_0_0_10px_rgba(239,68,68,0.16)]"
                >
                  <Shield
                    className="h-3.5 w-3.5 text-[#9DBEBB] transition-colors duration-300 group-hover:text-[#ef4444]"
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

            <div className="hero-fade relative z-40 flex w-full flex-col items-center gap-2.5 lg:w-auto lg:items-end">
              {/* Interactive 3D Robo-Dog with crackling brain-dome rays & pop-up dialogue */}
              <RoboDog3D />

              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9DBEBB]">
                <span className="exposure-dot inline-block h-2 w-2 rounded-full bg-[#77ACA2]" />
                <span>SOC-L1 // EN CURSO</span>
              </div>

              <div className="mt-2 grid w-full grid-cols-2 gap-2 lg:hidden">
                {HERO_NOTES.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-xl border border-[#77ACA2]/35 bg-[#031926]/80 p-2.5 backdrop-blur-sm"
                  >
                    <span className="font-hand block text-sm text-[#77ACA2]">
                      {n.part}
                    </span>
                    <span className="font-hand block text-lg font-semibold leading-tight text-[#F4E9CD]">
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
                      <span className="h-2.5 w-2.5 rounded-full bg-[#77ACA2]" />
                      {kpi.value}
                    </span>
                  ) : (
                    <span className="font-mono text-2xl font-bold text-[var(--accent-warm)]">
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
                  className="col-span-2 flex flex-col justify-between rounded-2xl border border-[#77ACA2]/40 bg-[var(--bg-card)] p-4 transition-transform duration-300 ease-expo hover:-translate-y-1 hover:border-[var(--accent-warm)] md:col-span-1"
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
