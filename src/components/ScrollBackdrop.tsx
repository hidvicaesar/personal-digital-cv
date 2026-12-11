import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  depth: number;
  alpha: number;
  driftX: number;
  driftY: number;
  isEmber: boolean;
  twinkleOffset: number;
  twinkleSpeed: number;
}

export function ScrollBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let particles: Particle[] = [];

    const createParticles = (w: number, h: number): Particle[] => {
      const count = w < 768 ? 42 : 84;
      const list: Particle[] = [];

      for (let i = 0; i < count; i++) {
        const layerRoll = Math.random();
        const depth =
          layerRoll < 0.45 ? 0.25 : layerRoll < 0.8 ? 0.55 : 1.0;
        const isEmber = Math.random() < 0.32;

        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          radius:
            depth === 1.0
              ? 1.15 + Math.random() * 0.95
              : depth === 0.55
                ? 0.8 + Math.random() * 0.65
                : 0.55 + Math.random() * 0.45,
          depth,
          alpha: isEmber
            ? 0.22 + depth * 0.42
            : 0.1 + depth * 0.24,
          driftX: (Math.random() - 0.5) * 0.14 * depth,
          driftY: -(0.04 + Math.random() * 0.1) * depth,
          isEmber,
          twinkleOffset: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.0006 + Math.random() * 0.0012,
        });
      }
      return list;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = createParticles(width, height);
    };

    resize();

    let lastScrollY = window.scrollY;
    let targetScrollDelta = 0;
    let smoothScrollDelta = 0;
    let smoothProgress = 0;

    const getScrollProgress = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      return Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    smoothProgress = getScrollProgress();

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      // Clamp sudden jump spikes (e.g. anchor click) so motion stays refined
      targetScrollDelta += Math.max(Math.min(delta, 90), -90);
    };

    let rafId = 0;
    let isVisible = !document.hidden;

    const drawFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly interpolate scroll progress & velocity inertia
      const targetProgress = getScrollProgress();
      smoothProgress += (targetProgress - smoothProgress) * 0.08;

      smoothScrollDelta += (targetScrollDelta - smoothScrollDelta) * 0.12;
      targetScrollDelta *= 0.82;
      if (Math.abs(targetScrollDelta) < 0.02) targetScrollDelta = 0;
      if (Math.abs(smoothScrollDelta) < 0.02) smoothScrollDelta = 0;

      // 1. Subtle scroll-linked warm ember ambient nebula glows
      const glowAX = width * (0.78 - smoothProgress * 0.48);
      const glowAY = height * (0.22 + Math.sin(smoothProgress * Math.PI) * 0.34);
      const glowARadius = Math.max(width, height) * 0.46;

      const gradA = ctx.createRadialGradient(
        glowAX,
        glowAY,
        0,
        glowAX,
        glowAY,
        glowARadius
      );
      gradA.addColorStop(0, 'rgba(255, 90, 31, 0.085)');
      gradA.addColorStop(0.45, 'rgba(194, 65, 12, 0.032)');
      gradA.addColorStop(1, 'rgba(12, 12, 12, 0)');
      ctx.fillStyle = gradA;
      ctx.fillRect(0, 0, width, height);

      const glowBX = width * (0.18 + smoothProgress * 0.56);
      const glowBY = height * (0.76 - smoothProgress * 0.32);
      const glowBRadius = Math.max(width, height) * 0.38;

      const gradB = ctx.createRadialGradient(
        glowBX,
        glowBY,
        0,
        glowBX,
        glowBY,
        glowBRadius
      );
      gradB.addColorStop(0, 'rgba(255, 138, 76, 0.055)');
      gradB.addColorStop(0.5, 'rgba(255, 90, 31, 0.018)');
      gradB.addColorStop(1, 'rgba(12, 12, 12, 0)');
      ctx.fillStyle = gradB;
      ctx.fillRect(0, 0, width, height);

      // 2. Clean parallax micro-particles reacting to scroll
      const velocityBoost = Math.min(Math.abs(smoothScrollDelta) * 0.04, 2.2);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.driftX;
          p.y += p.driftY - smoothScrollDelta * 0.22 * p.depth;

          // Wrap seamlessly around viewport edges
          if (p.y < -12) p.y = height + 12;
          else if (p.y > height + 12) p.y = -12;

          if (p.x < -12) p.x = width + 12;
          else if (p.x > width + 12) p.x = -12;
        }

        const twinkle = prefersReducedMotion
          ? 1
          : 0.78 + 0.22 * Math.sin(now * p.twinkleSpeed + p.twinkleOffset);
        const alpha = p.alpha * twinkle;

        const color = p.isEmber
          ? `rgba(255, 106, 46, ${alpha.toFixed(3)})`
          : `rgba(236, 231, 221, ${alpha.toFixed(3)})`;

        // Subtle vertical trail only during active scroll for sleek parallax feel
        const stretchY = velocityBoost * p.depth * 2.2;

        if (stretchY > 0.35) {
          const half = stretchY * 0.5;
          ctx.strokeStyle = color;
          ctx.lineWidth = p.radius * 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - half);
          ctx.lineTo(p.x, p.y + half);
          ctx.stroke();
        } else {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible && !prefersReducedMotion) {
        lastScrollY = window.scrollY;
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        window.cancelAnimationFrame(rafId);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
