import { useEffect, useId, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { parse as parseFont, type PathCommand } from 'opentype.js';

const DEFAULT_FONT_URL = '/fonts/GreatVibes-Signature.ttf';

// opentype.js 2.0.0 ships a broken Path.toPathData() that emits NaN for most
// glyphs, so the commands are serialised here instead.
function toPathData(commands: PathCommand[], decimals = 2): string {
  const factor = 10 ** decimals;
  const n = (value: number) => String(Math.round(value * factor) / factor);

  return commands
    .map((command) => {
      switch (command.type) {
        case 'M':
          return `M${n(command.x)} ${n(command.y)}`;
        case 'L':
          return `L${n(command.x)} ${n(command.y)}`;
        case 'Q':
          return `Q${n(command.x1)} ${n(command.y1)} ${n(command.x)} ${n(command.y)}`;
        case 'C':
          return `C${n(command.x1)} ${n(command.y1)} ${n(command.x2)} ${n(command.y2)} ${n(command.x)} ${n(command.y)}`;
        case 'Z':
          return 'Z';
      }
    })
    .join('');
}

// Internal design size used to generate the glyph outlines. The rendered size is
// driven by CSS (the SVG scales to its container), so this only sets the
// precision of the path data and the stroke ratios below.
const DESIGN_SIZE = 100;

interface SignatureProps {
  /** Text to generate the signature for */
  text?: string;
  /** Colour of the signature */
  color?: string;
  /** Internal design size — see DESIGN_SIZE */
  fontSize?: number;
  /** Draw duration of a single glyph, in seconds */
  duration?: number;
  /** Gap between the start of one glyph and the next, in seconds */
  stagger?: number;
  /** Delay before the first glyph starts drawing, in seconds */
  delay?: number;
  /** Additional CSS classes */
  className?: string;
  /** Only animate when scrolled into view */
  inView?: boolean;
  /** Only animate once */
  once?: boolean;
  /** Custom font URL to load */
  fontUrl?: string;
  /** Fires once the last glyph has finished drawing */
  onDrawComplete?: () => void;
  /** Fires if the font could not be loaded or parsed */
  onError?: () => void;
}

interface Geometry {
  paths: string[];
  lastIndex: number;
  viewBox: string;
  minX: number;
  minY: number;
  width: number;
  height: number;
}

const variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 },
};

export default function Signature({
  text = 'Signature',
  color = 'currentColor',
  fontSize = DESIGN_SIZE,
  duration = 0.6,
  stagger = 0.07,
  delay = 0,
  className = '',
  inView = false,
  once = true,
  fontUrl = DEFAULT_FONT_URL,
  onDrawComplete,
  onError,
}: SignatureProps) {
  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // A single observer on the <svg> drives every path. Per-path whileInView
  // would never fire for the mask copies, since elements inside <defs> are
  // not rendered and therefore never intersect the viewport.
  const isInView = useInView(svgRef, { once });
  const shouldDraw = inView ? isInView : true;

  // Callbacks are held in a ref so that a caller passing inline arrow functions
  // does not re-trigger the font load on every render.
  const onDrawCompleteRef = useRef(onDrawComplete);
  const onErrorRef = useRef(onError);
  onDrawCompleteRef.current = onDrawComplete;
  onErrorRef.current = onError;

  const maskId = `signature-reveal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // Stroke weights are expressed relative to the design size so that they scale
  // with the SVG instead of being pinned to screen pixels.
  const outlineWidth = fontSize * 0.02;
  const revealWidth = fontSize * 0.14;

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch(fontUrl);
        if (!response.ok) {
          throw new Error(`${response.status} ${response.statusText}`);
        }
        const font = parseFont(await response.arrayBuffer());
        if (cancelled) return;

        // getPaths lays the string out with kerning applied, which cursive
        // faces rely on to keep letters visually joined.
        const glyphPaths = font.getPaths(text, 0, 0, fontSize, { kerning: true });
        const paths = glyphPaths.map((path) => toPathData(path.commands));

        let x1 = Infinity;
        let y1 = Infinity;
        let x2 = -Infinity;
        let y2 = -Infinity;
        let lastIndex = -1;

        glyphPaths.forEach((path, i) => {
          if (!paths[i]) return; // whitespace produces an empty path
          lastIndex = i;
          const box = path.getBoundingBox();
          x1 = Math.min(x1, box.x1);
          y1 = Math.min(y1, box.y1);
          x2 = Math.max(x2, box.x2);
          y2 = Math.max(y2, box.y2);
        });

        if (lastIndex === -1) throw new Error('No drawable glyphs');

        // Pad by the widest stroke so nothing is clipped at the edges.
        const pad = revealWidth / 2 + outlineWidth;
        const minX = x1 - pad;
        const minY = y1 - pad;
        const width = x2 - x1 + pad * 2;
        const height = y2 - y1 + pad * 2;

        setGeometry({
          paths,
          lastIndex,
          viewBox: `${minX} ${minY} ${width} ${height}`,
          minX,
          minY,
          width,
          height,
        });
      } catch (error) {
        console.error('Signature: font could not be loaded', error);
        if (!cancelled) onErrorRef.current?.();
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [text, fontSize, fontUrl, outlineWidth, revealWidth]);

  if (!geometry) return null;

  // Each path is driven explicitly rather than inheriting a variant label from
  // the <svg>, so the timeline does not depend on variant propagation.
  const playback = {
    initial: 'hidden' as const,
    animate: (shouldDraw ? 'visible' : 'hidden') as 'visible' | 'hidden',
  };

  const transitionFor = (i: number) => ({
    pathLength: { delay: delay + i * stagger, duration, ease: 'easeInOut' as const },
    opacity: { delay: delay + i * stagger, duration: 0.01 },
  });

  return (
    <svg
      ref={svgRef}
      width={geometry.width}
      height={geometry.height}
      viewBox={geometry.viewBox}
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={text}
      className={`overflow-visible ${className}`}
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <defs>
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x={geometry.minX}
          y={geometry.minY}
          width={geometry.width}
          height={geometry.height}
        >
          {geometry.paths.map((d, i) =>
            d ? (
              <motion.path
                key={i}
                d={d}
                stroke="white"
                strokeWidth={revealWidth}
                fill="none"
                variants={variants}
                transition={transitionFor(i)}
                strokeLinecap="round"
                strokeLinejoin="round"
                {...playback}
              />
            ) : null,
          )}
        </mask>
      </defs>

      {/* The travelling outline — this is the "nib" tracing each letter. */}
      {geometry.paths.map((d, i) =>
        d ? (
          <motion.path
            key={i}
            d={d}
            stroke={color}
            strokeWidth={outlineWidth}
            fill="none"
            variants={variants}
            transition={transitionFor(i)}
            strokeLinecap="butt"
            strokeLinejoin="round"
            onAnimationComplete={
              shouldDraw && i === geometry.lastIndex
                ? () => onDrawCompleteRef.current?.()
                : undefined
            }
            {...playback}
          />
        ) : null,
      )}

      {/* The solid letterforms, revealed through the mask as the outline travels. */}
      <g mask={`url(#${maskId})`}>
        {geometry.paths.map((d, i) => (d ? <path key={i} d={d} fill={color} /> : null))}
      </g>
    </svg>
  );
}
