import { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { aboutData } from '../data/cvData';

interface RevealCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function RevealChar({ char, progress, range }: RevealCharProps) {
  const opacity = useTransform(progress, range, [0.15, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block will-change-[opacity]">
      {char}
    </motion.span>
  );
}

export function AboutSection() {
  const narrativeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: narrativeRef,
    offset: ['start 0.85', 'end 0.42'],
  });

  // Precompute global character indices while preserving word boundaries
  const { words, totalChars } = useMemo(() => {
    const splitWords = aboutData.narrative.split(' ');
    let cursor = 0;
    const mapped = splitWords.map((word) => {
      const chars = Array.from(word).map((char) => {
        const index = cursor;
        cursor += 1;
        return { char, index };
      });
      // Account for space timing between words
      cursor += 1;
      return chars;
    });
    return { words: mapped, totalChars: Math.max(cursor - 1, 1) };
  }, []);

  return (
    <section
      id="about"
      className="relative scroll-mt-16 bg-ink px-5 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-mist/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-ember">
              02 — {aboutData.eyebrow}
            </p>
            <h2 className="hero-heading text-5xl font-black uppercase leading-[0.92] tracking-tight sm:text-7xl md:text-8xl">
              {aboutData.heading}
            </h2>
          </div>

          <p className="max-w-sm text-sm uppercase tracking-[0.14em] text-mist/55 md:text-right">
            Scroll perlahan untuk membuka narasi profil &amp; fokus rekayasa saya.
          </p>
        </div>

        {/* Scroll-Linked Character-by-Character Reveal Paragraph */}
        <div ref={narrativeRef} className="max-w-5xl py-4">
          <p
            aria-label={aboutData.narrative}
            className="text-2xl font-semibold leading-[1.4] tracking-tight text-paper sm:text-3xl md:text-4xl lg:text-[2.65rem] lg:leading-[1.32]"
          >
            {words.map((wordChars, wordIdx) => (
              <span key={wordIdx} className="inline-block whitespace-nowrap">
                {wordChars.map(({ char, index }) => {
                  const start = index / totalChars;
                  const end = Math.min((index + 4) / totalChars, 1);
                  return (
                    <RevealChar
                      key={index}
                      char={char}
                      progress={scrollYProgress}
                      range={[start, end]}
                    />
                  );
                })}
                {wordIdx < words.length - 1 && <span>&nbsp;</span>}
              </span>
            ))}
          </p>
        </div>

        {/* Three Key Stats Columns */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {aboutData.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group relative rounded-3xl border border-mist/10 bg-ink-soft p-7 transition-colors duration-300 hover:border-ember/40"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-mist/45">
                  Metric 0{idx + 1}
                </span>
                <span className="h-2 w-2 rounded-full bg-ember/70 transition-transform duration-300 group-hover:scale-150 group-hover:bg-ember" />
              </div>

              <p className="heading-ember text-5xl font-black leading-none tracking-tight sm:text-6xl">
                {stat.value}
              </p>

              <p className="mt-4 text-lg font-bold uppercase tracking-wide text-paper">
                {stat.label}
              </p>
              <p className="mt-1 text-sm text-mist/60">{stat.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
