import { AboutSection } from "@/components/AboutSection";
import { AtmosphericCanvas } from "@/components/AtmosphericCanvas";
import { CertificatesSection } from "@/components/CertificatesSection";
import { ContactSection } from "@/components/ContactSection";
import { EducationSection } from "@/components/EducationSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { SkipLink } from "@/components/SkipLink";
import { TopHeader } from "@/components/TopHeader";

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <AtmosphericCanvas />
      <TopHeader />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificatesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
