import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/cvData';
import TechText from './TechText';
import TextType from './TextType';
import Lanyard from './Lanyard';

const BRAND_GRADIENT: [string, string, string] = [
  '#ff9860',
  '#ff5a1f',
  '#c2410c',
];

const ROLE_TYPING_PHRASES = [
  'Telecommunication Engineer',
  'Network Engineer',
];

interface HeroProps {
  isRevealed?: boolean;
}

export function Hero({ isRevealed = true }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-transparent px-5 pb-8 pt-20 sm:px-8 sm:pb-10 sm:pt-24"
    >
      {/* Main Two-Column Hero Stage */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 py-4 lg:grid-cols-12 lg:gap-6">
        {/* LEFT COLUMN: Clean HELLO, I'M + Giant 2-Line TechText HIDVI/CAESAR + TextType Role */}
        <div className="flex flex-col lg:col-span-7">
          {/* Visually hidden semantic H1 for SEO & screen readers */}
          <h1 className="sr-only">
            Hello, I&apos;m {profileData.brandName} — {profileData.roleBadge}
          </h1>

          {/* 1. Clean Static "HELLO, I'M" (no TechText effect) */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="hero-heading pl-1.5 text-2xl font-black uppercase leading-none tracking-tight sm:pl-3 sm:text-4xl md:text-[2.6rem]"
          >
            HELLO, I&apos;M
          </motion.p>

          {/* 2. Giant 2-Line TechText: HIDVI / CAESAR */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="-mt-1 w-full"
          >
            <TechText
              text={'HIDVI\nCAESAR'}
              fontWeight={900}
              fontSize={165}
              lineHeight={0.84}
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={15}
              intro="none"
              introDuration={2}
              clickKick
              guides={false}
              fontFamily="Kanit, system-ui, sans-serif"
              letterSpacing={-0.04}
              accentColor="#ff5a1f"
              reach={200}
              softness={0.7}
              lineStyle="dashed"
              strokeWidth={1.6}
              speed={1}
              bounce={0.4}
              selection
              labels
              color="#ff5a1f"
              gradientColors={BRAND_GRADIENT}
              align="left"
              draggable
              sweep
              className="h-[175px] sm:h-[245px] md:h-[285px] lg:h-[315px]"
            />
          </motion.div>

          {/* 3. Typing Effect Role Subtitle: / TELECOMMUNICATION ENGINEER <-> / NETWORK ENGINEER */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-1 min-h-[2.2rem] pl-1.5 sm:min-h-[2.8rem] sm:pl-3"
          >
            <TextType
              text={ROLE_TYPING_PHRASES}
              typingSpeed={75}
              pauseDuration={1500}
              deletingSpeed={50}
              deleteMode="backspace"
              typeEffect="none"
              mistakes={0}
              cursorStyle="underscore"
              cursorGlide
              showCursor
              cursorColor="#ff5a1f"
              prefixColor="#ff5a1f"
              cursorBlinkDuration={0.5}
              cursorCharacter="_"
              prefix="/"
              className="text-lg font-extrabold uppercase tracking-tight sm:text-2xl md:text-[1.85rem]"
              textClassName="hero-heading"
            />
          </motion.div>

          {/* 4. Compact Bio Summary + Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.68, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-col items-start gap-5 pl-1.5 sm:mt-7 sm:pl-3"
          >
            <p className="max-w-lg text-sm leading-relaxed text-mist/70 sm:text-base">
              {profileData.headlineSub}
            </p>

            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#ff8a4c] via-ember to-ember-deep px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_12px_36px_rgba(255,90,31,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_42px_rgba(255,90,31,0.45)] sm:text-sm"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Interactive Hanging 3D Glossy Lanyard ID Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="relative flex w-full items-start justify-center lg:col-span-5 lg:-mt-20"
        >
          <div className="h-[490px] w-full max-w-[380px] sm:h-[530px] lg:h-[560px]">
            <Lanyard
              frontImage={profileData.avatarUrl}
              imageFit="cover"
              cardColor="#f7f5f0"
              orientation="portrait"
              finish="glossy"
              cornerRadius={0.3}
              size={0.62}
              anchor="center"
              strapLength={0.5}
              strapColor="#111111"
              strapWidth={0.65}
              metal="silver"
              gravity={1}
              damping={0.5}
              elasticity={0.5}
              breeze={0.5}
              interactive
              intro={isRevealed}
              badgeHandle="@hidvicaesar"
              badgeName="Hidvicaesar A. H."
              badgeRole="D4 TELECOM · POLINES"
              className="h-full"
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom Centered SCROLL TO EXPLORE + Telemetry Strip */}
      <div className="relative z-10 mx-auto mt-4 flex w-full max-w-7xl flex-col items-center gap-4">
        <a
          href="#about"
          className="group inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.24em] text-mist/60 transition-colors hover:text-paper"
        >
          <span>Scroll to explore</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-mist/15 bg-ink-soft transition-colors group-hover:border-ember group-hover:text-ember">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </span>
        </a>

        <div className="flex w-full flex-wrap items-center justify-between gap-2 border-t border-mist/10 pt-3.5 text-[11px] uppercase tracking-[0.2em] text-mist/45">
          <span>Politeknik Negeri Semarang · {profileData.location}</span>
          <span>01 — Home</span>
        </div>
      </div>
    </section>
  );
}
