import { useEffect, useRef, useState } from 'react';

export interface LanyardProps {
  frontImage?: string;
  backImage?: string;
  strapImage?: string;
  imageFit?: 'cover' | 'contain';
  cardColor?: string;
  orientation?: 'portrait' | 'landscape';
  finish?: 'glossy' | 'matte';
  cornerRadius?: number;
  size?: number;
  anchor?: 'left' | 'center' | 'right';
  strapLength?: number;
  strapColor?: string;
  strapWidth?: number;
  metal?: 'silver' | 'gold' | 'black';
  gravity?: number;
  damping?: number;
  elasticity?: number;
  breeze?: number;
  interactive?: boolean;
  intro?: boolean;
  badgeHandle?: string;
  badgeName?: string;
  badgeRole?: string;
  className?: string;
}

interface RopeNode {
  x: number;
  y: number;
  px: number;
  py: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export default function Lanyard({
  frontImage = '/images/profile.webp',
  backImage,
  imageFit = 'cover',
  cardColor = '#f7f5f0',
  orientation = 'portrait',
  finish = 'glossy',
  cornerRadius = 0.3,
  size = 0.6,
  anchor = 'center',
  strapLength = 0.5,
  strapColor = '#111111',
  strapWidth = 0.65,
  metal = 'silver',
  gravity = 1,
  damping = 0.5,
  elasticity = 0.5,
  breeze = 0.5,
  interactive = true,
  intro = true,
  badgeHandle = '@hidvicaesar',
  badgeName = 'Hidvicaesar A. H.',
  badgeRole = 'D4 TELECOM · POLINES',
  className = '',
}: LanyardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const strapBackPathRef = useRef<SVGPathElement>(null);
  const strapFrontPathRef = useRef<SVGPathElement>(null);
  const strapStitchPathRef = useRef<SVGPathElement>(null);
  const claspGroupRef = useRef<SVGGElement>(null);
  const cardMotionRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const [frontFailed, setFrontFailed] = useState(false);
  const [backFailed, setBackFailed] = useState(false);

  // Card physical pixel dimensions derived cleanly from size & orientation
  const cardW = orientation === 'portrait' ? Math.round(370 * size) : Math.round(480 * size);
  const cardH = orientation === 'portrait' ? Math.round(510 * size) : Math.round(330 * size);
  const radiusPx = Math.round(cornerRadius * 52);
  const strapPx = Math.max(12, Math.round(strapWidth * 28));

  const metalPalette =
    metal === 'gold'
      ? { light: '#fde68a', mid: '#d97706', dark: '#78350f' }
      : metal === 'black'
        ? { light: '#52525b', mid: '#27272a', dark: '#09090b' }
        : { light: '#f4f4f5', mid: '#a1a1aa', dark: '#3f3f46' };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let boxW = container.clientWidth || 340;
    let boxH = container.clientHeight || 520;

    const getAnchorX = () =>
      anchor === 'left'
        ? boxW * 0.28
        : anchor === 'right'
          ? boxW * 0.72
          : boxW * 0.5;

    const SEGMENTS = 8;
    const getRestLen = () => {
      const maxSafeDrop = Math.max(boxH - cardH - 58, 64);
      const targetDrop = clamp(boxH * (0.16 + strapLength * 0.22), 64, maxSafeDrop);
      return targetDrop / SEGMENTS;
    };

    const nodes: RopeNode[] = [];
    const initRope = (withIntroSwing: boolean) => {
      nodes.length = 0;
      const ax = getAnchorX();
      const segLen = getRestLen();
      const startSwing = withIntroSwing && !prefersReducedMotion ? 75 : 0;
      const startLift = withIntroSwing && !prefersReducedMotion ? 0.45 : 1;

      for (let i = 0; i <= SEGMENTS; i++) {
        const frac = i / SEGMENTS;
        const x = ax + startSwing * frac * frac;
        const y = i * segLen * startLift;
        nodes.push({
          x,
          y,
          px: x - (withIntroSwing ? 2.4 * frac : 0),
          py: y - (withIntroSwing ? 4.5 * frac : 0),
        });
      }
    };

    initRope(intro);

    // 3D rotation & spin state for realistic glossy card tilt/flip
    let rotZ = intro && !prefersReducedMotion ? -16 : 0;
    let rotZVel = 0;
    let rotY = intro && !prefersReducedMotion ? 22 : 0;
    let rotYVel = 0;
    let rotX = 0;
    let rotXVel = 0;

    // Pointer interaction state
    let isDragging = false;
    let pointerX = getAnchorX();
    let pointerY = getRestLen() * SEGMENTS;
    let grabOffsetX = 0;
    let grabOffsetY = 0;
    let dragStartClientX = 0;
    let dragStartClientY = 0;
    let dragMoved = false;
    let lastDragX = 0;

    const resizeObserver = new ResizeObserver(() => {
      const prevAnchorX = getAnchorX();
      boxW = container.clientWidth || 340;
      boxH = container.clientHeight || 520;
      const nextAnchorX = getAnchorX();
      const shiftX = nextAnchorX - prevAnchorX;
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].x += shiftX;
        nodes[i].px += shiftX;
      }
    });
    resizeObserver.observe(container);

    const cardEl = cardMotionRef.current;

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive || !cardEl) return;
      const rect = container.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      const tip = nodes[SEGMENTS];

      isDragging = true;
      dragMoved = false;
      dragStartClientX = e.clientX;
      dragStartClientY = e.clientY;
      grabOffsetX = localX - tip.x;
      grabOffsetY = localY - tip.y;
      pointerX = localX;
      pointerY = localY;
      lastDragX = localX;

      cardEl.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const rect = container.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      if (
        Math.hypot(e.clientX - dragStartClientX, e.clientY - dragStartClientY) >
        5
      ) {
        dragMoved = true;
      }

      const dx = localX - lastDragX;
      lastDragX = localX;
      rotYVel += clamp(dx * 0.48, -14, 14);

      pointerX = clamp(localX, 24, boxW - 24);
      pointerY = clamp(localY, 24, boxH - 24);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (cardEl && cardEl.hasPointerCapture(e.pointerId)) {
        cardEl.releasePointerCapture(e.pointerId);
      }

      // Tap / click gives the card a crisp 180° flip impulse or lively sway
      if (!dragMoved) {
        rotYVel += 18;
        nodes[SEGMENTS].px -= 8;
      }
    };

    if (cardEl && interactive) {
      cardEl.addEventListener('pointerdown', onPointerDown);
      cardEl.addEventListener('pointermove', onPointerMove);
      cardEl.addEventListener('pointerup', onPointerUp);
      cardEl.addEventListener('pointercancel', onPointerUp);
    }

    let isVisible = !document.hidden;
    let isInView = true;
    let rafId = 0;
    let lastTime = performance.now();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
        if (isInView && isVisible && !rafId) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible && isInView && !rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(step);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const airFriction = clamp(0.992 - damping * 0.025, 0.94, 0.992);
    const stiffnessFactor = clamp(0.65 + (1 - elasticity) * 0.35, 0.55, 1.0);

    const step = (now: number) => {
      rafId = 0;
      if (!isVisible || !isInView) return;

      const dt = Math.min((now - lastTime) / 16.667, 2.2);
      lastTime = now;

      const ax = getAnchorX();
      const segLen = getRestLen();
      const t = now * 0.001;

      if (!prefersReducedMotion) {
        // 1. Verlet integration
        const gravForce = 0.62 * gravity * dt * dt;
        const windForce =
          breeze *
          (Math.sin(t * 1.15) * 0.09 + Math.cos(t * 0.62) * 0.05) *
          dt *
          dt;

        for (let i = 1; i <= SEGMENTS; i++) {
          const n = nodes[i];
          const vx = (n.x - n.px) * airFriction;
          const vy = (n.y - n.py) * airFriction;
          n.px = n.x;
          n.py = n.y;
          n.x += vx + windForce * (i / SEGMENTS);
          n.y += vy + gravForce;
        }

        // Pull tip smoothly toward pointer when dragging
        if (isDragging) {
          const tip = nodes[SEGMENTS];
          const targetX = pointerX - grabOffsetX;
          const targetY = pointerY - grabOffsetY;
          tip.x += (targetX - tip.x) * 0.42;
          tip.y += (targetY - tip.y) * 0.42;
        }

        // 2. Rope distance constraints
        const iterations = 6;
        for (let iter = 0; iter < iterations; iter++) {
          nodes[0].x = ax;
          nodes[0].y = -6;

          for (let i = 0; i < SEGMENTS; i++) {
            const a = nodes[i];
            const b = nodes[i + 1];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.0001;
            const diff = ((dist - segLen) / dist) * stiffnessFactor;

            if (i === 0) {
              b.x -= dx * diff;
              b.y -= dy * diff;
            } else if (isDragging && i + 1 === SEGMENTS) {
              a.x += dx * diff * 0.85;
              a.y += dy * diff * 0.85;
            } else {
              a.x += dx * diff * 0.5;
              a.y += dy * diff * 0.5;
              b.x -= dx * diff * 0.5;
              b.y -= dy * diff * 0.5;
            }
          }
        }
      } else {
        for (let i = 0; i <= SEGMENTS; i++) {
          nodes[i].x = ax;
          nodes[i].y = i * segLen;
        }
      }

      // 3. Derive card angle & 3D tilt from bottom rope vector & lateral speed
      const prevNode = nodes[SEGMENTS - 1];
      const tip = nodes[SEGMENTS];
      const ropeAngleRad = Math.atan2(tip.x - prevNode.x, tip.y - prevNode.y);
      const targetRotZ = clamp(-ropeAngleRad * (180 / Math.PI) * 1.05, -42, 42);

      const tipVx = tip.x - tip.px;
      const tipVy = tip.y - tip.py;

      rotZVel += (targetRotZ - rotZ) * 0.16 * dt;
      rotZVel *= Math.pow(0.84, dt);
      rotZ += rotZVel * dt;

      // Subtle 3D Y-rotation reacts to horizontal swing + settles cleanly to 0 or 180°
      const nearestFace = Math.round(rotY / 180) * 180;
      const springY = (nearestFace - rotY) * 0.035;
      rotYVel += (springY + clamp(tipVx * 0.25, -3.5, 3.5)) * dt;
      rotYVel *= Math.pow(0.91, dt);
      rotY += rotYVel * dt;

      const targetRotX = clamp(-tipVy * 1.4, -18, 18);
      rotXVel += (targetRotX - rotX) * 0.14 * dt;
      rotXVel *= Math.pow(0.84, dt);
      rotX += rotXVel * dt;

      // 4. Build smooth quadratic SVG curve for lanyard strap
      let d = `M ${nodes[0].x.toFixed(1)} ${nodes[0].y.toFixed(1)}`;
      for (let i = 1; i < SEGMENTS; i++) {
        const midX = (nodes[i].x + nodes[i + 1].x) * 0.5;
        const midY = (nodes[i].y + nodes[i + 1].y) * 0.5;
        d += ` Q ${nodes[i].x.toFixed(1)} ${nodes[i].y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
      }
      d += ` L ${tip.x.toFixed(1)} ${tip.y.toFixed(1)}`;

      // Slight parallax shadow ribbon behind strap
      if (strapBackPathRef.current) strapBackPathRef.current.setAttribute('d', d);
      if (strapFrontPathRef.current) strapFrontPathRef.current.setAttribute('d', d);
      if (strapStitchPathRef.current) strapStitchPathRef.current.setAttribute('d', d);

      // Move metallic clasp to tip of strap
      if (claspGroupRef.current) {
        claspGroupRef.current.setAttribute(
          'transform',
          `translate(${tip.x.toFixed(1)}, ${tip.y.toFixed(1)}) rotate(${rotZ.toFixed(2)})`
        );
      }

      // Position & 3D-tilt the ID card right below the metallic swivel ring
      if (cardMotionRef.current) {
        cardMotionRef.current.style.transform = `translate3d(${(tip.x - cardW * 0.5).toFixed(1)}px, ${(tip.y + 18).toFixed(1)}px, 0) rotateZ(${rotZ.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
      }

      // Dynamic glossy specular light sweep reacting to 3D card angle
      if (sheenRef.current && finish === 'glossy') {
        const sheenShift = clamp(50 + rotY * 1.1 + rotZ * 1.3, -20, 120);
        const sheenOpacity = clamp(
          0.16 + Math.abs(Math.sin((rotY * Math.PI) / 180)) * 0.25 + Math.abs(rotZ) * 0.005,
          0.12,
          0.42
        );
        sheenRef.current.style.background = `linear-gradient(122deg, transparent ${sheenShift - 26}%, rgba(255,255,255,${sheenOpacity.toFixed(2)}) ${sheenShift}%, transparent ${sheenShift + 26}%)`;
      }

      if (!prefersReducedMotion && isVisible && isInView) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (cardEl && interactive) {
        cardEl.removeEventListener('pointerdown', onPointerDown);
        cardEl.removeEventListener('pointermove', onPointerMove);
        cardEl.removeEventListener('pointerup', onPointerUp);
        cardEl.removeEventListener('pointercancel', onPointerUp);
      }
    };
  }, [
    anchor,
    strapLength,
    gravity,
    damping,
    elasticity,
    breeze,
    interactive,
    intro,
    cardW,
    cardH,
    finish,
  ]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full select-none overflow-visible ${className}`}
      style={{ perspective: '1100px' }}
    >
      {/* Woven Fabric Strap + Metallic Clasp SVG Layer */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="lanyard-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={metalPalette.light} />
            <stop offset="50%" stopColor={metalPalette.mid} />
            <stop offset="100%" stopColor={metalPalette.dark} />
          </linearGradient>
          <filter id="strap-shadow" x="-30%" y="-10%" width="160%" height="130%">
            <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#000000" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Strap shadow base */}
        <path
          ref={strapBackPathRef}
          fill="none"
          stroke="rgba(0,0,0,0.45)"
          strokeWidth={strapPx + 2}
          strokeLinecap="round"
          filter="url(#strap-shadow)"
        />
        {/* Primary woven strap */}
        <path
          ref={strapFrontPathRef}
          fill="none"
          stroke={strapColor}
          strokeWidth={strapPx}
          strokeLinecap="round"
        />
        {/* Subtle ember-orange woven center stripe */}
        <path
          ref={strapStitchPathRef}
          fill="none"
          stroke="rgba(255, 90, 31, 0.32)"
          strokeWidth={2}
          strokeDasharray="6 8"
          strokeLinecap="round"
        />

        {/* Silver Metallic Buckle + Swivel Clip + Split Ring */}
        <g ref={claspGroupRef}>
          {/* Strap metal crimp collar */}
          <rect
            x={-strapPx * 0.58}
            y={-8}
            width={strapPx * 1.16}
            height={14}
            rx={3}
            fill="url(#lanyard-metal)"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth={0.8}
          />
          {/* Swivel connector ring */}
          <ellipse
            cx={0}
            cy={13}
            rx={5.5}
            ry={8.5}
            fill="none"
            stroke="url(#lanyard-metal)"
            strokeWidth={3.2}
          />
          {/* Inner dark clip pin */}
          <circle cx={0} cy={5} r={2} fill={metalPalette.dark} />
        </g>
      </svg>

      {/* Interactive 3D Glossy ID Badge Card */}
      <div
        ref={cardMotionRef}
        role="button"
        tabIndex={0}
        aria-label={`Interactive ID card ${badgeName} — drag to swing or click to flip`}
        className={`absolute left-0 top-0 z-20 origin-top ${
          interactive ? 'cursor-grab active:cursor-grabbing' : ''
        } touch-none will-change-transform`}
        style={{
          width: `${cardW}px`,
          height: `${cardH}px`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* FRONT FACE */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden border border-black/10 p-4 shadow-[0_28px_70px_rgba(0,0,0,0.65)]"
          style={{
            backgroundColor: cardColor,
            borderRadius: `${radiusPx}px`,
            backfaceVisibility: 'hidden',
          }}
        >
          {/* Top Die-Cut Slot Punch + Minimal Header */}
          <div className="relative flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-[0.16em] text-paper-ink/55">
              HIDVI<span className="text-ember">°</span>
            </span>

            {/* Oval Lanyard Punch Hole */}
            <div className="h-3 w-11 rounded-full border border-black/15 bg-[#0c0c0c] shadow-inner" />

            <span className="font-mono text-[10px] font-semibold text-paper-ink/60">
              {badgeHandle}
            </span>
          </div>

          {/* Framed Portrait Photo */}
          <div className="relative my-3 flex-1 overflow-hidden rounded-xl border border-black/10 bg-[#141416]">
            {!frontFailed ? (
              <img
                src={frontImage}
                alt={`ID Card ${badgeName}`}
                draggable={false}
                loading="eager"
                decoding="async"
                onError={() => setFrontFailed(true)}
                className={`h-full w-full ${
                  imageFit === 'contain' ? 'object-contain' : 'object-cover'
                } object-top`}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1b1a1d] via-ink to-[#21130d]">
                <span className="heading-ember text-5xl font-black tracking-tighter">
                  HH
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-mist/60">
                  RF · NET
                </span>
              </div>
            )}

            {/* Subtle top-left badge chip */}
            <span className="absolute bottom-2 left-2 rounded-md bg-ink/80 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-ember backdrop-blur-sm">
              VERIFIED ID
            </span>
          </div>

          {/* Clean Bottom Identity Strip */}
          <div className="flex items-end justify-between gap-2 border-t border-black/10 pt-2.5">
            <div className="min-w-0">
              <p className="truncate text-sm font-black uppercase leading-tight tracking-tight text-paper-ink">
                {badgeName}
              </p>
              <p className="mt-0.5 truncate text-[10px] font-bold uppercase tracking-[0.14em] text-paper-ink/55">
                {badgeRole}
              </p>
            </div>
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-ember" />
          </div>

          {/* Dynamic Glossy Specular Reflection */}
          {finish === 'glossy' && (
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            />
          )}
        </div>

        {/* BACK FACE (visible when clicked / spun 180°) */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden border border-mist/15 bg-gradient-to-br from-[#19191d] via-[#111114] to-[#1a0f0a] p-5 text-mist shadow-[0_28px_70px_rgba(0,0,0,0.7)]"
          style={{
            borderRadius: `${radiusPx}px`,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {backImage && !backFailed ? (
            <img
              src={backImage}
              alt="ID Card Back"
              draggable={false}
              onError={() => setBackFailed(true)}
              className={`h-full w-full ${
                imageFit === 'contain' ? 'object-contain' : 'object-cover'
              }`}
            />
          ) : (
            <>
              {/* Top Slot Punch */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ember">
                  PASS / 2026
                </span>
                <div className="h-3 w-11 rounded-full border border-mist/20 bg-black" />
                <span className="font-mono text-[10px] text-mist/45">ID-01</span>
              </div>

              {/* Center Emblem */}
              <div className="my-auto text-center">
                <p className="heading-ember text-3xl font-black uppercase tracking-tight">
                  HIDVI°
                </p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/80">
                  Telecom &amp; Network
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-mist/50">
                  Politeknik Negeri Semarang
                </p>
              </div>

              {/* Minimal Barcode Footer */}
              <div className="space-y-2 border-t border-mist/10 pt-3">
                <div
                  aria-hidden="true"
                  className="flex h-6 items-stretch justify-between gap-[2px] opacity-60"
                >
                  {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3].map(
                    (w, i) => (
                      <span
                        key={i}
                        className={i % 5 === 0 ? 'bg-ember' : 'bg-paper'}
                        style={{ flex: w }}
                      />
                    )
                  )}
                </div>
                <p className="text-center font-mono text-[9px] uppercase tracking-[0.24em] text-mist/45">
                  SEMARANG · INDONESIA
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Subtle Interactive Cue */}
      {interactive && (
        <p className="pointer-events-none absolute inset-x-0 bottom-1 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-mist/35">
          Drag or Click Badge
        </p>
      )}
    </div>
  );
}
