import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import EducationSection from './components/EducationSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import ScrollToTop from './components/ui/ScrollToTop';

export default function App() {
  return (
    <main className="bg-[#0C0C0C] font-sans w-full overflow-x-clip text-[#D7E2EA]">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <EducationSection />
      <ServicesSection />
      <ProjectsSection />
      <ContactSection />
      <ScrollToTop />
    </main>
  );
}
