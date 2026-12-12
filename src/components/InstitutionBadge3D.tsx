import { useId } from "react";

interface InstitutionBadge3DProps {
  id: string;
  organization: string;
}

interface BadgeTheme {
  accentHex: string;
  rimHex: string;
  surfaceGradient: string;
  edgeColor: string;
  monogram: string;
  subLabel: string;
  variant: "chrome-teal" | "gold-house" | "titanium-tech" | "gold-crest" | "platinum-crest";
}

const INSTITUTION_THEMES: Record<string, BadgeTheme> = {
  "iad-2025-2026": {
    accentHex: "#77ACA2",
    rimHex: "#9DBEBB",
    surfaceGradient:
      "linear-gradient(145deg, #1b4e5a 0%, #092938 48%, #041722 100%)",
    edgeColor: "#021018",
    monogram: "iad",
    subLabel: "REAL ESTATE",
    variant: "chrome-teal",
  },
  "alsol-cafi-2024-2025": {
    accentHex: "#F4E9CD",
    rimHex: "#D4AF5A",
    surfaceGradient:
      "linear-gradient(145deg, #27444b 0%, #0c242e 52%, #05131a 100%)",
    edgeColor: "#020b10",
    monogram: "CAFI",
    subLabel: "ALSOL SOFOM",
    variant: "gold-house",
  },
  "orged-movil-2022-2023": {
    accentHex: "#9DBEBB",
    rimHex: "#77ACA2",
    surfaceGradient:
      "linear-gradient(145deg, #2b3f49 0%, #10242f 52%, #05131c 100%)",
    edgeColor: "#020b12",
    monogram: "OM",
    subLabel: "ORGED MÓVIL",
    variant: "titanium-tech",
  },
  "maestria-uach-2020-2022": {
    accentHex: "#F4E9CD",
    rimHex: "#E0BC6C",
    surfaceGradient:
      "linear-gradient(145deg, #1d3c47 0%, #08202c 50%, #031119 100%)",
    edgeColor: "#020a10",
    monogram: "UACH",
    subLabel: "ALTOS CHIAPAS",
    variant: "gold-crest",
  },
  "licenciatura-mesoamericana-2015-2020": {
    accentHex: "#F4E9CD",
    rimHex: "#9DBEBB",
    surfaceGradient:
      "linear-gradient(145deg, #1c444d 0%, #08232d 50%, #04131a 100%)",
    edgeColor: "#020a10",
    monogram: "UNIMESO",
    subLabel: "MESOAMERICANA",
    variant: "platinum-crest",
  },
};

