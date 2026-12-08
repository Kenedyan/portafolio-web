import { AboutSection } from "@/components/AboutSection";
import { ContactFooter } from "@/components/ContactFooter";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Global subtle dot grid with radial edge fade mask */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none fixed inset-0 z-0"
      />

      <Navbar />
      <main className="relative z-10 flex-1">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
      </main>
      <div className="relative z-10">
        <ContactFooter />
      </div>
    </div>
  );
}
