import { useState } from 'react';
import HeroSection from './components/sections/HeroSection';
import MarqueeSection from './components/sections/MarqueeSection';
import AboutSection from './components/sections/AboutSection';
import EducationSection from './components/sections/EducationSection';
import ServicesSection from './components/sections/ServicesSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ContactSection from './components/sections/ContactSection';
import ScrollToTop from './components/ui/ScrollToTop';
import Preloader from './components/ui/Preloader';

export default function App() {
  // The sections mount as the preloader starts fading, so the hero's own
  // entrance animation plays through the tail of the fade instead of being
  // spent behind an opaque overlay.
  const [entered, setEntered] = useState(false);

  return (
    <>
      <Preloader onReveal={() => setEntered(true)} />
      <main className="bg-[#0C0C0C] font-sans w-full overflow-x-clip text-[#D7E2EA]">
        {entered && (
          <>
            <HeroSection />
            <MarqueeSection />
            <AboutSection />
            <EducationSection />
            <ServicesSection />
            <ProjectsSection />
            <ContactSection />
            <ScrollToTop />
          </>
        )}
      </main>
    </>
  );
}
