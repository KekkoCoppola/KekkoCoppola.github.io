import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';

const games = [
  {
    num: "01",
    cat: "(Personale)",
    name: "Bouncical",
    desc: "Ho tradotto la fisica in musica: Bouncical è il mio sandbox ipnotico dove ogni geometria che disegni diventa uno strumento e ogni rimbalzo di sfera genera una nota ASMR.",
    github: "https://github.com/KekkoCoppola/Bouncical",
    link: "https://kekkocoppola.github.io/Bouncical",
    images: {
      left1: "assets/Bouncical/logo.png",
      left2: "assets/Bouncical/Mobile.gif",
      right: "assets/Bouncical/SitoQuadrato.gif"
    }
  },
];

interface Game {
  num: string;
  cat: string;
  name: string;
  desc: string;
  github: string;
  link: string;
  images: { left1: string; left2: string; right: string; };
}

const isVideoFile = (url: string) => {
  return url.toLowerCase().endsWith('.mp4') || url.toLowerCase().endsWith('.webm') || url.toLowerCase().endsWith('.ogg');
};

const MediaElement = ({ src, className, ...props }: { src: string; className: string;[key: string]: any }) => {
  const isVideo = isVideoFile(src);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    if (isVideo && videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.defaultMuted = true;
      videoRef.current.play().catch(err => {
        console.warn("Autoplay was prevented:", err);
      });
    }
  }, [isVideo, src]);

  if (isVideo) {
    return (
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        className={className}
        {...props}
      />
    );
  }
  return <img src={src} loading="lazy" alt="" className={className} {...props} />;
};

function GameCard({ game, index, totalCards, scrollYProgress }: { game: Game, index: number, totalCards: number, scrollYProgress: MotionValue<number> }) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [index * (1 / totalCards), 1], [1, targetScale]);

  return (
    <div className="h-[85vh] sm:h-[100vh] flex items-center justify-center sticky w-full" style={{ top: `calc(var(--card-stack-top) + ${index} * var(--card-stack-offset))` }}>
      <motion.div
        style={{ scale }}
        className="w-full max-w-5xl bg-[#0F0F0F] p-4 sm:p-6 md:p-8 flex flex-col gap-4 md:gap-8 shadow-2xl mx-4 sm:mx-8 md:mx-auto origin-top retro-border"
      >
        {/* Header Card */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-4 md:gap-8">
            <span className="retro-font font-bold text-[clamp(2rem,6vw,80px)] leading-none text-[#B600A8] opacity-90">{game.num}</span>
            <div className="flex flex-col">
              <span className="retro-font text-xs sm:text-sm text-[#D7E2EA]/50 tracking-wider">{game.cat}</span>
              <span className="retro-heading text-xl sm:text-3xl md:text-4xl leading-tight my-1">{game.name}</span>
              <p className="retro-font text-xs sm:text-sm text-[#D7E2EA]/70 max-w-[280px] sm:max-w-md md:max-w-lg leading-relaxed line-clamp-2 md:line-clamp-none">
                {game.desc}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <a
              href={game.link}
              target="_blank"
              rel="noopener noreferrer"
              className="retro-btn text-xs sm:text-sm px-6 py-2.5 sm:px-8 sm:py-3 bg-transparent text-[#D7E2EA] hover:bg-[#D7E2EA]/5 cursor-pointer active:scale-95 duration-100 flex items-center gap-2 text-center decoration-none inline-block"
            >
              <i className="fa-solid fa-gamepad"></i> Play Game
            </a>
            <a
              href={game.github}
              target="_blank"
              rel="noopener noreferrer"
              className="h-[40px] w-[40px] sm:h-[48px] sm:w-[48px] rounded-md border-2 border-[#D7E2EA] text-[#D7E2EA] flex items-center justify-center hover:bg-[#D7E2EA]/10 transition-all duration-200 active:scale-90 text-base sm:text-lg cursor-pointer shrink-0"
              title="Vedi Repository GitHub"
            >
              <i className="fa-brands fa-github"></i>
            </a>
          </div>
        </div>

        {/* Immagini */}
        <div className="flex gap-3 md:gap-6 flex-1 w-full mt-2 sm:mt-0 min-h-0">
          <div className="w-[40%] flex flex-col gap-3 md:gap-6">
            <MediaElement src={game.images.left1} className="w-full object-contain border-2 border-[#D7E2EA]/20 rounded-md h-[clamp(120px,15vw,210px)] project-image-bg" />
            <MediaElement src={game.images.left2} className="w-full object-contain border-2 border-[#D7E2EA]/20 rounded-md h-[clamp(140px,21vw,310px)] project-image-bg" />
          </div>
          <div className="w-[60%] flex project-image-bg border-2 border-[#D7E2EA]/20 rounded-md overflow-hidden justify-center items-center">
            <MediaElement src={game.images.right} className="w-full h-full object-contain min-h-[260px]" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function GamesSection() {
  const container = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"]
  });

  return (
    <section id="games" ref={container} className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-30 relative pb-20 sm:pb-32 w-full pt-16 sm:pt-20">
      <h2 className="retro-heading text-center text-[clamp(2.5rem,10vw,120px)] mb-10 sm:mb-16">
        Retro Games
      </h2>

      <div className="w-full relative px-0 flex flex-col gap-0 md:-mt-10 pb-[60vh] sm:pb-[80vh]">
        {games.map((game, i) => (
          <GameCard
            key={i}
            index={i}
            game={game}
            totalCards={games.length}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
