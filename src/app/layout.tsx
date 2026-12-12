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
  "Carlos David Morales Bautista | Desarrollador Web, IA & Ciberseguridad SOC L1";
const siteDescription =
  "Portafolio profesional de Carlos David Morales Bautista, Licenciado en Informática Administrativa con Maestría en Bases de Datos. Desarrollo web, automatización con IA generativa, soporte TI y ciberseguridad SOC L1 en San Cristóbal de las Casas, Chiapas.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Carlos David Morales Bautista",
    "Desarrollador Web",
    "Automatización con IA",
    "Soporte TI",
    "Ciberseguridad SOC L1",
    "Bases de Datos",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "n8n",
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
