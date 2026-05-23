import React from 'react';
import FadeIn from './animations/FadeIn';

const educationData = [
  {
    year: "2023 - Presente",
    school: "Università degli Studi di Salerno",
    degree: "Laurea Triennale in Informatica",
    desc: "Studio approfondito di algoritmi, strutture dati, progettazione software, basi di dati e sviluppo web, con focus su tecnologie moderne e programmazione orientata agli oggetti."
  },
  {
    year: "2018 - 2023",
    school: "ITIS Ettore Majorana",
    degree: "Diploma in Informatica e Telecomunicazioni - Spec. Telecomunicazioni",
    desc: "Studio approfondito di architetture di rete, programmazione di sistemi, protocolli di comunicazione e gestione della sicurezza informatica.",
    grade: "100/100"
  }
];

export default function EducationSection() {
  return (
    <section id="studi" className="bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-16 sm:py-24 md:py-32 w-full relative z-10 flex flex-col items-center">
      <FadeIn delay={0} y={40} className="mb-16 sm:mb-24 md:mb-32">
        <h2 className="hero-heading font-black uppercase text-center text-[clamp(2.5rem,10vw,120px)]">
          Percorso
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto flex flex-col relative w-full">
        {/* Linea verticale centrale */}
        <div className="absolute left-[19px] md:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#D7E2EA]/0 via-[#D7E2EA]/20 to-[#D7E2EA]/0 md:-translate-x-1/2 rounded-full"></div>

        {educationData.map((edu, i) => {
          const isEven = i % 2 === 0;
          return (
            <div key={i} className={`flex flex-col md:flex-row w-full mb-16 sm:mb-20 last:mb-0 relative ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>

              {/* Pallino sulla timeline */}
              <FadeIn delay={i * 0.15 + 0.1} y={20} className="absolute left-[14px] md:left-1/2 top-2 w-[12px] h-[12px] rounded-full bg-gradient-to-br from-[#B600A8] to-[#7621B0] md:-translate-x-1/2 z-10 shadow-[0_0_15px_rgba(182,0,168,0.8)] ring-4 ring-[#0C0C0C]" />

              {/* Contenuto della card */}
              <FadeIn delay={i * 0.15} y={30} className={`w-full md:w-[45%] pl-12 md:pl-0 ${isEven ? 'md:text-left md:pl-16' : 'md:text-right md:pr-16'}`}>
                <div className={`flex flex-col ${isEven ? 'md:items-start' : 'md:items-end'} items-start`}>
                  <div className={`flex flex-wrap gap-2 mb-4 ${isEven ? 'md:justify-start' : 'md:justify-end'} justify-start`}>
                    <span className="inline-block px-4 py-1.5 rounded-full border border-[#D7E2EA]/20 text-xs sm:text-sm font-medium tracking-widest uppercase text-[#D7E2EA]/80 backdrop-blur-md bg-[#D7E2EA]/5">
                      {edu.year}
                    </span>
                    {edu.grade && (
                      <span className="inline-block px-4 py-1.5 rounded-full border border-[#B600A8]/30 text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#B600A8] backdrop-blur-md bg-[#B600A8]/10 shadow-[0_0_10px_rgba(182,0,168,0.15)]">
                        Valutazione: {edu.grade}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold uppercase text-[clamp(1.2rem,2.2vw,1.8rem)] leading-tight mb-2 text-white">
                    {edu.degree}
                  </h3>
                  <h4 className="font-medium text-[clamp(1rem,1.5vw,1.2rem)] text-[#BBCCD7] mb-4">
                    {edu.school}
                  </h4>
                  <p className="font-light leading-relaxed text-[clamp(0.85rem,1.6vw,1.1rem)] opacity-60 md:max-w-md">
                    {edu.desc}
                  </p>
                </div>
              </FadeIn>
            </div>
          );
        })}
      </div>
    </section>
  );
}
