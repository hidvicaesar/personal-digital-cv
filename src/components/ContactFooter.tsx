import { type FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { profileData } from '../data/cvData';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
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

  const handleMailtoSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject =
      subject.trim() || `Kolaborasi / Kontak dari ${senderName.trim() || 'Pengunjung Digital CV'}`;
    const mailBody = [
      senderName.trim() ? `Halo ${profileData.brandName}, saya ${senderName.trim()}.` : `Halo ${profileData.brandName},`,
      '',
      message.trim() || 'Saya tertarik untuk berdiskusi lebih lanjut mengenai proyek atau peluang kolaborasi.',
    ].join('\n');

    const mailtoHref = `mailto:${profileData.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;
    window.location.href = mailtoHref;
  };

  const scrollToTop = () => {
    window.history.replaceState(null, '', '#home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative z-30 scroll-mt-16 border-t border-mist/10 bg-ink px-5 pb-12 pt-20 text-mist sm:px-8 sm:pt-28"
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

        {/* Action Row + Quick Mailto Form */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Direct Email Copy + Safe External Profiles */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="space-y-4">
              <p className="max-w-md text-base leading-relaxed text-mist/70">
                Terbuka untuk diskusi proyek rekayasa jaringan, otomasi NOC,
                pengembangan web modern, maupun peluang kolaborasi riset.
              </p>

              {/* Email Copy Box */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-mist/15 bg-ink-soft px-4 py-3 text-sm font-semibold text-paper sm:px-5">
                  <Mail className="h-4 w-4 shrink-0 text-ember" />
                  <span className="break-all sm:break-normal">{profileData.email}</span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff8a4c] via-ember to-ember-deep px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_10px_28px_rgba(255,90,31,0.28)] transition-all hover:brightness-110"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Email Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* External Professional Links */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-mist/15 bg-ink-soft p-5 transition-colors hover:border-ember/50 hover:bg-[#19191d]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-ember">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-paper">
                      LinkedIn
                    </p>
                    <p className="text-xs text-mist/50">/in/hidvicaesar</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-mist/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ember" />
              </a>

              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-mist/15 bg-ink-soft p-5 transition-colors hover:border-ember/50 hover:bg-[#19191d]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-ember">
                    <Github className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-paper">
                      GitHub
                    </p>
                    <p className="text-xs text-mist/50">@hidvicaesar</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-mist/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ember" />
              </a>
            </div>
          </div>

          {/* Right: Zero-Backend Quick Mailto Form */}
          <form
            onSubmit={handleMailtoSubmit}
            className="rounded-3xl border border-mist/15 bg-ink-soft p-6 sm:p-8 lg:col-span-6"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember">
                Quick Message (Mailto)
              </p>
              <span className="text-[11px] uppercase tracking-[0.14em] text-mist/45">
                Zero-Backend Direct Client
              </span>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-mist/65"
                  >
                    Nama Anda
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Nama / Instansi"
                    className="w-full rounded-xl border border-mist/15 bg-ink px-4 py-3 text-sm text-paper placeholder:text-mist/35 focus:border-ember focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-mist/65"
                  >
                    Subjek
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Kolaborasi / Peluang"
                    className="w-full rounded-xl border border-mist/15 bg-ink px-4 py-3 text-sm text-paper placeholder:text-mist/35 focus:border-ember focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-mist/65"
                >
                  Pesan Singkat
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tulis pesan singkat Anda untuk membuka aplikasi email..."
                  className="w-full resize-none rounded-xl border border-mist/15 bg-ink px-4 py-3 text-sm text-paper placeholder:text-mist/35 focus:border-ember focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-mist/15 bg-paper px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-paper-ink transition-all hover:border-ember hover:bg-ember hover:text-white"
              >
                <Send className="h-4 w-4" />
                <span>Open in Email Client</span>
              </button>
            </div>
          </form>
        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-mist/10 pt-8 text-xs uppercase tracking-[0.16em] text-mist/45 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="font-bold text-paper">{profileData.brandName}°</span>
            <span>—</span>
            <span>{profileData.fullName}</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">{profileData.location}</span>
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
