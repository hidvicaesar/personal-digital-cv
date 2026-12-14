import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export interface CircularTextProps {
  text: string;
  onHover?: 'speedUp' | 'slowDown' | 'pause' | 'goBonkers' | null;
  direction?: 'clockwise' | 'counterclockwise';
  spinDuration?: number;
  size?: number;
  fontSize?: number;
  draggable?: boolean;
  hoverTilt?: number;
  className?: string;
  tilt?: number;
  fontWeight?: number | string;
  letterSpacing?: number;
  startAngle?: number;
  repeat?: number;
  fill?: boolean;
  ring?: boolean;
  children?: ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
}

export default function CircularText({
  text,
  onHover = 'speedUp',
  direction = 'clockwise',
  spinDuration = 20,
  size = 144,
  fontSize = 13,
  draggable = true,
  hoverTilt = 20,
  className = '',
  tilt = 0,
  fontWeight = 900,
  letterSpacing = 0,
  startAngle = 0,
  repeat = 1,
  fill = true,
  ring = false,
  children,
  onClick,
  ariaLabel,
}: CircularTextProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tiltLayerRef = useRef<HTMLDivElement | null>(null);
  const spinnerRef = useRef<HTMLDivElement | null>(null);

  const [inView, setInView] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const stateRef = useRef({
    angle: 0,
    angularVel: 0,
    dragging: false,
    pointerDown: false,
    pointerId: -1,
    lastPointerAngle: 0,
    movedPx: 0,
    startX: 0,
    startY: 0,
    hovered: false,
    tiltX: 0,
    tiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
  });

  const letters = useMemo(() => {
    const safeRepeat = Math.max(1, Math.round(repeat));
    const repeated = Array.from({ length: safeRepeat }, () => text).join('');
    return Array.from(repeated);
  }, [repeat, text]);

  const radius = Math.max(24, size / 2 - fontSize * 0.95);

  // Pause RAF when offscreen so mobile battery/CPU stays idle once scrolled past Hero
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // GPU-only RAF loop for rotation, speedUp hover, drag inertia, and hoverTilt
  useEffect(() => {
    if (!inView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const s = stateRef.current;
      const dirSign = direction === 'counterclockwise' ? -1 : 1;
      const baseDegPerSec =
        spinDuration > 0 && !prefersReduced ? (360 / spinDuration) * dirSign : 0;

      let hoverMultiplier = 1;
      if (s.hovered) {
        if (onHover === 'speedUp') hoverMultiplier = 3.2;
        else if (onHover === 'slowDown') hoverMultiplier = 0.32;
        else if (onHover === 'pause') hoverMultiplier = 0;
        else if (onHover === 'goBonkers') hoverMultiplier = 6.5;
      }

      if (!s.dragging) {
        const targetVel = baseDegPerSec * hoverMultiplier;
        s.angularVel += (targetVel - s.angularVel) * Math.min(1, dt * 6);
        s.angle = (s.angle + s.angularVel * dt) % 360;
      }

      // Smooth 3D tilt interpolation
      s.tiltX += (s.targetTiltX - s.tiltX) * Math.min(1, dt * 10);
      s.tiltY += (s.targetTiltY - s.tiltY) * Math.min(1, dt * 10);

      if (spinnerRef.current) {
        spinnerRef.current.style.transform = `rotate3d(0, 0, 1, ${s.angle.toFixed(2)}deg)`;
      }

      if (tiltLayerRef.current) {
        const totalScale = s.hovered && onHover === 'goBonkers' ? 0.92 : s.hovered ? 1.05 : 1;
        tiltLayerRef.current.style.transform = `perspective(600px) rotateX(${(
          tilt + s.tiltX
        ).toFixed(2)}deg) rotateY(${s.tiltY.toFixed(2)}deg) scale(${totalScale})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [direction, inView, onHover, spinDuration, tilt]);

  const getPointerAngle = (clientX: number, clientY: number): number => {
    const el = containerRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
  };

  const handlePointerEnter = () => {
    stateRef.current.hovered = true;
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    const s = stateRef.current;
    s.hovered = false;
    s.targetTiltX = 0;
    s.targetTiltY = 0;
    setIsHovered(false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.pointerDown = true;
    s.dragging = false;
    s.movedPx = 0;
    s.startX = e.clientX;
    s.startY = e.clientY;
    s.pointerId = e.pointerId;
    s.lastPointerAngle = getPointerAngle(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;

    if (hoverTilt > 0 && containerRef.current && e.pointerType === 'mouse') {
      const rect = containerRef.current.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      s.targetTiltX = -ny * hoverTilt;
      s.targetTiltY = nx * hoverTilt;
    }

    if (!draggable || !s.pointerDown || s.pointerId !== e.pointerId) return;

    const dx = e.clientX - s.startX;
    const dy = e.clientY - s.startY;
    const dist = Math.hypot(dx, dy);
    s.movedPx = Math.max(s.movedPx, dist);

    if (!s.dragging && dist > 6) {
      s.dragging = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture isn't supported
      }
      s.lastPointerAngle = getPointerAngle(e.clientX, e.clientY);
      return;
    }

    if (!s.dragging) return;

    const currentAngle = getPointerAngle(e.clientX, e.clientY);
    let delta = currentAngle - s.lastPointerAngle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    s.angle += delta;
    s.angularVel = delta * 45;
    s.lastPointerAngle = currentAngle;
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.pointerDown || s.pointerId !== e.pointerId) return;

    const wasClick = s.movedPx < 8;
    s.pointerDown = false;
    s.dragging = false;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    // Trigger click navigation when user tapped/clicked without dragging
    if (wasClick && onClick) {
      onClick();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onClick) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  const charCount = Math.max(1, letters.length);
  const stepAngle = fill
    ? 360 / charCount
    : Math.max(10, ((fontSize * 0.72 + letterSpacing) / radius) * (180 / Math.PI));

  return (
    <div
      ref={containerRef}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel ?? text}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={() => {
        stateRef.current.pointerDown = false;
        stateRef.current.dragging = false;
      }}
      onKeyDown={handleKeyDown}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        touchAction: draggable ? 'pan-y' : 'manipulation',
      }}
      className={`group relative inline-flex select-none items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ember ${
        onClick ? 'cursor-pointer' : draggable ? 'cursor-grab active:cursor-grabbing' : ''
      } ${className}`}
    >
      {/* Zero-filter Ambient Ember Glow Behind Circle */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.22)_0%,transparent_70%)] transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-55'
        }`}
      />

      {/* 3D Tilt Wrapper */}
      <div
        ref={tiltLayerRef}
        className="relative flex h-full w-full items-center justify-center rounded-full will-change-transform"
      >
        {ring && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-1 rounded-full border border-ember/30"
          />
        )}

        {/* Spinning Circular Text Ring */}
        <div
          ref={spinnerRef}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          {letters.map((char, index) => {
            const angle = startAngle + index * stepAngle;
            const isStar = char === '*' || char === '•' || char === '·';
            return (
              <span
                key={`${index}-${char}`}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  fontSize: `${fontSize}px`,
                  fontWeight,
                  lineHeight: 1,
                  letterSpacing: `${letterSpacing}px`,
                  transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radius}px)`,
                }}
                className={`uppercase transition-colors duration-200 ${
                  isStar
                    ? 'text-ember'
                    : isHovered
                      ? 'text-white'
                      : 'text-paper/90'
                }`}
              >
                {char === '*' ? '✦' : char}
              </span>
            );
          })}
        </div>

        {/* Center Slot (e.g., Pixel T-Rex Sprite) */}
        {children && (
          <div className="pointer-events-none relative z-10 flex items-center justify-center rounded-full bg-ink-soft/85 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_22px_rgba(0,0,0,0.55)] ring-1 ring-mist/15 transition-transform duration-200 group-hover:scale-105 group-hover:ring-ember/50">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
