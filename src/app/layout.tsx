import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
    siteName: "Portafolio | Carlos David Morales Bautista",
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
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0F172A] text-slate-100 selection:bg-[#38BDF8]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
