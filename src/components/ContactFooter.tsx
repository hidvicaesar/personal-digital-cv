import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from 'lucide-react';
import { profileData } from '../data/cvData';
import { TRexGame } from './TRexGame';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profileData.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2600);
  };

  const scrollToTop = () => {
    window.history.replaceState(null, '', '#home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const contactChannels = [
    {
      label: 'Email',
      href: `mailto:${profileData.email}`,
      description: 'Terbuka untuk diskusi proyek, kolaborasi, atau peluang kerja.',
      icon: Mail,
      external: false,
    },
    {
      label: 'Instagram',
      href: profileData.instagramUrl,
      description: 'Aktivitas harian, dokumentasi kegiatan, dan update personal.',
      icon: Instagram,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: profileData.linkedinUrl,
      description: 'Pelajari lebih lanjut profil profesional, pengalaman, dan karier saya.',
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      href: profileData.githubUrl,
      description: 'Lihat repositori proyek publik, kode sumber, dan eksperimen teknis.',
      icon: Github,
      external: true,
    },
  ];

  return (
    <footer
      id="contact"
      className="relative z-10 scroll-mt-16 border-t border-mist/10 bg-transparent px-5 pb-12 pt-20 text-mist sm:px-8 sm:pt-28"
    >
      {/* Copy Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-emerald-400/35 bg-ink-soft px-5 py-3 text-sm font-bold text-paper shadow-[0_18px_45px_rgba(0,0,0,0.75)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span>Email Copied!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl">
        {/* Eyebrow */}
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-ember">
          07 — Initiate Connection
        </p>

        {/* Giant Editorial CTA Typography */}
        <a
          href={`mailto:${profileData.email}`}
          className="group block border-b border-mist/10 pb-10 transition-opacity"
        >
          <h2 className="text-[clamp(2.25rem,9vw,8.5rem)] font-black uppercase leading-[0.88] tracking-[-0.04em]">
            <span className="hero-heading block transition-opacity duration-300 group-hover:opacity-90">
              LET&apos;S BUILD
            </span>
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="heading-ember">SOMETHING</span>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-ember/40 bg-ember/15 text-ember transition-all duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:bg-ember group-hover:text-white sm:h-20 sm:w-20 md:h-24 md:w-24">
                <ArrowUpRight className="h-7 w-7 sm:h-10 sm:w-10 md:h-12 md:w-12" />
              </span>
            </span>
          </h2>
        </a>

        {/* Clean Intro + Quick Copy Email Strip */}
        <div className="relative overflow-hidden py-12 sm:py-16">
          <div className="relative z-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <p className="max-w-xl text-base leading-relaxed text-mist/75 sm:text-lg">
              Terhubung melalui berbagai platform untuk kolaborasi proyek,
              diskusi teknis, pertanyaan, atau sekadar menyapa.
            </p>

            {/* Compact Copy Email Action */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-mist/15 bg-ink-soft px-4 py-2.5 text-sm font-medium text-paper">
                <Mail className="h-4 w-4 shrink-0 text-ember" />
                <span className="break-all sm:break-normal">
                  {profileData.email}
                </span>
              </span>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff8a4c] via-ember to-ember-deep px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_10px_28px_rgba(255,90,31,0.28)] transition-all hover:brightness-110"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 4-Column Minimal Platform Links (Email, Instagram, LinkedIn, GitHub) */}
          <div className="relative z-10 mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {contactChannels.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="group flex items-start gap-4 rounded-2xl border border-transparent p-4 transition-all duration-200 hover:border-mist/15 hover:bg-ink-soft/80"
                >
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-mist/10 bg-ink-soft text-paper transition-colors duration-200 group-hover:border-ember/40 group-hover:text-ember">
                    <Icon className="h-5 w-5" />
                  </span>

                  <div className="min-w-0 space-y-1">
                    <div className="inline-flex items-center gap-1 text-base font-bold tracking-wide text-ember transition-colors group-hover:text-[#ff8a4c]">
                      <span>{channel.label}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="text-xs leading-relaxed text-mist/60 sm:text-sm">
                      {channel.description}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* On-Demand T-Rex Runner Mini-Game (Below Contact, Before Footer) */}
        <TRexGame />

        {/* Footer Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-mist/10 pt-8 text-xs uppercase tracking-[0.16em] text-mist/45 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="font-bold text-paper">
              Copyright © 2026 by {profileData.brandName}
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Semua hak dilindungi</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-mist/15 bg-ink-soft px-4 py-2 font-bold text-mist/75 transition-colors hover:border-ember hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-ember transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
