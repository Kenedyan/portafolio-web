import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const siteTitle =
  "Carlos David Morales Bautista | Maestro en Bases de Datos, IA & Desarrollo Web";
const siteDescription =
  "Portafolio profesional de Carlos David Morales Bautista, Licenciado en Informática Administrativa y Maestro en Bases de Datos (ambos con Honores). Administración de bases de datos, automatización con IA, desarrollo web Next.js/3D, soporte TI y estudiante de SOC Level 1 en TryHackMe.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Carlos David Morales Bautista",
    "Maestro en Bases de Datos",
    "Ciberseguridad SOC L1",
    "Automatización con IA",
    "PostgreSQL",
    "n8n",
    "Next.js",
    "TypeScript",
    "Three.js",
    "Soporte TI",
    "San Cristóbal de las Casas",
    "Chiapas",
  ],
  authors: [{ name: "Carlos David Morales Bautista" }],
  openGraph: {
    type: "website",
    locale: "es_MX",
    title: siteTitle,
    description: siteDescription,
    siteName: "Carlos Morales | Portafolio",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)] selection:bg-[#77ACA2]/30 selection:text-[#F4E9CD]">
        {children}
      </body>
    </html>
  );
}
