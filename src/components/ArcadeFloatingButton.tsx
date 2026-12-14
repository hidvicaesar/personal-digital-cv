import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import CircularText from './CircularText';

const MINI_DINO_ROWS = [
  '..........########..',
  '.........##########.',
  '.........##E#######.',
  '.........##########.',
  '.........##########.',
  '.........#####......',
  '.........########...',
  '#.......######......',
  '#......########.....',
  '##....##########....',
  '###..###########A...',
  '################....',
  '###############.....',
  '.#############......',
  '..###########.......',
  '...#########........',
  '....###..###........',
  '....##....##........',
  '....##....##........',
  '....###...###.......',
] as const;

function PixelTRexIcon({ compact }: { compact: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={compact ? 'h-6 w-6' : 'h-8 w-8'}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {MINI_DINO_ROWS.map((row, y) =>
        Array.from(row).map((ch, x) => {
          if (ch === '.') return null;
          const fill =
            ch === '#' ? '#ece7dd' : ch === 'A' ? '#ff5a1f' : '#0c0c0c';
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />;
        })
      )}
    </svg>
  );
}

interface ArcadeFloatingButtonProps {
  isVisible: boolean;
}

export function ArcadeFloatingButton({ isVisible }: ArcadeFloatingButtonProps) {
  const [reachedArcade, setReachedArcade] = useState(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 640px)').matches
      : true
  );

  // Track responsive size cleanly via matchMedia (fires only across 640px breakpoint)
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 640px)');
    const handleChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mql.matches);
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  // Hide automatically right before reaching #arcade-game (TRexGame) and stay hidden below it
  useEffect(() => {
    const target = document.getElementById('arcade-game');
    if (!target) return;

    const evaluatePosition = () => {
      const rect = target.getBoundingClientRect();
      // Hide once #arcade-game is within 120px of entering the viewport (or already passed)
      setReachedArcade(rect.top <= window.innerHeight + 120);
    };

    evaluatePosition();

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          const isBeforeOrAtArcade =
            entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight + 120;
          setReachedArcade(isBeforeOrAtArcade);
        },
        {
          // Expand bottom detection margin by 120px so badge fades out right before TRexGame appears
          rootMargin: '0px 0px 120px 0px',
          threshold: 0,
        }
      );
      io.observe(target);
    }

    // Also re-check on resize so viewport height changes stay accurate
    window.addEventListener('resize', evaluatePosition, { passive: true });
    return () => {
      io?.disconnect();
      window.removeEventListener('resize', evaluatePosition);
    };
  }, []);

  const scrollToArcade = () => {
    window.history.replaceState(null, '', '#arcade-game');
    document
      .getElementById('arcade-game')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const shouldRender = isVisible && !reachedArcade;

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          key="arcade-floating-shortcut"
          initial={{ opacity: 0, scale: 0.85, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 16 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 z-40 sm:bottom-8 sm:right-8"
        >
          <CircularText
            text="PLAY NOW*ARCADE GAME*"
            onHover="speedUp"
            direction="clockwise"
            spinDuration={20}
            size={isDesktop ? 128 : 104}
            fontSize={isDesktop ? 11.5 : 9.5}
            draggable
            hoverTilt={20}
            tilt={0}
            fontWeight={900}
            letterSpacing={0}
            startAngle={0}
            repeat={1}
            fill
            ring={false}
            onClick={scrollToArcade}
            ariaLabel="Play Now Arcade Game — Langsung menuju mini game T-Rex Runner"
            className="bg-ink/85 shadow-[0_14px_34px_rgba(0,0,0,0.5)] ring-1 ring-mist/15"
          >
            <PixelTRexIcon compact={!isDesktop} />
          </CircularText>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
