import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";
import { HeroCinematic } from "./HeroCinematic";

export function HeroSection() {
  const hasProfilePhoto = fs.existsSync(
    path.join(process.cwd(), "public", "perfil.jpg")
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
            <div className="flex h-full w-full items-center justify-center bg-[#0b110d]">
              <span className="font-mono text-6xl font-bold text-[#f4f4f1]">
                {PROFILE.initials}
              </span>
            </div>
          )
        }
      />
    </section>
  );
}
