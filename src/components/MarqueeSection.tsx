import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const imagesRow1 = [
  "assets/TecnoDeposit/Sito_marquee.webp",
  "assets/Italicious/Sito_marquee.webp",
  "assets/Bouncical/SitoQuadrato_marquee.webp",
  "assets/ZenPlanner/SitoQuadrato_marquee.webp",
  "assets/DealHunter/Sito_marquee.webp",
  "assets/Cloto/Sito.png",
  "assets/Sintonia/SitoQuadrato.png"
];

const imagesRow2 = [
  "assets/Sintonia/SitoQuadrato.png",
  "assets/Cloto/Sito.png",
  "assets/DealHunter/Sito_marquee.webp",
  "assets/ZenPlanner/SitoQuadrato_marquee.webp",
  "assets/Bouncical/SitoQuadrato_marquee.webp",
  "assets/Italicious/Sito_marquee.webp",
  "assets/TecnoDeposit/Sito_marquee.webp"
];

const isVideoFile = (url: string) => {
  return url.toLowerCase().endsWith('.mp4') || url.toLowerCase().endsWith('.webm') || url.toLowerCase().endsWith('.ogg');
};

const MarqueeMedia = React.memo(({ src, className }: { src: string; className: string }) => {
  const isVideo = isVideoFile(src);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = React.useState(false);

  useEffect(() => {
    setIsLoaded(false);
  }, [src]);

  useEffect(() => {
    if (isVideo && videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.defaultMuted = true;
      videoRef.current.play().catch(err => console.warn("Autoplay blocked:", err));
    }
  }, [isVideo, src]);

  const handleLoaded = () => {
    setIsLoaded(true);
  };

  return (
    <div className={`relative ${className} overflow-hidden flex items-center justify-center`}>
      {!isLoaded && (
        <div className="absolute inset-0 w-full h-full shimmer-bg rounded-[inherit] z-10" />
      )}
      {isVideo ? (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={handleLoaded}
          className={`w-full h-full object-cover transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      ) : (
        <img
          src={src}
          loading="lazy"
          alt=""
          onLoad={handleLoaded}
          className={`w-full h-full object-cover transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
});

MarqueeMedia.displayName = 'MarqueeMedia';

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [-200, 200]);
  const x2 = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const transform1 = useTransform(x1, (val) => `translate3d(calc(-33.33% + ${val}px), 0, 0)`);
  const transform2 = useTransform(x2, (val) => `translate3d(calc(-33.33% + ${val}px), 0, 0)`);

  const tripleRow1 = [...imagesRow1, ...imagesRow1, ...imagesRow1];
  const tripleRow2 = [...imagesRow2, ...imagesRow2, ...imagesRow2];

  return (
    <section ref={sectionRef} className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-3 overflow-hidden">
      <motion.div
        className="flex gap-3 w-max"
        style={{ transform: transform1, willChange: 'transform' }}
      >
        {tripleRow1.map((src, i) => (
          <MarqueeMedia key={`r1-${i}`} src={src} className="w-[420px] h-[270px] rounded-2xl object-cover shrink-0 bg-gray-900" />
        ))}
      </motion.div>
      <motion.div
        className="flex gap-3 w-max"
        style={{ transform: transform2, willChange: 'transform' }}
      >
        {tripleRow2.map((src, i) => (
          <MarqueeMedia key={`r2-${i}`} src={src} className="w-[420px] h-[270px] rounded-2xl object-cover shrink-0 bg-gray-900" />
        ))}
      </motion.div>
    </section>
  );
}
