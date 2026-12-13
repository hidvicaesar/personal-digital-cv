import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronRight, Loader2, X } from 'lucide-react';

export interface SlideCommitProps {
  label?: string;
  doneLabel?: string;
  errorLabel?: string;
  onConfirm?: () => void | Promise<unknown>;
  onDone?: () => void;
  onError?: (reason: unknown) => void;
  trackColor?: string;
  handleColor?: string;
  successColor?: string;
  dangerColor?: string;
  width?: number;
  height?: number;
  radius?: number;
  speed?: number;
  returnBounce?: number;
  landingDip?: number;
  holdMs?: number;
  outcome?: 'resolve' | 'reject';
  latency?: number;
  disabled?: boolean;
  className?: string;
}

type CommitPhase = 'idle' | 'dragging' | 'returning' | 'committing' | 'done' | 'error';

const HANDLE_INSET = 5;
const COMMIT_THRESHOLD = 0.8;

export default function SlideCommit({
  label = 'Slide to play',
  doneLabel = 'Ready!',
  errorLabel = 'Failed',
  onConfirm,
  onDone,
  onError,
  trackColor = '#141416',
  handleColor = '#ff5a1f',
  successColor = '#ff5a1f',
  dangerColor = '#e5484d',
  width = 280,
  height = 56,
  radius = 28,
  speed = 50,
  returnBounce = 0.38,
  landingDip = 0.026,
  holdMs = 1500,
  outcome = 'resolve',
  latency = 420,
  disabled = false,
  className = '',
}: SlideCommitProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const handleWrapRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);

  const [phase, setPhase] = useState<CommitPhase>('idle');
  const [inView, setInView] = useState(false);

  const handleSize = Math.max(36, height - HANDLE_INSET * 2);
  const maxTravelRef = useRef(Math.max(1, width - handleSize - HANDLE_INSET * 2));
  const trackWidthRef = useRef(width);

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startPos: 0,
    pos: 0,
  });

  const rafRef = useRef<number | null>(null);
  const timerRefs = useRef<number[]>([]);
  const mountedRef = useRef(true);

  const clearTimers = useCallback(() => {
    for (const id of timerRefs.current) {
      window.clearTimeout(id);
    }
    timerRefs.current = [];
  }, []);

  const cancelSpring = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  // Direct DOM visual update (0 React re-renders during drag & spring!)
  const paintPosition = useCallback(
    (pos: number, forceFullFill = false) => {
      const maxTravel = maxTravelRef.current;
      const trackW = trackWidthRef.current;
      const clamped = Math.max(0, Math.min(maxTravel, pos));
      const ratio = clamped / maxTravel;

      if (handleWrapRef.current) {
        handleWrapRef.current.style.transform = `translate3d(${clamped}px, 0, 0)`;
      }

      if (fillRef.current) {
        const fillScale = forceFullFill
          ? 1
          : Math.min(1, (clamped + handleSize + HANDLE_INSET * 2) / Math.max(1, trackW));
        fillRef.current.style.transform = `scaleX(${fillScale})`;
        fillRef.current.style.opacity = forceFullFill || clamped > 0.5 ? '1' : '0';
      }

      if (labelRef.current && !forceFullFill) {
        labelRef.current.style.opacity = String(Math.max(0, 1 - ratio * 1.45));
      }
    },
    [handleSize]
  );

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      cancelSpring();
      clearTimers();
    };
  }, [cancelSpring, clearTimers]);

  // Pause idle CSS animations automatically while offscreen to save mobile battery/GPU
  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Keep track responsive on narrow mobile screens (e.g. 360px)
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const sync = () => {
      const measured = el.getBoundingClientRect().width;
      if (measured > 0) {
        trackWidthRef.current = measured;
        maxTravelRef.current = Math.max(1, measured - handleSize - HANDLE_INSET * 2);
        if (dragRef.current.pos > maxTravelRef.current) {
          dragRef.current.pos = maxTravelRef.current;
        }
        paintPosition(dragRef.current.pos);
      }
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [handleSize, paintPosition, width]);

  const triggerLandingDip = useCallback(() => {
    if (landingDip <= 0 || !trackRef.current) return;
    trackRef.current.style.transform = `scale(${1 - landingDip})`;
    const t = window.setTimeout(() => {
      if (mountedRef.current && trackRef.current) {
        trackRef.current.style.transform = 'scale(1)';
      }
    }, 140);
    timerRefs.current.push(t);
  }, [landingDip]);

  const animateSpringTo = useCallback(
    (targetPos: number, bounce: number, onComplete?: () => void) => {
      cancelSpring();
      let pos = dragRef.current.pos;
      let vel = 0;
      const maxTravel = maxTravelRef.current;
      const stiffness = Math.max(120, speed * 5.2);
      const dampingRatio = Math.max(0.28, Math.min(0.95, 1 - bounce * 0.72));
      const damping = 2 * dampingRatio * Math.sqrt(stiffness);
      let last = performance.now();

      const tick = (now: number) => {
        const dt = Math.min(0.032, Math.max(0.004, (now - last) / 1000));
        last = now;

        const force = (targetPos - pos) * stiffness;
        const accel = force - vel * damping;
        vel += accel * dt;
        pos += vel * dt;

        if (pos < -4) {
          pos = -4;
          vel *= -0.3;
        }
        if (pos > maxTravel + 2) {
          pos = maxTravel + 2;
          vel *= -0.3;
        }

        dragRef.current.pos = Math.max(0, Math.min(maxTravel, pos));
        paintPosition(dragRef.current.pos);

        const settled = Math.abs(targetPos - pos) < 0.45 && Math.abs(vel) < 6;
        if (settled) {
          dragRef.current.pos = targetPos;
          paintPosition(targetPos);
          rafRef.current = null;
          onComplete?.();
          return;
        }

        rafRef.current = window.requestAnimationFrame(tick);
      };

      rafRef.current = window.requestAnimationFrame(tick);
    },
    [cancelSpring, paintPosition, speed]
  );

  const runCommit = useCallback(async () => {
    setPhase('committing');
    paintPosition(maxTravelRef.current, true);
    if (labelRef.current) labelRef.current.style.opacity = '1';
    triggerLandingDip();

    const delay = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(resolve, ms);
        timerRefs.current.push(id);
      });

    try {
      const tasks: Promise<unknown>[] = [];
      if (latency > 0) {
        tasks.push(delay(latency));
      }
      if (onConfirm) {
        tasks.push(Promise.resolve(onConfirm()));
      } else if (outcome === 'reject') {
        tasks.push(Promise.reject(new Error(errorLabel)));
      }

      await Promise.all(tasks);
      if (!mountedRef.current) return;

      setPhase('done');
      paintPosition(maxTravelRef.current, true);
      if (labelRef.current) labelRef.current.style.opacity = '1';
      triggerLandingDip();

      const doneTimer = window.setTimeout(() => {
        if (!mountedRef.current) return;
        onDone?.();
      }, Math.min(holdMs, 420));
      timerRefs.current.push(doneTimer);
    } catch (err) {
      if (!mountedRef.current) return;
      setPhase('error');
      paintPosition(maxTravelRef.current, true);
      if (labelRef.current) labelRef.current.style.opacity = '1';
      triggerLandingDip();
      onError?.(err);

      const resetTimer = window.setTimeout(() => {
        if (!mountedRef.current) return;
        setPhase('returning');
        animateSpringTo(0, returnBounce, () => {
          if (mountedRef.current) setPhase('idle');
        });
      }, Math.min(holdMs, 1400));
      timerRefs.current.push(resetTimer);
    }
  }, [
    animateSpringTo,
    errorLabel,
    holdMs,
    latency,
    onConfirm,
    onDone,
    onError,
    outcome,
    paintPosition,
    returnBounce,
    triggerLandingDip,
  ]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled || phase === 'committing' || phase === 'done' || phase === 'error') {
      return;
    }
    e.preventDefault();
    cancelSpring();
    e.currentTarget.setPointerCapture(e.pointerId);

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startPos: dragRef.current.pos,
      pos: dragRef.current.pos,
    };
    setPhase('dragging');
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current.active || dragRef.current.pointerId !== e.pointerId) {
      return;
    }
    const maxTravel = maxTravelRef.current;
    const delta = e.clientX - dragRef.current.startX;
    const nextPos = Math.max(0, Math.min(maxTravel, dragRef.current.startPos + delta));
    dragRef.current.pos = nextPos;
    paintPosition(nextPos);
  };

  const finishDrag = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current.active || dragRef.current.pointerId !== e.pointerId) {
      return;
    }
    dragRef.current.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const maxTravel = maxTravelRef.current;
    const ratio = dragRef.current.pos / maxTravel;
    if (ratio >= COMMIT_THRESHOLD) {
      animateSpringTo(maxTravel, 0.15, () => {
        if (mountedRef.current) {
          void runCommit();
        }
      });
    } else {
      setPhase('returning');
      animateSpringTo(0, returnBounce, () => {
        if (mountedRef.current) {
          triggerLandingDip();
          setPhase('idle');
        }
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || phase !== 'idle') return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      animateSpringTo(maxTravelRef.current, 0.12, () => {
        if (mountedRef.current) {
          void runCommit();
        }
      });
    }
  };

  const isIdle = phase === 'idle';
  const showIdleMotion = isIdle && inView && !disabled;
  const isSuccess = phase === 'done';
  const isError = phase === 'error';
  const isCommitting = phase === 'committing';

  const activeFillBg = isError
    ? dangerColor
    : isSuccess
      ? successColor
      : `linear-gradient(90deg, ${successColor}30 0%, ${successColor}99 100%)`;

  return (
    <div
      ref={trackRef}
      style={{
        width: `min(100%, ${width}px)`,
        height: `${height}px`,
        borderRadius: `${radius}px`,
        backgroundColor: trackColor,
        touchAction: 'pan-y',
      }}
      className={`relative select-none overflow-hidden border border-mist/15 shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-[transform,border-color] duration-150 ${
        phase === 'dragging'
          ? 'border-ember/55'
          : isSuccess
            ? 'border-ember/70'
            : 'hover:border-ember/40'
      } ${disabled ? 'cursor-not-allowed opacity-50' : ''} ${className}`}
    >
      {/* Dynamic Progress / Success Fill (GPU scaleX — zero layout reflow) */}
      <div
        ref={fillRef}
        aria-hidden="true"
        style={{
          borderRadius: `${radius}px`,
          background: activeFillBg,
          transformOrigin: 'left center',
          transform: 'scaleX(0)',
          opacity: 0,
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* GPU-composited Light Sheen Sweep (only active when idle & in viewport) */}
      {showIdleMotion && (
        <div
          aria-hidden="true"
          className="slide-commit-sheen pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
      )}

      {/* Center Label + Pulsing Chevrons Invitation */}
      <div
        ref={labelRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center pl-9 pr-5"
      >
        {isSuccess ? (
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-white">
            <Check className="h-4 w-4" />
            <span>{doneLabel}</span>
          </span>
        ) : isError ? (
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-white">
            <X className="h-4 w-4" />
            <span>{errorLabel}</span>
          </span>
        ) : isCommitting ? (
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-paper">
            <Loader2 className="h-4 w-4 animate-spin text-ember" />
            <span>Starting...</span>
          </span>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-paper/85">
              {label}
            </span>
            <span aria-hidden="true" className="inline-flex items-center -space-x-1.5 text-ember">
              <ChevronRight
                className={`h-3.5 w-3.5 ${showIdleMotion ? 'slide-commit-chevron' : 'opacity-60'}`}
                style={showIdleMotion ? { animationDelay: '0ms' } : undefined}
              />
              <ChevronRight
                className={`h-3.5 w-3.5 ${showIdleMotion ? 'slide-commit-chevron' : 'opacity-40'}`}
                style={showIdleMotion ? { animationDelay: '180ms' } : undefined}
              />
              <ChevronRight
                className={`h-3.5 w-3.5 ${showIdleMotion ? 'slide-commit-chevron' : 'opacity-25'}`}
                style={showIdleMotion ? { animationDelay: '360ms' } : undefined}
              />
            </span>
          </div>
        )}
      </div>

      {/* Draggable Handle */}
      {!isSuccess && !isError && (
        <div
          ref={handleWrapRef}
          style={{
            top: `${HANDLE_INSET}px`,
            left: `${HANDLE_INSET}px`,
            width: `${handleSize}px`,
            height: `${handleSize}px`,
            transform: 'translate3d(0, 0, 0)',
          }}
          className="absolute z-10 will-change-transform"
        >
          {/* Subtle Ember Pulse Halo (only when idle & in viewport) */}
          {showIdleMotion && (
            <span
              aria-hidden="true"
              className="slide-commit-ring pointer-events-none absolute inset-0 rounded-full border border-ember/65"
            />
          )}

          <button
            type="button"
            disabled={disabled}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onKeyDown={handleKeyDown}
            aria-label={`${label}. Geser ke kanan atau tekan Enter untuk memulai game.`}
            style={{
              backgroundColor: handleColor,
              touchAction: 'none',
            }}
            className={`flex h-full w-full items-center justify-center rounded-full text-white shadow-[0_6px_16px_rgba(255,90,31,0.4)] outline-none focus-visible:ring-2 focus-visible:ring-paper ${
              showIdleMotion ? 'slide-commit-nudge cursor-grab' : ''
            } ${phase === 'dragging' ? 'cursor-grabbing scale-[1.03]' : ''}`}
          >
            {isCommitting ? (
              <Loader2 className="h-4 w-4 animate-spin text-white" />
            ) : (
              <ArrowRight className="h-4 w-4 stroke-[2.6] text-white" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
