import React from 'react';
import FadeIn from '../animations/FadeIn';
import Lanyard from '../ui/Lanyard';

export default function ContactSection() {
  return (
    <section id="contact" className="bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 w-full relative z-40 flex flex-col items-center">
      <FadeIn delay={0} y={40} className="mb-4 sm:mb-6">
        <h2 className="hero-heading font-black uppercase text-center text-[clamp(2.5rem,10vw,120px)] leading-[0.85] pb-4">
          Contattami
        </h2>
      </FadeIn>

      {/* Lanyard card — front: avatar, back: Kekko Coppola */}
      <div className="w-full max-w-3xl mx-auto">
        <Lanyard
          position={[0, 0, 20]}
          gravity={[0, -40, 0]}
          frontImage="/avatar.png"
          backImage="/lanyard_back.png"
          imageFit="cover"
        />
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center w-full">
        <FadeIn delay={0.15} y={30} className="w-full text-center mb-16 flex flex-col items-center">
          <p className="font-light leading-relaxed text-[clamp(1rem,1.8vw,1.35rem)] opacity-70 mb-12 max-w-2xl mx-auto">
            Sono sempre alla ricerca di nuove opportunità e sfide. Se hai un progetto in mente o vuoi semplicemente fare una chiacchierata, non esitare a scrivermi!
          </p>

          <div className="flex flex-col md:flex-row gap-10 md:gap-16 justify-center items-center w-full">
            <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.20em] opacity-40 font-semibold">Email Privata</span>
              <a href="mailto:francescocoppola877@gmail.com" className="inline-block font-bold text-[clamp(1.1rem,2.3vw,1.9rem)] hover:text-white transition-colors duration-300 relative group">
                francescocoppola877@gmail.com
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-gradient-to-r from-[#B600A8] to-[#7621B0] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </div>

            <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.20em] opacity-40 font-semibold">PEC</span>
              <a href="mailto:francescocoppolaa@pec.it" className="inline-block font-bold text-[clamp(1.1rem,2.3vw,1.9rem)] hover:text-white transition-colors duration-300 relative group">
                francescocoppolaa@pec.it
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-gradient-to-r from-[#B600A8] to-[#7621B0] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </div>
          </div>
        </FadeIn>

        <div className="flex flex-wrap justify-center gap-6 sm:gap-12 mb-20 md:mb-32">
          <FadeIn delay={0.3} y={20}>
            <a href="https://www.instagram.com/_.kekko_coppola._/" target="_blank" rel="noopener noreferrer" className="font-medium uppercase tracking-[0.2em] text-xs sm:text-sm hover:opacity-70 transition-opacity flex items-center gap-2">
              <i className="fa-brands fa-instagram text-sm"></i> Instagram
            </a>
          </FadeIn>
          <FadeIn delay={0.4} y={20}>
            <a href="https://www.linkedin.com/in/kekkocoppola" target="_blank" rel="noopener noreferrer" className="font-medium uppercase tracking-[0.2em] text-xs sm:text-sm hover:opacity-70 transition-opacity flex items-center gap-2">
              <i className="fa-brands fa-linkedin text-sm"></i> LinkedIn
            </a>
          </FadeIn>
          <FadeIn delay={0.5} y={20}>
            <a href="https://github.com/KekkoCoppola" target="_blank" rel="noopener noreferrer" className="font-medium uppercase tracking-[0.2em] text-xs sm:text-sm hover:opacity-70 transition-opacity flex items-center gap-2">
              <i className="fa-brands fa-github text-sm"></i> Github
            </a>
          </FadeIn>
        </div>

        <FadeIn delay={0.6} y={20} className="w-full border-t border-[#D7E2EA]/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] sm:text-xs opacity-40 uppercase tracking-[0.2em] font-light">
          <span>© {new Date().getFullYear()} Francesco Coppola</span>
          <span>All Rights Reserved</span>
        </FadeIn>
      </div>
    </section>
  );
}