export function InstitutionBadge3D({
  id,
  organization,
}: InstitutionBadge3DProps) {
  const uid = useId().replace(/:/g, "");
  const theme = INSTITUTION_THEMES[id] ?? {
    accentHex: "#F4E9CD",
    rimHex: "#77ACA2",
    surfaceGradient:
      "linear-gradient(145deg, #1b424d 0%, #08202c 50%, #03121a 100%)",
    edgeColor: "#020b10",
    monogram: organization.slice(0, 4).toUpperCase(),
    subLabel: "INSTITUCIÓN",
    variant: "chrome-teal" as const,
  };

  const chromeId = `metal-grad-${uid}`;
  const bevelId = `metal-bevel-${uid}`;
  const shadowId = `metal-3d-${uid}`;

  return (
    <div
      aria-label={`Logotipo metálico 3D de ${organization}`}
      style={{
        background: theme.surfaceGradient,
        boxShadow: `0 6px 0 ${theme.edgeColor}, 0 12px 24px -4px rgba(1, 10, 16, 0.75), inset 0 1.5px 0 rgba(255, 255, 255, 0.34), inset 0 -2px 5px rgba(0, 0, 0, 0.65)`,
      }}
      className="metal-badge-3d relative flex h-[4.5rem] w-[4.5rem] shrink-0 select-none items-center justify-center overflow-hidden rounded-2xl border border-white/25 transition-all duration-500 ease-expo group-hover/row:border-white/60 sm:h-[4.75rem] sm:w-[4.75rem]"
    >
      {/* Brushed inner rim bevel */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[3px] rounded-[13px] border border-white/15"
      />

      {/* Specular diagonal flash sweep on hover ("efecto destello") */}
      <span
        aria-hidden="true"
        className="metal-shimmer pointer-events-none absolute inset-0 z-20"
      />

      {/* Corner star flare on hover */}
      <span
        aria-hidden="true"
        className="metal-glint pointer-events-none absolute right-2 top-2 z-20 h-2.5 w-2.5"
      />

      {/* 3D Extruded Chrome / Gold SVG Typologo */}
      <svg
        viewBox="0 0 80 80"
        className="relative z-10 h-full w-full p-1"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={chromeId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="28%" stopColor={theme.accentHex} />
            <stop offset="52%" stopColor="#7b8f98" />
            <stop offset="76%" stopColor={theme.rimHex} />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          <linearGradient id={bevelId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.65)" />
            <stop offset="100%" stopColor="rgba(3,25,38,0.85)" />
          </linearGradient>

          <filter id={shadowId} x="-15%" y="-15%" width="135%" height="145%">
            <feDropShadow
              dx="0"
              dy="2.2"
              stdDeviation="0.9"
              floodColor="#01090f"
              floodOpacity="0.92"
            />
          </filter>
        </defs>

        {/* Institution-specific architectural framing motif */}
        {theme.variant === "chrome-teal" && (
          <g filter={`url(#${shadowId})`}>
            {/* Modern house-roof geometric accent over lowercase iad */}
            <path
              d="M21 25 L40 13 L59 25"
              fill="none"
              stroke={`url(#${chromeId})`}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="59" cy="25" r="2.2" fill={`url(#${chromeId})`} />
            {/* 3D extruded shadow duplicate */}
            <text
              x="40"
              y="49"
              textAnchor="middle"
              fontFamily="var(--font-geist-sans), system-ui, sans-serif"
              fontWeight="900"
              fontSize="24"
              letterSpacing="-1.2"
              fill="#03121b"
              transform="translate(0, 1.8)"
            >
              {theme.monogram}
            </text>
            <text
              x="40"
              y="49"
              textAnchor="middle"
              fontFamily="var(--font-geist-sans), system-ui, sans-serif"
              fontWeight="900"
              fontSize="24"
              letterSpacing="-1.2"
              fill={`url(#${chromeId})`}
              stroke={`url(#${bevelId})`}
              strokeWidth="0.45"
            >
              {theme.monogram}
            </text>
          </g>
        )}

        {theme.variant === "gold-house" && (
          <g filter={`url(#${shadowId})`}>
            {/* Financial shield/roof chevron */}
            <path
              d="M17 26 L40 14 L63 26"
              fill="none"
              stroke={`url(#${chromeId})`}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="22"
              y1="54"
              x2="58"
              y2="54"
              stroke={`url(#${chromeId})`}
              strokeWidth="1.4"
              opacity="0.8"
            />
            <text
              x="40"
              y="47"
              textAnchor="middle"
              fontFamily="var(--font-geist-sans), system-ui, sans-serif"
              fontWeight="900"
              fontSize="19"
              letterSpacing="0.8"
              fill="#03121b"
              transform="translate(0, 1.8)"
            >
              {theme.monogram}
            </text>
            <text
              x="40"
              y="47"
              textAnchor="middle"
              fontFamily="var(--font-geist-sans), system-ui, sans-serif"
              fontWeight="900"
              fontSize="19"
              letterSpacing="0.8"
              fill={`url(#${chromeId})`}
              stroke={`url(#${bevelId})`}
              strokeWidth="0.4"
            >
              {theme.monogram}
            </text>
          </g>
        )}

        {theme.variant === "titanium-tech" && (
          <g filter={`url(#${shadowId})`}>
            {/* Tech signal arcs & bold metallic monogram OM */}
            <path
              d="M27 19 A18 18 0 0 1 53 19"
              fill="none"
              stroke={`url(#${chromeId})`}
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M32 24 A11 11 0 0 1 48 24"
              fill="none"
              stroke={`url(#${chromeId})`}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <text
              x="40"
              y="50"
              textAnchor="middle"
              fontFamily="var(--font-geist-sans), system-ui, sans-serif"
              fontWeight="900"
              fontSize="22"
              letterSpacing="-0.5"
              fill="#03121b"
              transform="translate(0, 1.8)"
            >
              {theme.monogram}
            </text>
            <text
              x="40"
              y="50"
              textAnchor="middle"
              fontFamily="var(--font-geist-sans), system-ui, sans-serif"
              fontWeight="900"
              fontSize="22"
              letterSpacing="-0.5"
              fill={`url(#${chromeId})`}
              stroke={`url(#${bevelId})`}
              strokeWidth="0.45"
            >
              {theme.monogram}
            </text>
          </g>
        )}

        {theme.variant === "gold-crest" && (
          <g filter={`url(#${shadowId})`}>
            {/* Academic shield outline for UACH (Maestría en BD) */}
            <path
              d="M16 15 H64 V39 C64 52 40 61 40 61 C40 61 16 52 16 39 Z"
              fill="rgba(3, 25, 38, 0.45)"
              stroke={`url(#${chromeId})`}
              strokeWidth="2.1"
            />
            <text
              x="40"
              y="42"
              textAnchor="middle"
              fontFamily="var(--font-geist-sans), system-ui, sans-serif"
              fontWeight="900"
              fontSize="16"
              letterSpacing="0.5"
              fill="#03121b"
              transform="translate(0, 1.6)"
            >
              {theme.monogram}
            </text>
            <text
              x="40"
              y="42"
              textAnchor="middle"
              fontFamily="var(--font-geist-sans), system-ui, sans-serif"
              fontWeight="900"
              fontSize="16"
              letterSpacing="0.5"
              fill={`url(#${chromeId})`}
              stroke={`url(#${bevelId})`}
              strokeWidth="0.35"
            >
              {theme.monogram}
            </text>
          </g>
        )}

        {theme.variant === "platinum-crest" && (
          <g filter={`url(#${shadowId})`}>
            {/* Academic crest / circular seal for UNIMESO */}
            <circle
              cx="40"
              cy="37"
              r="24"
              fill="rgba(3, 25, 38, 0.45)"
              stroke={`url(#${chromeId})`}
              strokeWidth="2"
            />
            <text
              x="40"
              y="34"
              textAnchor="middle"
              fontFamily="var(--font-geist-sans), system-ui, sans-serif"
              fontWeight="900"
              fontSize="15"
              letterSpacing="0.4"
              fill="#03121b"
              transform="translate(0, 1.5)"
            >
              UM
            </text>
            <text
              x="40"
              y="34"
              textAnchor="middle"
              fontFamily="var(--font-geist-sans), system-ui, sans-serif"
              fontWeight="900"
              fontSize="15"
              letterSpacing="0.4"
              fill={`url(#${chromeId})`}
              stroke={`url(#${bevelId})`}
              strokeWidth="0.35"
            >
              UM
            </text>
            <text
              x="40"
              y="46.5"
              textAnchor="middle"
              fontFamily="var(--font-mono), monospace"
              fontWeight="800"
              fontSize="7.4"
              letterSpacing="0.8"
              fill={`url(#${chromeId})`}
            >
              {theme.monogram}
            </text>
          </g>
        )}

        {/* Micro metallic nameplate caption */}
        <text
          x="40"
          y="71"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontWeight="700"
          fontSize="6.4"
          letterSpacing="0.9"
          fill={theme.accentHex}
          opacity="0.88"
        >
          {theme.subLabel}
        </text>
      </svg>
    </div>
  );
}
