import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import FadeIn from '../animations/FadeIn';
import { educationData, certifications } from '../../data/portfolioData';

interface CertificationBadgeProps {
  cert: { name: string; issuer: string; badge: string; link?: string };
  index: number;
}

function CertificationBadge({ cert, index }: CertificationBadgeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  // If link points to a local PDF (e.g. "badges/cert.pdf"), resolve it as a
  // root-relative path so the browser opens the file from public/.
  // Otherwise treat it as an external URL.
  const resolvedHref = cert.link
    ? cert.link.toLowerCase().endsWith('.pdf')
      ? `/${cert.link}`
      : cert.link
    : undefined;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.6, y: 30 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
        ease: [0.34, 1.56, 0.64, 1]
      }}
      className="group relative"
    >
      {/* Badge card */}
      <a
        href={resolvedHref}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative"
      >
        {/* Outer glow ring — visible on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#B600A8] via-[#7621B0] to-[#BE4C00] opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md scale-110 -z-10" />

        {/* Card container */}
        <motion.div
          whileHover={{ scale: 1.06, rotate: 1.5 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="relative w-[140px] h-[140px] sm:w-[160px] sm:h-[160px] rounded-2xl border border-[#D7E2EA]/15 bg-[#141414] flex items-center justify-center p-4 overflow-hidden shadow-lg group-hover:border-[#B600A8]/50 transition-colors duration-300"
        >
          {/* Subtle inner glow on hover */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#B600A8]/10 to-[#7621B0]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badge image — contained & uniform */}
          <img
            src={cert.badge}
            alt={cert.name}
            className="relative z-10 max-w-full max-h-full object-contain drop-shadow-md"
          />
        </motion.div>
      </a>

      {/* Tooltip label that appears above on hover */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-4 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-y-1 group-hover:translate-y-0">
        <div className="bg-[#1a1a1a] border border-[#D7E2EA]/10 rounded-2xl px-5 py-4 shadow-2xl max-w-[240px] text-center">
          <p className="text-white text-sm font-semibold leading-snug tracking-wide">
            {cert.name}
          </p>
          <p className="text-[#B600A8] text-xs font-bold mt-2 tracking-[0.2em] uppercase">
            {cert.issuer}
          </p>
        </div>
        {/* Tooltip arrow pointing down */}
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-1.5 w-3 h-3 bg-[#1a1a1a] border-r border-b border-[#D7E2EA]/10 rotate-45" />
      </div>
    </motion.div>
  );
}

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

      {/* ── Certificazioni ── */}
      <FadeIn delay={0.1} y={40} className="mt-24 sm:mt-32 md:mt-40 w-full max-w-5xl">
        <div className="flex flex-col items-center">
          {/* Separator + label */}
          <div className="flex flex-col items-center gap-8 mb-14 sm:mb-20 w-full">
            <div className="flex items-center gap-5 w-full">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#D7E2EA]/20" />
              <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#D7E2EA]/20" />
            </div>
            <h3 className="hero-heading font-black uppercase text-center text-[clamp(2rem,7vw,80px)] leading-none">
              Certificazioni
            </h3>
          </div>

          {/* Badge grid — responsive & centered */}
          <div className="flex flex-wrap justify-center gap-8 sm:gap-10 md:gap-12">
            {certifications.map((cert, i) => (
              <CertificationBadge key={cert.name} cert={cert} index={i} />
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

