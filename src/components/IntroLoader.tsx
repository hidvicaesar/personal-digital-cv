import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface IntroLoaderProps {
  onStart: () => void;
}

export function IntroLoader({ onStart }: IntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Lock page scroll while intro screen is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Smooth loading progress from 0 to 100%
  useEffect(() => {
    const duration = 1850;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(elapsed / duration, 1);
      // Slight ease-out curve for crisp, realistic initialization feel
      const eased = 1 - Math.pow(1 - linear, 2.4);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (linear < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setIsReady(true);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  // Allow pressing Enter or Space once READY
  useEffect(() => {
    if (!isReady) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onStart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isReady, onStart]);

  const showJapaneseStatus = isReady || (progress >= 45 && progress < 72);

  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      exit={{
        y: '-100%',
        transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 z-[55] flex flex-col items-center justify-center overflow-hidden bg-black px-5 text-center select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Website Initialization Screen"
    >
      {/* Subtle radial vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,90,31,0.08)_0%,transparent_55%)]"
      />

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center">
        {/* Top Ember Status Line: LOADING STATUS <-> ステータスをロード中 */}
        <div className="mb-2 flex h-10 items-center justify-center sm:h-12">
          <AnimatePresence mode="wait">
            <motion.p
              key={showJapaneseStatus ? 'jp' : 'en'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="heading-ember text-lg font-medium uppercase tracking-[0.14em] sm:text-2xl sm:tracking-[0.22em] md:text-3xl"
            >
              {showJapaneseStatus ? 'ステータスをロード中' : 'LOADING STATUS'}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Main Bold Display Heading: INITIALIZING -> READY */}
        <div className="flex min-h-[4.2rem] items-center justify-center sm:min-h-[6rem]">
          <AnimatePresence mode="wait">
            {!isReady ? (
              <motion.h1
                key="initializing"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
                transition={{ duration: 0.28 }}
                className="text-[2.35rem] font-black uppercase leading-none tracking-[0.02em] text-[#6d6e71] sm:text-6xl md:text-7xl"
              >
                INITIALIZING
              </motion.h1>
            ) : (
              <motion.h1
                key="ready"
                initial={{ opacity: 0, scale: 0.92, filter: 'blur(6px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl font-black uppercase leading-none tracking-[0.04em] text-white sm:text-7xl md:text-8xl"
              >
                READY
              </motion.h1>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Interactive Stage: Orbital Dot Spinner -> Sharp START Button */}
        <div className="mt-14 flex min-h-[112px] flex-col items-center justify-center sm:mt-20">
          <AnimatePresence mode="wait">
            {!isReady ? (
              <motion.div
                key="spinner"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col items-center gap-6"
              >
                {/* Orbital Dot Loader matching reference */}
                <div className="relative flex h-16 w-16 items-center justify-center">
                  {/* Orbiting tiny satellite dot */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.35,
                      ease: 'linear',
                    }}
                    className="absolute inset-0"
                  >
                    <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                  </motion.div>

                  {/* Center pulsing white orb */}
                  <motion.span
                    animate={{
                      scale: [0.92, 1.08, 0.92],
                      opacity: [0.88, 1, 0.88],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.15,
                      ease: 'easeInOut',
                    }}
                    className="h-7 w-7 rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.35)]"
                  />
                </div>

                <span className="font-mono text-xs font-medium tracking-[0.28em] text-white/40">
                  {String(progress).padStart(2, '0')}%
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="start-btn"
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-4"
              >
                <motion.button
                  type="button"
                  onClick={onStart}
                  autoFocus
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative overflow-hidden border-[3px] border-white bg-black px-16 py-4 text-lg font-bold uppercase tracking-[0.22em] text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:px-20 sm:py-5 sm:text-xl"
                >
                  <span className="relative z-10">START</span>
                </motion.button>

                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-white/35">
                  Click Start or Press Enter
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Subtle bottom progress bar line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/10"
      >
        <div
          className="h-full bg-gradient-to-r from-[#ff8a4c] via-ember to-ember-deep transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
}
