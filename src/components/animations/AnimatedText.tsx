import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

interface AnimatedCharProps {
  char: string;
  scrollYProgress: MotionValue<number>;
  start: number;
  end: number;
}

function AnimatedChar({ char, scrollYProgress, start, end }: AnimatedCharProps) {
  const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible">{char}</span>
      <motion.span
        style={{ opacity }}
        className="absolute left-0 top-0"
      >
        {char}
      </motion.span>
    </span>
  );
}

export default function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const element = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: element,
    offset: ['start 0.8', 'end 0.2']
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let charIndex = 0;

  return (
    <p ref={element} className={`flex flex-wrap justify-center text-center ${className}`}>
      {words.map((word, wIdx) => {
        const wordNode = (
          <span key={`word-${wIdx}`} className="flex">
            {word.split('').map((char, cIdx) => {
              const start = charIndex / totalChars;
              const end = start + (1 / totalChars);
              charIndex++;

              return (
                <AnimatedChar
                  key={`char-${wIdx}-${cIdx}`}
                  char={char}
                  scrollYProgress={scrollYProgress}
                  start={start}
                  end={end}
                />
              );
            })}
          </span>
        );
        
        charIndex++; // Accounts for the space between words in the index
        
        return (
          <React.Fragment key={`frag-${wIdx}`}>
            {wordNode}
            {wIdx < words.length - 1 && (
              <span className="relative w-[0.25em] inline-block"></span>
            )}
          </React.Fragment>
        );
      })}
    </p>
  );
}

