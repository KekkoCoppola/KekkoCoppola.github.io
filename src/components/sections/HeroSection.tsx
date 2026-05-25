import React from 'react';
import FadeIn from '../animations/FadeIn';
import Magnet from '../animations/Magnet';
import ContactButton from '../ui/ContactButton';

export default function HeroSection() {
  return (
    <section className="h-screen flex flex-col overflow-x-clip relative">
      <FadeIn delay={0} y={-20} as="nav" className="flex justify-center items-center gap-4 sm:gap-6 md:gap-10 lg:gap-14 px-6 pt-6 md:pt-8 w-full z-20 relative">
        {[
          { name: "Chi Sono", id: "about" },
          { name: "Studi", id: "studi" },
          { name: "Servizi", id: "services" },
          { name: "Progetti", id: "projects" },
          { name: "Contatti", id: "contact" }
        ].map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className="text-[#D7E2EA] font-semibold uppercase tracking-[0.16em] text-xs sm:text-sm md:text-[15px] lg:text-[1.1rem] hover:text-white transition-colors duration-300 relative group py-2 cursor-pointer"
          >
            {link.name}
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-[#B600A8] to-[#7621B0] transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
      </FadeIn>

      <div className="flex-1 flex flex-col justify-start pt-4 sm:pt-8 relative z-20">
        <div className="overflow-hidden w-full px-4">
          <FadeIn delay={0.15} y={40} className="w-full text-center">
            <h1 className="hero-heading font-black uppercase tracking-tight leading-[0.85] text-[clamp(3.3rem,9vw,160px)]">
              Ciao, Sono
              <br />
              Francesco Coppola
            </h1>
          </FadeIn>
        </div>
      </div>

      <div className="flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 w-full z-20 relative">
        <FadeIn delay={0.35} y={20}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-[clamp(0.75rem,1.4vw,1.5rem)] max-w-[160px] sm:max-w-[220px] md:max-w-[260px]">
            Software Engineer | Full Stack & ML Developer
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 z-30 top-1/2 -translate-y-[40%] sm:top-auto sm:translate-y-0 sm:bottom-0">
        <FadeIn delay={0.6} y={30}>
          <Magnet padding={150} strength={3}>
            <img
              src="/avatar.png"
              alt="Francesco Coppola"
              className="w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] pointer-events-none drop-shadow-2xl"
            />
          </Magnet>
        </FadeIn>
      </div>

      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 to-transparent z-10 hidden sm:block"></div>
    </section>
  );
}

