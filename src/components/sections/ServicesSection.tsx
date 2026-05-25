import React from 'react';
import FadeIn from '../animations/FadeIn';
import { services } from '../../data/portfolioData';

export default function ServicesSection() {
  return (
    <section id="services" className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 w-full relative z-20">
      <h2 className="font-black uppercase text-center text-[clamp(3rem,12vw,160px)] mb-16 sm:mb-20 md:mb-28">
        Servizi
      </h2>

      <div className="max-w-5xl mx-auto flex flex-col">
        {services.map((service, i) => (
          <FadeIn key={service.num} delay={i * 0.1} className="flex flex-col md:flex-row gap-6 md:gap-10 border-b border-[#0C0C0C]/15 py-8 sm:py-10 md:py-12 last:border-b-0 items-start group">
            <div className="font-black text-[clamp(3rem,10vw,140px)] leading-none text-[#0C0C0C] shrink-0 w-24 sm:w-32 md:w-48">
              {service.num}
            </div>
            <div className="flex flex-col gap-2 sm:gap-4 flex-1 mt-2 sm:mt-4 md:mt-[1vw]">
              <h3 className="font-medium uppercase text-[clamp(1rem,2.2vw,2.1rem)] leading-tight">
                {service.name}
              </h3>
              <p className="font-light leading-relaxed max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] opacity-60">
                {service.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
