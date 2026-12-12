import { useId } from "react";
import Image from "next/image";

interface InstitutionBadge3DProps {
  id: string;
  organization: string;
}

const INSTITUTION_LOGO_PATHS: Record<string, string> = {
  "iad-2025-2026": "/logos/iad.png",
  "alsol-cafi-2024-2025": "/logos/cafi.png",
  "maestria-uach-2020-2022": "/logos/uach.png",
  "licenciatura-mesoamericana-2015-2020": "/logos/unimeso.png",
};

export function InstitutionBadge3D({
  id,
  organization,
}: InstitutionBadge3DProps) {
  const uid = useId().replace(/:/g, "");
  const logoSrc = INSTITUTION_LOGO_PATHS[id];

  const chromeGradId = `orged-chrome-${uid}`;
  const bevelGradId = `orged-bevel-${uid}`;
  const shadowId = `orged-3d-${uid}`;

  return (
    <div
      aria-label={`Logotipo 3D metálico de ${organization}`}
      style={{
        background:
          "linear-gradient(145deg, #f5f7f8 0%, #dce6e8 36%, #9cb3b9 72%, #e9f0f2 100%)",
        boxShadow:
          "0 6px 0 #3f5860, 0 13px 26px -5px rgba(1, 10, 16, 0.72), inset 0 2px 0 rgba(255, 255, 255, 0.9), inset 0 -2.5px 5px rgba(3, 25, 38, 0.45)",
      }}
      className="metal-badge-3d relative flex h-[4.5rem] w-[4.5rem] shrink-0 select-none items-center justify-center overflow-hidden rounded-2xl border border-white/75 p-1.5 transition-all duration-500 ease-expo group-hover/row:border-[#F4E9CD] sm:h-[5rem] sm:w-[5rem]"
    >
      {/* Brushed horizontal metallic micro-grain */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.45) 0px, rgba(255,255,255,0.45) 1px, transparent 1px, transparent 3px)",
        }}
      />

      {/* Recessed metallic bevel rim */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[3px] rounded-[13px] border border-[#031926]/20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.7)]"
      />

      {/* Specular diagonal flash sweep on hover ("efecto destello") */}
      <span
        aria-hidden="true"
        className="metal-shimmer pointer-events-none absolute inset-0 z-20"
      />

      {/* Corner star flare on hover */}
      <span
        aria-hidden="true"
        className="metal-glint pointer-events-none absolute right-2 top-2 z-20 h-3 w-3"
      />

      {logoSrc ? (
        <div className="relative z-10 h-full w-full">
          <Image
            src={logoSrc}
            alt={`Logotipo oficial de ${organization}`}
            width={160}
            height={160}
            className="h-full w-full object-contain"
          />
        </div>
      ) : (
        /* Orged Móvil custom 3D metallic monogram badge (no public image available online) */
        <svg
          viewBox="0 0 80 80"
          className="relative z-10 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={chromeGradId}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#031926" />
              <stop offset="45%" stopColor="#2c5963" />
              <stop offset="100%" stopColor="#031926" />
            </linearGradient>
            <linearGradient id={bevelGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
              <stop offset="100%" stopColor="rgba(3,25,38,0.45)" />
            </linearGradient>
            <filter id={shadowId} x="-15%" y="-15%" width="135%" height="145%">
              <feDropShadow
                dx="0"
                dy="1.8"
                stdDeviation="0.8"
                floodColor="#01090f"
                floodOpacity="0.45"
              />
            </filter>
          </defs>

          <g filter={`url(#${shadowId})`}>
            <rect
              x="26"
              y="10"
              width="28"
              height="44"
              rx="6"
              fill={`url(#${chromeGradId})`}
              stroke={`url(#${bevelGradId})`}
              strokeWidth="1.2"
            />
            <rect
              x="29.5"
              y="14.5"
              width="21"
              height="32"
              rx="3"
              fill="#0b2c39"
            />
            <text
              x="40"
              y="34.5"
              textAnchor="middle"
              fontFamily="var(--font-geist-sans), system-ui, sans-serif"
              fontWeight="900"
              fontSize="11.5"
              letterSpacing="-0.4"
              fill="#F4E9CD"
            >
              OM
            </text>
            <circle cx="40" cy="49.5" r="1.5" fill="#77ACA2" />
          </g>
          <text
            x="40"
            y="68"
            textAnchor="middle"
            fontFamily="var(--font-mono), monospace"
            fontWeight="800"
            fontSize="7.4"
            letterSpacing="0.8"
            fill="#031926"
          >
            ORGED MÓVIL
          </text>
        </svg>
      )}
    </div>
  );
}
