import Image from "next/image";

interface InstitutionBadge3DProps {
  id: string;
  organization: string;
}

const INSTITUTION_LOGO_PATHS: Record<string, string> = {
  "iad-2025-2026": "/logos/iad.png",
  "alsol-cafi-2024-2025": "/logos/cafi.png",
  "orged-movil-2022-2023": "/logos/orged.png",
  "maestria-uach-2020-2022": "/logos/uach.png",
  "licenciatura-mesoamericana-2015-2020": "/logos/unimeso.png",
};

export function InstitutionBadge3D({
  id,
  organization,
}: InstitutionBadge3DProps) {
  const logoSrc = INSTITUTION_LOGO_PATHS[id];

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
        <span className="relative z-10 font-mono text-sm font-black text-[#031926]">
          {organization.slice(0, 4).toUpperCase()}
        </span>
      )}
    </div>
  );
}
