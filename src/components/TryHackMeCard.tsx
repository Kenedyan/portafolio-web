import { Award, ExternalLink, Flame, ShieldCheck, Trophy } from "lucide-react";

const TRYHACKME_PROFILE_URL = "https://tryhackme.com/p/placefsociety";

interface TryHackMeCardProps {
  compact?: boolean;
}

export function TryHackMeCard({ compact = false }: TryHackMeCardProps) {
  return (
    <a
      href={TRYHACKME_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir perfil público de placefsociety en TryHackMe en una pestaña nueva"
      className={`group/thm relative block overflow-hidden rounded-2xl border border-[#10b981]/35 bg-[#031926]/75 text-left shadow-[0_8px_32px_rgba(16,185,129,0.12)] backdrop-blur-md transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-[#10b981]/80 hover:shadow-[0_12px_36px_rgba(16,185,129,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] ${
        compact ? "p-4 sm:p-5" : "p-5 sm:p-6"
      }`}
    >
      {/* Subtle ambient neon-emerald corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#10b981]/15 blur-2xl transition-opacity duration-300 group-hover/thm:bg-[#10b981]/25"
      />

      <div className="relative z-10 space-y-3.5">
        {/* Header: Platform + Live pulse + External link */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#10b981]/40 bg-[#10b981]/15 text-[#10b981]">
              <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#10b981]">
                  Plataforma: TryHackMe
                </span>
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10b981] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10b981]" />
                </span>
              </div>
              <p className="font-mono text-sm font-semibold text-[#F4E9CD]">
                Usuario: placefsociety
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full border border-[#10b981]/35 bg-[#10b981]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#10b981] transition-colors group-hover/thm:border-[#10b981] group-hover/thm:bg-[#10b981]/20">
            <span>Ver perfil</span>
            <ExternalLink
              className="h-3 w-3 transition-transform duration-300 group-hover/thm:translate-x-0.5 group-hover/thm:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>

        {/* Active Learning Path */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#10b981]/25 bg-black/30 px-3.5 py-2">
          <span className="font-mono text-xs text-[#9DBEBB]">
            Ruta activa:{" "}
            <strong className="font-semibold text-[#F4E9CD]">
              SOC Level 1 (Blue Team)
            </strong>
          </span>
        </div>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-2 gap-2 font-mono text-xs sm:grid-cols-4">
          <div className="rounded-xl border border-[#10b981]/20 bg-[#041d2c]/80 px-3 py-2">
            <span className="block text-[10px] uppercase tracking-wider text-[#9DBEBB]">
              Ranking
            </span>
            <span className="mt-0.5 flex items-center gap-1 font-bold text-[#10b981]">
              <Trophy className="h-3 w-3 shrink-0" aria-hidden="true" />
              Top 30%
            </span>
          </div>

          <div className="rounded-xl border border-[#10b981]/20 bg-[#041d2c]/80 px-3 py-2">
            <span className="block text-[10px] uppercase tracking-wider text-[#9DBEBB]">
              Liga
            </span>
            <span className="mt-0.5 flex items-center gap-1 font-bold text-[#F4E9CD]">
              <Award
                className="h-3 w-3 shrink-0 text-[#9DBEBB]"
                aria-hidden="true"
              />
              Silver
            </span>
          </div>

          <div className="rounded-xl border border-[#10b981]/20 bg-[#041d2c]/80 px-3 py-2">
            <span className="block text-[10px] uppercase tracking-wider text-[#9DBEBB]">
              Score
            </span>
            <span className="mt-0.5 block font-bold text-[#F4E9CD]">34</span>
          </div>

          <div className="rounded-xl border border-[#10b981]/20 bg-[#041d2c]/80 px-3 py-2">
            <span className="block text-[10px] uppercase tracking-wider text-[#9DBEBB]">
              Racha máxima
            </span>
            <span className="mt-0.5 flex items-center gap-1 font-bold text-[#10b981]">
              <Flame className="h-3 w-3 shrink-0" aria-hidden="true" />
              7 días
            </span>
          </div>
        </div>

        {/* Focus Statement */}
        <p className="border-t border-[#10b981]/20 pt-2.5 text-xs leading-relaxed text-[#9DBEBB]">
          <span className="font-mono font-semibold text-[#10b981]">
            Enfoque:{" "}
          </span>
          Análisis SIEM, triaje de alertas e investigación de incidentes.
        </p>
      </div>
    </a>
  );
}
