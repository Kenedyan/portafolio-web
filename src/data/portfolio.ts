export interface NavLink {
  label: string;
  href: string;
}

export interface KpiMetric {
  value: string;
  label: string;
  href?: string;
  isLiveStatus?: boolean;
}

export type ProjectStatusVariant = "production" | "in-progress" | "prototype";

export interface ProjectItem {
  id: string;
  anchorId?: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  demoUrl?: string;
  codeUrl: string;
  liveBadge?: string;
  statusVariant?: ProjectStatusVariant;
  fullWidth?: boolean;
}

export interface SocLabScenario {
  title: string;
  focus: string;
  tool: string;
}

export interface SocAlertPlatform {
  solution: string;
  examples: string;
  description: string;
}

export interface SocMetricSla {
  metric: string;
  sla: string;
  description: string;
}

export interface SocLogbookData {
  pathLabel: string;
  progressPercent: number;
  tryhackmeUsername: string;
  tryhackmeLevel: string;
  tryhackmeRanking: string;
  tryhackmeLeague: string;
  tryhackmeScore: number;
  tryhackmeStreak: number;
  tryhackmeQuestions: number;
  tryhackmeEvents: number;
  tryhackmeBadgeName: string;
  badges: string[];
  completedRooms: string[];
  tryhackmeProfileUrl: string;
  repoUrl: string;
  scenarios: SocLabScenario[];
  alertPlatforms: SocAlertPlatform[];
  socMetrics: SocMetricSla[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface TimelineItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: "experience" | "education";
  description: string;
  impactBadge?: string;
}

export const PROFILE = {
  name: "Carlos David Morales Bautista",
  shortName: "Carlos Morales",
  initials: "CM",
  degree:
    "Licenciado en Informática Administrativa y Maestro en Bases de Datos (Ambos con Honores)",
  title:
    "Maestro en Bases de Datos (Honores) · Automatización con IA & Desarrollo Web · Estudiante SOC L1",
  summary:
    "Licenciado en Informática Administrativa y Maestro en Bases de Datos, titulado con Honores en ambos grados. Combino administración de bases de datos, automatización con IA generativa y desarrollo web para lograr -40% en tiempos operativos, +30% en agilidad de reportes y 99% de cumplimiento SLA en los sectores financiero, inmobiliario y retail, mientras me formo activamente en ciberseguridad SOC Level 1 en TryHackMe.",
  location: "San Cristóbal de las Casas, Chiapas",
  availability:
    "Disponible para Bases de Datos, Automatización IA, Soporte TI o SOC Jr",
  email: "bau.morales0695@gmail.com",
  phoneDisplay: "(967) 155 6722",
  phoneHref: "tel:+529671556722",
  whatsappHref: "https://wa.me/529671556722",
  githubUrl: "https://github.com/Kenedyan",
  linkedinUrl: "https://www.linkedin.com/in/david-bautista-ti",
  cvUrl: "/cv.pdf",
  avatarUrl: "/perfil.jpg",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Trayectoria", href: "#trayectoria" },
  { label: "Contacto", href: "#contacto" },
];

export const HERO_KPIS: KpiMetric[] = [
  { value: "-40%", label: "Tiempos operativos con IA" },
  { value: "+30%", label: "Agilidad en reportes gerenciales" },
  { value: "-25%", label: "Fallos operativos TI" },
  { value: "99%", label: "Cumplimiento SLA" },
  {
    value: "SOC Level 1",
    label: "Blue Team & Análisis SIEM | TryHackMe",
    href: "#proyecto-laboratorios-soc",
    isLiveStatus: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "taller-lupita-pwa",
    title: "Taller Lupita (PWA de Gestión)",
    category: "SaaS Industrial · PWA",
    liveBadge: "[DEPLOYED · VENDIDO]",
    statusVariant: "production",
    description:
      "Aplicación web progresiva desplegada en producción (Netlify) con sincronización en la nube usando Next.js, TypeScript, Tailwind CSS y Supabase. Incluye autenticación por roles de dueño/encargado y operador, asistente de órdenes en 4 pasos, cronómetro por maquinaria y evidencias fotográficas.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Netlify"],
    demoUrl: "https://thunderous-peony-ad8004.netlify.app/",
    codeUrl: "https://github.com/Kenedyan/taller-lupita-pwa",
  },
  {
    id: "pixel-and-print",
    title: "Pixel & Print (Portal Web, Visor 3D & Servicios)",
    category: "Desarrollo Web · 3D & Full-Stack",
    liveBadge: "[DEPLOYED]",
    statusVariant: "production",
    description:
      "Portal web de desarrollo digital, soporte técnico e impresión/DTF desplegado en Vercel con Next.js, Three.js (React Three Fiber), Framer Motion y Supabase. Integra visor de productos 3D, generador de texto neón, cotizaciones, comentarios en vivo y panel administrativo.",
    stack: ["Next.js", "Three.js / R3F", "Tailwind CSS", "Supabase", "Vercel"],
    demoUrl: "https://pixel-and-print-sigma.vercel.app/",
    codeUrl: "https://github.com/Kenedyan/pixel-and-print",
  },
  {
    id: "plataforma-mls",
    title: "Plataforma Inmobiliaria (Gabriel González)",
    category: "PropTech & APIs",
    liveBadge: "[DEPLOYED]",
    statusVariant: "production",
    description:
      "Sitio web de listado de propiedades integrado con la API REST de EasyBroker, diseño limpio y responsivo en Next.js / Tailwind CSS (+700 inmuebles en cartera). Incluye buscador multicriterio, comparador (hasta 3 propiedades), favoritos, galería modal, agenda por WhatsApp y panel CMS.",
    stack: ["Next.js", "Tailwind CSS", "API EasyBroker", "Proxy PHP"],
    demoUrl: "https://www.gabrielinmobiliaria.com/",
    codeUrl: "https://github.com/Kenedyan/plataforma-inmobiliaria-mls",
  },
  {
    id: "automatizacion-ia-crm",
    title: "Automatización de Flujos y CRM (iad)",
    category: "IA & Automatización",
    liveBadge: "[DEPLOYED · PROD]",
    statusVariant: "production",
    description:
      "Implementación de flujos automatizados con n8n, GoHighLevel e IA generativa (y adopción inicial de Kerys) para gestión de contactos, parametrización de CRM y generación rápida de documentos administrativos y contratos (-40% tiempos operativos y +30% agilidad en reportes).",
    stack: ["n8n", "GoHighLevel", "Kerys", "IA Generativa", "APIs REST"],
    codeUrl: "https://github.com/Kenedyan/automatizacion-crm-ia",
  },
  {
    id: "laboratorios-soc-infra",
    anchorId: "proyecto-laboratorios-soc",
    title: "Laboratorios Prácticos de Ciberseguridad / SOC Level 1",
    category: "TryHackMe · Blue Team",
    liveBadge: "[ACTIVE · EN CURSO]",
    statusVariant: "in-progress",
    description:
      "Bitácora técnica de prácticas en TryHackMe y redes (Cisco CCNA): triaje de alertas SIEM, investigación de tráfico sospechoso y nodos Tor, descarte de falsos positivos, enumeración web con DirBuster y mitigación en firewall.",
    stack: ["TryHackMe", "Cisco CCNA", "Linux", "VPN/AD"],
    codeUrl: "https://github.com/Kenedyan/soc-l1-infra-labs",
  },
  {
    id: "erp-universitario",
    title: "Sistema ERP Universitario",
    category: "Arquitectura de Datos",
    liveBadge: "[EN DESARROLLO / WIP]",
    statusVariant: "prototype",
    description:
      "Arquitectura en desarrollo enfocada en el modelado de base de datos relacional con Prisma y PostgreSQL/Neon para módulos de tesorería, control escolar, estados de cuenta y gestión de usuarios con permisos por rol.",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Neon"],
    codeUrl: "https://github.com/Kenedyan/sistema-erp-universitario",
  },
  {
    id: "catalogo-italika-3d",
    title: "Catálogo 3D de Motocicletas Italika",
    category: "Visualización 3D Web",
    liveBadge: "[PROTOTIPO / WIP]",
    statusVariant: "prototype",
    description:
      "Prototipo de interfaz interactiva en 3D construido con React Three Fiber y Next.js para explorar modelos de motocicletas en el navegador con control orbital e iluminación en tiempo real.",
    stack: ["Next.js", "React Three Fiber", "Tailwind CSS"],
    codeUrl: "https://github.com/Kenedyan/catalogo-3d-italika",
  },
  {
    id: "blockchain-activos",
    title: "Blockchain, Criptomoneda Propia & Documentos Inmutables",
    category: "Blockchain · Proyecto Propio",
    liveBadge: "[EXPERIMENTAL / WIP]",
    statusVariant: "prototype",
    fullWidth: true,
    description:
      "Desarrollo experimental propio de una criptomoneda (token / Smart Contract) junto con un esquema de registro y verificación documental en blockchain orientado a garantizar la integridad e inmutabilidad criptográfica de archivos.",
    stack: ["Blockchain", "Smart Contracts", "Criptomoneda propia", "Integridad Documental"],
    codeUrl: "https://github.com/Kenedyan",
  },
];

