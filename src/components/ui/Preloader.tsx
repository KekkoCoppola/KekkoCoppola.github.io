import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Signature from '../animations/Signature';

const DRAW_DELAY = 0.2; // pause on black before the first stroke
const DRAW_DURATION = 0.55; // draw time of a single glyph
const DRAW_STAGGER = 0.06; // gap between consecutive glyphs
const HOLD_AFTER_DRAW = 400; // ms the finished signature sits on screen
const EXIT_DURATION = 0.75; // s for the overlay to fade away
const FAILSAFE = 6000; // ms after which we let the user in regardless

interface PreloaderProps {
  /** Fires when the overlay begins fading out, so the site can mount behind it */
  onReveal: () => void;
}

export default function Preloader({ onReveal }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  const revealed = useRef(false);
  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;

  // Starts the exit. Safe to call more than once — only the first call counts.
  const reveal = useRef((immediate = false) => {
    if (revealed.current) return;
    revealed.current = true;
    onRevealRef.current();
    if (immediate) setVisible(false);
    else setExiting(true);
  }).current;

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      reveal(true);
      return;
    }

    // A reload should drop the visitor back at the top, not mid-page behind the overlay.
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const failsafe = window.setTimeout(() => reveal(), FAILSAFE);

    return () => {
      window.clearTimeout(failsafe);
      document.body.style.overflow = previousOverflow;
    };
  }, [reveal]);

  // Release the scroll lock as soon as the overlay is gone.
  useEffect(() => {
    if (!visible) document.body.style.overflow = '';
  }, [visible]);

  const handleDrawComplete = () => {
    window.setTimeout(() => reveal(), HOLD_AFTER_DRAW);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0C0C0C] px-6"
          initial={{ opacity: 1 }}
          animate={{ opacity: exiting ? 0 : 1 }}
          transition={{ duration: EXIT_DURATION, ease: [0.65, 0, 0.35, 1] }}
          onAnimationComplete={() => exiting && setVisible(false)}
          aria-hidden={exiting}
        >
          <motion.div
            className="w-[min(80vw,560px)]"
            animate={exiting ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
            transition={{ duration: EXIT_DURATION * 0.8, ease: [0.65, 0, 0.35, 1] }}
          >
            <Signature
              text="Francesco Coppola"
              color="#D7E2EA"
              delay={DRAW_DELAY}
              duration={DRAW_DURATION}
              stagger={DRAW_STAGGER}
              onDrawComplete={handleDrawComplete}
              onError={() => reveal()}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
