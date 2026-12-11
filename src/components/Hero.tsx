import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/cvData';

interface HeroProps {
  isRevealed?: boolean;
}

export function Hero({ isRevealed = true }: HeroProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const brandChars = Array.from(profileData.brandName);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-ink px-5 pb-10 pt-24 sm:px-8 sm:pb-12 sm:pt-28"
    >
      {/* Subtle Ambient Ember Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[320px] w-[320px] max-w-[90vw] rounded-full bg-ember/10 blur-[130px] sm:h-[420px] sm:w-[420px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 h-[260px] w-[260px] max-w-[85vw] rounded-full bg-mist/5 blur-[120px] sm:h-[320px] sm:w-[320px]"
      />

      {/* Center Balanced Kinetic Stage */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-7xl flex-col justify-center py-8 sm:py-12">
        <h1 className="select-none text-[clamp(2.5rem,9.5vw,9.25rem)] font-black uppercase leading-[0.9] tracking-[-0.03em]">
          {/* Line 1: Masked slide-up reveal for "Hi, i'm" */}
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: '110%', opacity: 0 }}
              animate={
                isRevealed ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }
              }
              transition={{
                duration: 0.72,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="hero-heading block pr-2 will-change-transform"
            >
              Hi, i&apos;m
            </motion.span>
          </span>

          {/* Line 2: Staggered character-by-character reveal for brandName + slide-in roleBadge */}
          <span className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <span
              aria-label={profileData.brandName}
              className="inline-flex flex-wrap pr-2 sm:pr-4"
            >
              {brandChars.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ y: 44, opacity: 0, filter: 'blur(8px)' }}
                  animate={
                    isRevealed
                      ? { y: 0, opacity: 1, filter: 'blur(0px)' }
                      : { y: 44, opacity: 0, filter: 'blur(8px)' }
                  }
                  transition={{
                    duration: 0.52,
                    delay: 0.34 + idx * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -6,
                    transition: { duration: 0.18, ease: 'easeOut' },
                  }}
                  className="heading-ember inline-block pr-[0.05em] -mr-[0.05em] tracking-normal will-change-transform"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </span>

            <motion.span
              initial={{ x: -24, opacity: 0, filter: 'blur(6px)' }}
              animate={
                isRevealed
                  ? { x: 0, opacity: 1, filter: 'blur(0px)' }
                  : { x: -24, opacity: 0, filter: 'blur(6px)' }
              }
              transition={{
                duration: 0.65,
                delay: 0.38 + brandChars.length * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-flex items-baseline gap-2 pr-1 text-[clamp(1.35rem,3.2vw,3rem)] font-bold tracking-tight will-change-transform"
            >
              <span className="text-ember">/</span>
              <span className="hero-heading">{profileData.roleBadge}</span>
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [1, 0, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.05,
                  ease: 'easeInOut',
                }}
                className="inline-block h-[0.75em] w-[3px] translate-y-[0.06em] bg-ember"
              />
            </motion.span>
          </span>
        </h1>

        {/* Balanced Profile Card + CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
          transition={{ duration: 0.75, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 items-center gap-6 sm:mt-16 lg:grid-cols-12"
        >
          {/* Profile Identity Card with Geometric Avatar Fallback */}
          <div className="flex flex-col gap-5 rounded-3xl border border-mist/10 bg-ink-soft/90 p-5 backdrop-blur-md sm:flex-row sm:items-center sm:p-6 lg:col-span-8">
            {/* Framed Profile Photo / Geometric Initials Fallback */}
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-ember/35 bg-ink shadow-[0_0_30px_rgba(255,90,31,0.12)] sm:h-28 sm:w-28">
              {(!imageLoaded || imageFailed) && (
                <div
                  className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1b1a1d] via-ink to-[#21130d]"
                  aria-label={`${profileData.fullName} monogram ${profileData.initials}`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(215,226,234,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(215,226,234,0.15) 1px, transparent 1px)',
                      backgroundSize: '14px 14px',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -right-5 -top-5 h-16 w-16 rounded-full border border-ember/40"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-6 -left-6 h-16 w-16 rounded-full border border-mist/20"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-2 top-2 h-2.5 w-2.5 border-l-2 border-t-2 border-ember"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 right-2 h-2.5 w-2.5 border-b-2 border-r-2 border-ember"
                  />
                  <span className="heading-ember relative text-4xl font-black tracking-tighter">
                    {profileData.initials}
                  </span>
                  <span className="relative mt-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-mist/60">
                    RF · NET
                  </span>
                </div>
              )}

              {!imageFailed && (
                <img
                  src={profileData.avatarUrl}
                  alt={`Foto profil ${profileData.fullName}`}
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageFailed(true)}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                />
              )}
            </div>

            {/* Role Summary */}
            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base font-bold tracking-wide text-paper sm:text-lg">
                  {profileData.fullName}
                </span>
                <span className="rounded-md bg-mist/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-mist/80">
                  D4 Telecom
                </span>
              </div>
              <p className="text-sm leading-relaxed text-mist/75 sm:text-base">
                {profileData.headlineSub}
              </p>
            </div>
          </div>

          {/* Right CTA & Scroll Indicator */}
          <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-4 lg:flex-col lg:items-end lg:justify-center lg:gap-5">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#ff8a4c] via-ember to-ember-deep px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white shadow-[0_12px_36px_rgba(255,90,31,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_42px_rgba(255,90,31,0.45)]"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#about"
              className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-mist/55 transition-colors hover:text-paper"
            >
              <span>Scroll to explore</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-mist/15 bg-ink-soft transition-colors group-hover:border-ember group-hover:text-ember">
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
              </span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom subtle telemetry line */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 border-t border-mist/10 pt-4 text-[11px] uppercase tracking-[0.2em] text-mist/45">
        <span>Politeknik Negeri Semarang · {profileData.location}</span>
        <span className="hidden md:inline">Networking · Wireless RF · NOC · AIoT · Web</span>
        <span>01 — Home</span>
      </div>
    </section>
  );
}