export const SOC_LOGBOOK: SocLogbookData = {
  pathLabel: "SOC Level 1 · Salas Blue Team en TryHackMe (En curso)",
  progressPercent: 65,
  tryhackmeUsername: "placefsociety",
  tryhackmeLevel: "0x4 Seeker",
  tryhackmeRanking: "Top 30%",
  tryhackmeLeague: "Silver",
  tryhackmeScore: 34,
  tryhackmeStreak: 7,
  tryhackmeQuestions: 103,
  tryhackmeEvents: 243,
  tryhackmeBadgeName: "Defensive Toolsmith",
  badges: [
    "Defensive Toolsmith",
    "100% true positive rate",
    "First scenario completed",
    "SOC Apprentice",
    "First Step into SOC",
    "First alert closed",
    "7 Day Streak",
    "3 Day Streak",
    "First Four",
  ],
  completedRooms: [
    "Elastic Stack: The Basics",
    "Introduction to SIEM",
    "Introduction to SOAR",
    "Splunk: The Basics",
    "SOC L1 Alert Triage",
    "SOC L1 Alert Reporting",
    "SOC Workbooks and Lookups",
    "SOC Metrics and Objectives",
    "Humans as Attack Vectors",
    "Systems as Attack Vectors",
    "SOC Role in Blue Team",
    "Introduction to EDR",
    "Security Analyst Intro",
  ],
  tryhackmeProfileUrl: "https://tryhackme.com/p/placefsociety",
  repoUrl: "https://github.com/Kenedyan/soc-l1-infra-labs",
  scenarios: [
    {
      title: "Triaje y priorización de alertas SIEM",
      focus: "Correlación de eventos, severidad y escalamiento L1",
      tool: "SIEM / Logs",
    },
    {
      title: "Investigación de tráfico sospechoso y nodos Tor",
      focus: "Inspección de paquetes, IOCs y detección de anonimización",
      tool: "Wireshark / Threat Intel",
    },
    {
      title: "Descarte de falsos positivos en servidores",
      focus: "Validación de procesos, endpoints y comportamiento legítimo",
      tool: "Linux / Windows Logs",
    },
    {
      title: "Enumeración de directorios web (DirBuster)",
      focus: "Identificación de rutas expuestas y superficie de ataque",
      tool: "DirBuster / HTTP",
    },
    {
      title: "Mitigación y reglas de firewall",
      focus: "Contención inicial, bloqueo de IPs maliciosas y hardening",
      tool: "Firewall / Cisco CCNA",
    },
  ],
  alertPlatforms: [
    {
      solution: "Sistema SIEM",
      examples: "Splunk ES, Elastic",
      description:
        "SIEM cuenta con sólidas capacidades de gestión de alertas y es una opción perfecta para la mayoría de los equipos SOC.",
    },
    {
      solution: "EDR o NDR",
      examples: "MS Defender, CrowdStrike",
      description:
        "Aunque EDR y NDR proporcionan sus propios paneles de alerta, se prefiere utilizar SIEM o SOAR.",
    },
    {
      solution: "Sistema SOAR",
      examples: "Splunk SOAR, Cortex SOAR",
      description:
        "Los equipos SOC más grandes pueden utilizar SOAR para agregar y centralizar alertas de múltiples soluciones.",
    },
    {
      solution: "Sistema ITSM",
      examples: "Jira, TheHive",
      description:
        "Algunos equipos configuran una gestión de tickets personalizada (ITSM) usando soluciones dedicadas o herramientas adaptables como Trello.",
    },
  ],
  socMetrics: [
    {
      metric: "Disponibilidad del equipo SOC",
      sla: "24/7",
      description:
        "Horario de trabajo del equipo SOC, a menudo de lunes a viernes (5/8) o 24/7.",
    },
    {
      metric: "Tiempo medio de detección (MTTD)",
      sla: "5 minutos",
      description:
        "Tiempo medio entre el ataque y su detección por las herramientas SOC.",
    },
    {
      metric: "Tiempo medio para confirmar (MTTA)",
      sla: "10 minutos",
      description:
        "Tiempo medio para que los analistas de L1 inicien el triaje de la nueva alerta.",
    },
    {
      metric: "Tiempo medio para responder (MTTR)",
      sla: "60 minutos",
      description:
        "Tiempo medio desde el momento en que el SOC recibe la alerta hasta que se detiene la brecha, por lo que incluye MTTA.",
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai-data-automation",
    title: "Bases de Datos, IA & Automatización",
    subtitle:
      "Modelado y administración relacional, flujos inteligentes con LLMs y orquestación CRM sin fricción.",
    skills: [
      "PostgreSQL",
      "SQL Avanzado",
      "Modelado Relacional",
      "Prisma ORM",
      "Supabase",
      "Neon",
      "n8n",
      "IA Generativa (LLMs)",
      "GoHighLevel (flujos)",
      "Kerys",
      "Power BI",
    ],
  },
  {
    id: "web-dev",
    title: "Desarrollo Web, 3D & Blockchain",
    subtitle:
      "Sistemas web en producción, visores 3D en tiempo real, PWAs vendidas y contratos inteligentes.",
    skills: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Three.js / React Three Fiber",
      "Tailwind CSS",
      "GSAP",
      "Framer Motion",
      "APIs REST (EasyBroker)",
      "PWA",
      "Vercel / Netlify",
      "Blockchain / Smart Contracts",
    ],
  },
  {
    id: "security-management",
    title: "Formación SOC Level 1 & Gestión TI",
    subtitle:
      "Estudio práctico en curso en TryHackMe (SOC L1), operación bajo SLAs y control documental empresarial.",
    skills: [
      "TryHackMe · SOC L1 (En curso · Top 30%)",
      "SIEM (Splunk ES / Elastic)",
      "EDR / NDR (MS Defender / CrowdStrike)",
      "SOAR (Splunk / Cortex)",
      "ITSM (Jira / TheHive)",
      "Métricas SOC (MTTD / MTTA / MTTR)",
      "Cisco CCNA (en curso)",
      "Control documental y SLAs",
    ],
  },
  {
    id: "support-networks",
    title: "Soporte TI, Redes & Continuidad Operativa",
    subtitle:
      "Operación crítica multiusuario en entorno financiero, Active Directory, VPNs y planes DRP.",
    skills: [
      "Active Directory",
      "VPN & Redes Corporativas",
      "Windows / Linux (Kali & Ubuntu)",
      "Respaldos y Planes DRP",
      "Diagnóstico y Soporte TI",
      "Mantenimiento Preventivo/Correctivo",
    ],
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "iad-2025-2026",
    role: "Administrador de Inmobiliaria y Operaciones",
    organization: "Inmobiliaria IAD",
    period: "2025 – 2026",
    type: "experience",
    impactBadge: "-40% tiempos operativos · +30% agilidad en reportes · 99% SLA",
    description:
      "Administración de cartera (+700 inmuebles), desarrollo del portal inmobiliario conectado a EasyBroker (gabrielinmobiliaria.com) y parametrización de CRM corporativo (+30% agilidad en reportes). Implementación de flujos automatizados con n8n, GoHighLevel e IA generativa para contratos (-40% tiempos operativos) y atención con SLA del 99%.",
  },
  {
    id: "alsol-cafi-2024-2025",
    role: "Especialista en Atención Técnica y Soporte TI",
    organization: "Alsol CAFI",
    period: "2024 – 2025",
    type: "experience",
    impactBadge: "+50 usuarios · -25% fallos operativos · 100% protección de datos",
    description:
      "Resolución de incidencias para más de 50 usuarios del sector financiero bajo estrictos SLAs. Mantenimiento preventivo, redes (VPN/Active Directory) y respaldos (DRP), reduciendo fallos operativos en 25% y protegiendo el 100% de la información.",
  },
  {
    id: "orged-movil-2022-2023",
    role: "Atención al Cliente y Mantenimiento Técnico",
    organization: "Orged Móvil",
    period: "2022 – 2023",
    type: "experience",
    impactBadge: "95% satisfacción del cliente",
    description:
      "Recepción, diagnóstico técnico y seguimiento administrativo de equipos de cómputo, alcanzando un 95% de satisfacción del cliente.",
  },
  {
    id: "maestria-uach-2020-2022",
    role: "Maestría en Bases de Datos",
    organization: "Universidad de los Altos de Chiapas",
    period: "2020 – 2022",
    type: "education",
    impactBadge: "Graduado con Honores · Posgrado en Datos",
    description:
      "Graduado con Honores. Especialización en arquitectura, modelado y administración de bases de datos relacionales (SQL, PostgreSQL) e integridad crítica de la información.",
  },
  {
    id: "licenciatura-mesoamericana-2015-2020",
    role: "Licenciatura en Informática Administrativa",
    organization: "Universidad Mesoamericana",
    period: "2015 – 2020",
    type: "education",
    impactBadge: "Graduado con Honores",
    description:
      "Graduado con Honores. Formación integral en gestión administrativa, análisis de sistemas y optimización tecnológica empresarial.",
  },
];
