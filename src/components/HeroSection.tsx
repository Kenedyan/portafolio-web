import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";
import { HeroCinematic } from "./HeroCinematic";

export function HeroSection() {
  const hasProfilePhoto = fs.existsSync(
    path.join(process.cwd(), "public", "perfil.jpg")
  );
  const hasCompanion = fs.existsSync(
    path.join(process.cwd(), "public", "companion-3d.png")
  );

  return (
    <section id="inicio">
      <HeroCinematic
        portrait={
          hasProfilePhoto ? (
            <Image
              src={PROFILE.avatarUrl}
              alt={`Fotografía de perfil de ${PROFILE.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#031926]">
              <span className="font-mono text-6xl font-bold text-[#F4E9CD]">
                {PROFILE.initials}
              </span>
            </div>
          )
        }
        companion={
          hasCompanion ? (
            <Image
              src="/companion-3d.png"
              alt="Personaje 3D de IA y ciberseguridad indicando deslizar hacia abajo"
              width={320}
              height={320}
              priority
              className="h-full w-full object-contain drop-shadow-[0_12px_28px_rgba(119,172,162,0.3)]"
            />
          ) : null
        }
      />
    </section>
  );
}
