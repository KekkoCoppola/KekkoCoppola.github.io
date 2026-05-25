import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import LiveProjectButton from '../ui/LiveProjectButton';
import { projects, Project } from '../../data/portfolioData';

const isVideoFile = (url: string) => {
  return url.toLowerCase().endsWith('.mp4') || url.toLowerCase().endsWith('.webm') || url.toLowerCase().endsWith('.ogg');
};

const MediaElement = ({ src, className, ...props }: { src: string; className: string;[key: string]: any }) => {
  const isVideo = isVideoFile(src);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setIsLoaded(false);
  }, [src]);

  React.useEffect(() => {
    if (!isVideo) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        rootMargin: '150px', // Pre-load slightly before it scrolls into view
        threshold: 0.05
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [isVideo, src]);

  React.useEffect(() => {
    if (isVideo && videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.defaultMuted = true;
      
      if (isVisible) {
        videoRef.current.play().catch(err => {
          console.warn("Autoplay was prevented:", err);
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isVideo, isVisible, src]);

  const handleLoaded = () => {
    setIsLoaded(true);
  };

  const posterPath = isVideo ? src.replace(/\.(mp4|webm|ogg)$/i, '.png') : undefined;

  return (
    <div ref={containerRef} className="relative w-full h-full rounded-[inherit] overflow-hidden flex items-center justify-center">
      {!isLoaded && (
        <div className="absolute inset-0 w-full h-full shimmer-bg rounded-[inherit] z-10" />
      )}
      {isVideo ? (
        <video
          ref={videoRef}
          src={src}
          poster={posterPath}
          loop
          muted
          playsInline
          onLoadedData={handleLoaded}
          className={`${className} transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          {...props}
        />
      ) : (
        <img
          src={src}
          loading="lazy"
          alt=""
          onLoad={handleLoaded}
          className={`${className} transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          {...props}
        />
      )}
    </div>
  );
};

function ProjectCard({ project, index, totalCards, scrollYProgress }: { project: Project, index: number, totalCards: number, scrollYProgress: MotionValue<number>, key?: React.Key }) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [index * (1 / totalCards), 1], [1, targetScale]);

  return (
    <div className="h-[85vh] sm:h-[100vh] flex items-center justify-center sticky w-full" style={{ top: `calc(var(--card-stack-top) + ${index} * var(--card-stack-offset))` }}>
      <motion.div
        style={{ scale }}
        className="w-full max-w-5xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-4 md:gap-8 shadow-2xl mx-4 sm:mx-8 md:mx-auto origin-top"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-4 md:gap-8">
            <span className="font-black text-[clamp(2.5rem,8vw,100px)] leading-none text-[#D7E2EA] opacity-90">{project.num}</span>
            <div className="flex flex-col">
              <span className="text-[#D7E2EA] uppercase font-light text-xs sm:text-sm opacity-70 tracking-widest">{project.cat}</span>
              <span className="text-[#D7E2EA] uppercase font-bold text-lg sm:text-2xl md:text-3xl mb-1">{project.name}</span>
              <p className="text-[#D7E2EA] opacity-60 text-xs sm:text-sm font-light max-w-[280px] sm:max-w-md md:max-w-lg leading-relaxed line-clamp-2 md:line-clamp-none">
                {project.desc}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <LiveProjectButton href={project.link} />
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="h-[46px] w-[46px] sm:h-[54px] sm:w-[54px] rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] flex items-center justify-center hover:bg-[#D7E2EA]/10 transition-all duration-200 active:scale-90 text-lg sm:text-xl cursor-pointer shrink-0"
              title="Vedi Repository GitHub"
            >
              <i className="fa-brands fa-github"></i>
            </a>
          </div>
        </div>

        <div className="flex gap-3 md:gap-6 flex-1 w-full mt-2 sm:mt-0 min-h-0">
          <div className="w-[40%] flex flex-col gap-3 md:gap-6">
            <MediaElement src={project.images.left1} className="w-full object-contain rounded-[20px] sm:rounded-[30px] md:rounded-[40px] h-[clamp(130px,16vw,230px)] project-image-bg" />
            <MediaElement src={project.images.left2} className="w-full object-contain rounded-[20px] sm:rounded-[30px] md:rounded-[40px] h-[clamp(160px,22vw,340px)] project-image-bg" />
          </div>
          <div className="w-[60%] flex project-image-bg rounded-[20px] sm:rounded-[30px] md:rounded-[40px] overflow-hidden justify-center items-center">
            <MediaElement src={project.images.right} className="w-full h-full object-contain rounded-[20px] sm:rounded-[30px] md:rounded-[40px] min-h-[300px]" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const container = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"]
  });

  return (
    <section id="projects" ref={container} className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-30 relative pb-20 sm:pb-32 w-full pt-16 sm:pt-20">
      <h2 className="hero-heading font-black uppercase text-center text-[clamp(3rem,12vw,160px)] mb-10 sm:mb-16">
        Project
      </h2>

      <div className="w-full relative px-0 flex flex-col gap-0 md:-mt-10 pb-[20vh] sm:pb-[25vh]">
        {projects.map((project, i) => (
          <ProjectCard
            key={i}
            index={i}
            project={project}
            totalCards={projects.length}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
