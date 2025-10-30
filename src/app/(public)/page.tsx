import AnimatedBgGradient from "@/components/modules/home/AnimatedBgGradient";
import ContactSection from "@/components/modules/home/contactSection/ContactSection";
import HeroSection from "@/components/modules/home/HeroSection";
import ProjectSection from "@/components/modules/home/ProjectSection";
import SkillSection from "@/components/modules/home/SkillSection";

export default function Portfolio() {
  return (
    <div className='min-h-dvh overflow-hidden'>
      {/* Animated background gradient */}
      <AnimatedBgGradient />

      {/* Hero Section */}
      <HeroSection />

      {/* Projects Section */}
      <ProjectSection />

      {/* skill section */}
      <SkillSection />

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}
