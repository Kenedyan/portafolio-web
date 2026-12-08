import { Bot, Database, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { SpotlightGrid } from "./SpotlightGrid";

const PILLARS = [
  {
    icon: Bot,
    index: "01",
    title: "Desarrollo Web & IA",
    description:
      "Aplicaciones web con Next.js y TypeScript integradas con flujos en n8n, GoHighLevel e IA generativa para eliminar tareas repetitivas y acelerar reportes.",
  },
  {
    icon: Database,
    index: "02",
    title: "Datos, Infraestructura & SLAs",
    description:
      "Maestría en Bases de Datos enfocada en integridad relacional, administración de redes (VPN, Active Directory) y planes de respaldo (DRP).",
  },
  {
    icon: ShieldCheck,
    index: "03",
    title: "Ciberseguridad SOC Level 1",
    description:
      "Preparación continua en monitoreo de alertas SIEM, análisis de tráfico, enumeración y buenas prácticas de defensa con Cisco CCNA y TryHackMe.",
  },
];

export function AboutSection() {
  return (
    <section
      id="sobre-mi"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-4xl space-y-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-sky)]">
              01 // Mi Enfoque &amp; Perfil
            </span>
            <h2 className="text-2xl font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-4xl sm:leading-snug">
              Soy Licenciado en Informática Administrativa con Honores y Maestro
              en Bases de Datos. Uno ingeniería de datos, automatización con IA
              y ciberseguridad defensiva para generar resultados medibles.
            </h2>
          </div>
        </ScrollReveal>

        <SpotlightGrid className="mt-10 grid gap-5 sm:grid-cols-3">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal key={pillar.title} delayMs={idx * 70}>
                <div className="spotlight-card flex h-full flex-col justify-between rounded-2xl p-6 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative z-10">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-sky)]/30 bg-[var(--accent-sky)]/10 text-[var(--accent-sky)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-bold text-[var(--text-muted)]">
                        /{pillar.index}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </SpotlightGrid>
      </div>
    </section>
  );
}
