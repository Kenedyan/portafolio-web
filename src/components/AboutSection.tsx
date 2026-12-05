import { Bot, Database, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const PILLARS = [
  {
    icon: Bot,
    title: "Desarrollo Web & IA",
    description:
      "Aplicaciones web con Next.js y TypeScript integradas con flujos en n8n e IA generativa para eliminar tareas repetitivas y acelerar reportes.",
  },
  {
    icon: Database,
    title: "Datos, Infraestructura & SLAs",
    description:
      "Maestría en Bases de Datos enfocada en integridad relacional, administración de redes (VPN, Active Directory) y planes de respaldo (DRP).",
  },
  {
    icon: ShieldCheck,
    title: "Ciberseguridad SOC Level 1",
    description:
      "Preparación continua en monitoreo de alertas SIEM, análisis de tráfico, enumeración y buenas prácticas de defensa con Cisco CCNA y TryHackMe.",
  },
];

export function AboutSection() {
  return (
    <section
      id="sobre-mi"
      className="border-b border-slate-800/70 bg-slate-950/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                Perfil Profesional
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Sobre mí
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Soy{" "}
                <span className="font-semibold text-white">
                  Licenciado en Informática Administrativa
                </span>{" "}
                (graduado con Honores) con{" "}
                <span className="font-semibold text-white">
                  Maestría en Bases de Datos
                </span>
                . A lo largo de mi trayectoria en los sectores{" "}
                <span className="text-[#38BDF8]">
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
                    <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-[#1E293B]/80 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#38BDF8]/50">
                      <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {pillar.description}
                      </p>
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
