import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Award,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { certificatesList } from '../data/cvData';
import type { CertificateItem } from '../types/cv';

function CertificatePreviewFrame({
  cert,
  onClick,
}: {
  cert: CertificateItem;
  onClick?: () => void;
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`group/frame relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-mist/15 bg-[#09090b] ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      {/* Graceful Emblem Fallback while image is loading or not uploaded yet */}
      {(!imageLoaded || imageFailed) && (
        <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#19191d] via-ink to-[#1c100b] p-6 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,90,31,0.35) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />
          <span
            aria-hidden="true"
            className="absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-ember/70"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-ember/70"
          />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff8a4c] via-ember to-ember-deep text-white shadow-[0_10px_28px_rgba(255,90,31,0.35)]">
            <Award className="h-7 w-7" />
          </span>
          <p className="relative mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-ember">
            {cert.badgeLabel}
          </p>
          <p className="relative mt-1 text-xs font-medium text-mist/55">
            {cert.category}
          </p>
        </div>
      )}

      {/* Real Certificate Image */}
      {!imageFailed && (
        <img
          src={cert.imageUrl}
          alt={`Sertifikat ${cert.title}`}
          loading="lazy"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageFailed(true)}
          className={`absolute inset-0 h-full w-full object-contain p-1.5 transition-all duration-500 ${
            onClick ? 'group-hover/frame:scale-[1.03]' : ''
          } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

      {/* Subtle hover zoom cue */}
      {onClick && (
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-mist/15 bg-ink/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-paper opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover/frame:opacity-100">
          <Maximize2 className="h-3 w-3 text-ember" />
          <span>Preview</span>
        </span>
      )}
    </div>
  );
}

interface CertificatesArchiveProps {
  onSelectCertificate: (cert: CertificateItem) => void;
  isModalOpen: boolean;
}

