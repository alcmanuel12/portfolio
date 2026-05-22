import SpotlightWrapper           from "@/components/SpotlightWrapper";
import Navbar                     from "@/components/Navbar";
import HeroSection                from "@/components/sections/HeroSection";
import ParticlesBackground        from "@/components/ParticlesBackground";
import AboutMeSection             from "@/components/sections/AboutMeSection";
import ProjectsSection            from "@/components/sections/ProjectsSection";
import SkillsSection              from "@/components/sections/SkillsSection";
import ExperienceEducationSection from "@/components/sections/ExperienceEducationSection";
import Footer                     from "@/components/sections/Footer";

export default function Home() {
  return (
    <SpotlightWrapper>
      <Navbar />
      <HeroSection />

      {/* Sections with particle background */}
      <div className="relative">
        <ParticlesBackground />
        <AboutMeSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceEducationSection />
        <Footer />
      </div>
    </SpotlightWrapper>
  );
}
