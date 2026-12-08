import { Bot, Database, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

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
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-card-muted)]/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-sky)]">
                01 // Mi Enfoque
              </span>
              <h2 className="text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Sobre mí
              </h2>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                Soy{" "}
                <span className="font-semibold text-[var(--text-primary)]">
                  Licenciado en Informática Administrativa
                </span>{" "}
                (graduado con Honores) con{" "}
                <span className="font-semibold text-[var(--text-primary)]">
                  Maestría en Bases de Datos
                </span>
                . A lo largo de mi trayectoria en los sectores{" "}
                <span className="font-medium text-[var(--accent-sky)]">
                  inmobiliario, financiero y retail
                </span>
                , he unido la ingeniería de datos, la automatización con IA y el
                soporte TI crítico para generar resultados medibles.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <ScrollReveal key={pillar.title} delayMs={idx * 80}>
                    <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent-sky)]/60">
                      <div>
                        <div className="mb-4 flex items-center justify-between">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-sky)]/30 bg-[var(--accent-sky)]/10 text-[var(--accent-sky)]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs font-bold text-[var(--text-muted)]">
                            /{pillar.index}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-[var(--text-primary)]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