export function CertificatesArchive({
  onSelectCertificate,
  isModalOpen,
}: CertificatesArchiveProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);

  const total = certificatesList.length;
  const activeCert = certificatesList[activeIndex];
  const isPaused = isHoverPaused || isFocusPaused || isModalOpen;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const paddedTotal = String(total).padStart(2, '0');

  return (
    <section
      id="certificates"
      className="relative z-30 -mt-12 scroll-mt-16 rounded-t-[40px] bg-ink px-5 pb-28 pt-20 text-mist shadow-[0_-24px_70px_rgba(0,0,0,0.7)] sm:px-8 sm:pb-36 sm:pt-28 md:rounded-t-[60px]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-mist/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-ember">
              06 — Validated Credentials &amp; Honors
            </p>
            <h2 className="hero-heading text-[2.5rem] font-black uppercase leading-[0.94] tracking-tight sm:text-7xl md:text-8xl">
              Certificates <span className="heading-ember">Archive</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-mist/55">
            {isPaused ? (
              <>
                <Pause className="h-3.5 w-3.5 text-ember" />
                <span>Auto-Cycle Paused</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-emerald-400" />
                <span>Auto-Cycle Active (4s)</span>
              </>
            )}
          </div>
        </div>

        {/* Split-Screen Interactive Archive */}
        <div
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          onFocusCapture={() => setIsFocusPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsFocusPaused(false);
            }
          }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10"
        >
          {/* Left Column (~40%): Clean Image-First Preview Card */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative overflow-hidden rounded-[28px] border border-mist/15 bg-ink-soft p-5 shadow-[0_24px_65px_rgba(0,0,0,0.65)] sm:rounded-[32px] sm:p-6">
              {/* Top Row: Counter + Year */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-baseline gap-1.5 font-black tracking-tight">
                  <span className="text-2xl text-ember sm:text-3xl">
                    {activeCert.number}
                  </span>
                  <span className="text-sm text-mist/40">/ {paddedTotal}</span>
                </div>

                <span className="rounded-full border border-mist/15 bg-ink px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-paper">
                  {activeCert.year}
                </span>
              </div>

              {/* Blur-to-Sharp Certificate Image + Minimal Caption */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCert.id}
                  initial={{ opacity: 0, filter: 'blur(8px)', scale: 0.98 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                  exit={{ opacity: 0, filter: 'blur(6px)', scale: 1.01 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <CertificatePreviewFrame
                    cert={activeCert}
                    onClick={() => onSelectCertificate(activeCert)}
                  />

                  <div className="space-y-1 px-0.5">
                    <h3 className="line-clamp-2 text-lg font-extrabold uppercase leading-snug tracking-tight text-paper sm:text-xl">
                      {activeCert.title}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ember">
                      {activeCert.issuer}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Progress Line + Compact Action */}
              <div className="mt-5 space-y-3.5 border-t border-mist/10 pt-4">
                <div className="h-1 w-full overflow-hidden rounded-full bg-mist/10">
                  <motion.div
                    key={`${activeCert.id}-${isPaused ? 'paused' : 'play'}`}
                    initial={{ scaleX: isPaused ? 1 : 0 }}
                    animate={{ scaleX: 1 }}
                    transition={
                      isPaused
                        ? { duration: 0.15 }
                        : { duration: 4, ease: 'linear' }
                    }
                    className="h-full origin-left bg-gradient-to-r from-[#ff8a4c] to-ember"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCertificate(activeCert)}
                  className="group inline-flex w-full items-center justify-between rounded-full border border-mist/15 bg-ink px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-paper transition-colors hover:border-ember hover:bg-ember hover:text-white"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column (~60%): Interactive Archive List */}
          <div className="divide-y divide-mist/10 border-y border-mist/10 lg:col-span-7">
            {certificatesList.map((cert, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={cert.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => {
                    setActiveIndex(index);
                    onSelectCertificate(cert);
                  }}
                  className={`group flex w-full items-start justify-between gap-4 px-4 py-6 text-left transition-all duration-300 sm:items-center sm:px-6 sm:py-7 ${
                    isActive
                      ? 'bg-ink-soft/90'
                      : 'bg-transparent hover:bg-ink-soft/50'
                  }`}
                >
                  <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                    <span
                      className={`text-2xl font-black tracking-tight transition-colors duration-300 sm:text-3xl ${
                        isActive
                          ? 'text-ember'
                          : 'text-mist/25 group-hover:text-mist/60'
                      }`}
                    >
                      {cert.number}
                    </span>

                    <div>
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-mist/50">
                          {cert.issuer}
                        </span>
                        <span className="text-mist/25">•</span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ember/90">
                          {cert.year}
                        </span>
                      </div>

                      <h3
                        className={`text-lg font-extrabold leading-snug tracking-tight transition-colors duration-300 sm:text-2xl ${
                          isActive
                            ? 'text-paper'
                            : 'text-mist/75 group-hover:text-paper'
                        }`}
                      >
                        {cert.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? 'border-ember bg-ember text-white'
                        : 'border-mist/15 bg-ink text-mist/45 group-hover:border-mist/40 group-hover:text-paper'
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

interface CertificateDetailModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateDetailModal({
  certificate,
  onClose,
}: CertificateDetailModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[30px] border border-mist/15 bg-ink-soft p-6 text-mist shadow-[0_32px_90px_rgba(0,0,0,0.85)] sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate details"
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-mist/15 bg-ink text-mist/75 transition-colors hover:border-ember hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="pr-12">
              <div className="mb-3 inline-flex items-center rounded-full border border-ember/35 bg-ember/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#ff9866]">
                <span>
                  {certificate.number} · {certificate.badgeLabel}
                </span>
              </div>

              <h3
                id="certificate-modal-title"
                className="text-2xl font-black uppercase leading-tight tracking-tight text-paper sm:text-3xl"
              >
                {certificate.title}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-mist/70">
                <span className="font-semibold text-ember">
                  {certificate.issuer}
                </span>
                <span className="text-mist/25">•</span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-mist/60">
                  {certificate.year}
                </span>
                <span className="rounded-full border border-mist/15 bg-ink px-3 py-0.5 text-[11px] uppercase tracking-[0.14em] text-mist/75">
                  {certificate.category}
                </span>
              </div>
            </div>

            {/* Full Certificate Visual in Modal */}
            <div className="mt-6">
              <CertificatePreviewFrame key={certificate.id} cert={certificate} />
            </div>

            <p className="mt-6 rounded-2xl border border-mist/10 bg-ink p-5 text-sm leading-relaxed text-mist/80 sm:text-base">
              {certificate.summary}
            </p>

            <div className="mt-6">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-ember">
                Validated Competencies
              </p>
              <ul className="space-y-2.5">
                {certificate.competencies.map((comp) => (
                  <li
                    key={comp}
                    className="flex items-center gap-3 rounded-xl border border-mist/10 bg-ink/70 px-4 py-3 text-sm font-medium text-paper"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                    <span>{comp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-mist/10 pt-5 text-xs text-mist/55">
              <span>{certificate.credentialNote}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
