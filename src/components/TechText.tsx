import { useEffect, useRef } from 'react';

export interface TechTextProps {
  text: string;
  fontWeight?: number;
  fontSize?: number;
  lineHeight?: number;
  reveal?: 'letter' | 'word' | 'line';
  dashLength?: number;
  dashGap?: number;
  specks?: number;
  intro?: 'none' | 'sweep' | 'fade';
  introDuration?: number;
  clickKick?: boolean;
  guides?: boolean;
  fontFamily?: string;
  letterSpacing?: number;
  accentColor?: string;
  reach?: number;
  softness?: number;
  lineStyle?: 'dashed' | 'solid';
  strokeWidth?: number;
  speed?: number;
  bounce?: number;
  selection?: boolean;
  labels?: boolean;
  color?: string;
  gradientColors?: [string, string, string];
  align?: 'left' | 'center' | 'right';
  draggable?: boolean;
  sweep?: boolean;
  sweepDelay?: number;
  className?: string;
}

interface GlyphState {
  char: string;
  index: number;
  lineIndex: number;
  isSpace: boolean;
  baseX: number;
  baseY: number;
  width: number;
  height: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  reveal: number;
}

interface Speck {
  x: number;
  y: number;
  size: number;
  life: number;
  maxLife: number;
  glyphIndex: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export default function TechText({
  text,
  fontWeight = 900,
  fontSize = 150,
  lineHeight = 0.92,
  reveal = 'letter',
  dashLength = 4,
  dashGap = 2,
  specks = 15,
  intro = 'none',
  introDuration = 2,
  clickKick = true,
  guides = false,
  fontFamily = 'Kanit, system-ui, sans-serif',
  letterSpacing = -0.04,
  accentColor = '#ff5a1f',
  reach = 200,
  softness = 0.7,
  lineStyle = 'dashed',
  strokeWidth = 1.5,
  speed = 1,
  bounce = 0.4,
  selection = true,
  labels = true,
  color = '#ff5a1f',
  gradientColors,
  align = 'left',
  draggable = true,
  sweep = true,
  sweepDelay = 0,
  className = '',
}: TechTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const resolvedFontFamily =
      fontFamily.trim() || 'Kanit, system-ui, -apple-system, sans-serif';

    const lines = text.split('\n');

    let width = container.clientWidth || 600;
    let height = container.clientHeight || Math.ceil(fontSize * lines.length * 1.15);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let effectiveFontSize = fontSize;
    let glyphs: GlyphState[] = [];
    let speckPool: Speck[] = [];

    let pointerActive = false;
    let pointerX = -9999;
    let pointerY = -9999;
    let draggedIndex: number | null = null;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragMoved = false;

    const selBox = {
      x: 0,
      y: 0,
      w: 0,
      h: 0,
      alpha: 0,
      initialized: false,
      activeIndex: -1,
    };

    const resolveColor = (raw: string): string => {
      if (raw !== 'currentColor') return raw;
      return window.getComputedStyle(container).color || '#ff5a1f';
    };

    let fillColor = resolveColor(color);
    let accent = resolveColor(accentColor);

    const buildLayout = () => {
      width = Math.max(container.clientWidth, 240);
      height = Math.max(container.clientHeight, 80);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      fillColor = resolveColor(color);
      accent = resolveColor(accentColor);

      const horizontalPad = labels ? 14 : 6;
      const verticalPad = labels ? 20 : 10;
      const availableW = Math.max(width - horizontalPad * 2, 120);
      const availableH = Math.max(height - verticalPad * 2, 60);

      const measureLineWidth = (line: string, fs: number) => {
        ctx.font = `${fontWeight} ${fs}px ${resolvedFontFamily}`;
        const spacingPx = fs * letterSpacing;
        const chars = Array.from(line);
        let total = 0;
        for (let i = 0; i < chars.length; i++) {
          total += ctx.measureText(chars[i]).width;
          if (i < chars.length - 1) total += spacingPx;
        }
        return total;
      };

      // Fit both vertically across all lines and horizontally to widest line
      const totalLineFactor =
        lines.length === 1 ? 0.78 : 0.74 + (lines.length - 1) * lineHeight;
      let testSize = Math.min(fontSize, availableH / totalLineFactor);

      let widest = 0;
      for (const line of lines) {
        widest = Math.max(widest, measureLineWidth(line, testSize));
      }
      if (widest > availableW && widest > 0) {
        testSize = testSize * (availableW / widest);
      }

      effectiveFontSize = Math.max(testSize, 24);
      ctx.font = `${fontWeight} ${effectiveFontSize}px ${resolvedFontFamily}`;
      const spacingPx = effectiveFontSize * letterSpacing;

      const sampleMetrics = ctx.measureText('H');
      const capHeight =
        sampleMetrics.actualBoundingBoxAscent > 0
          ? sampleMetrics.actualBoundingBoxAscent
          : effectiveFontSize * 0.72;
      const lineStep = effectiveFontSize * lineHeight;
      const blockHeight = capHeight + (lines.length - 1) * lineStep;
      const startTopY = (height - blockHeight) / 2;

      const prevGlyphs = glyphs;
      const nextGlyphs: GlyphState[] = [];
      let globalIndex = 0;

      lines.forEach((line, lineIndex) => {
        const lineWidth = measureLineWidth(line, effectiveFontSize);
        let cursorX = horizontalPad;
        if (align === 'center') {
          cursorX = (width - lineWidth) / 2;
        } else if (align === 'right') {
          cursorX = width - horizontalPad - lineWidth;
        }

        const baselineY = startTopY + capHeight + lineIndex * lineStep;
        const chars = Array.from(line);

        chars.forEach((char) => {
          const m = ctx.measureText(char);
          const charW = m.width;
          const prev = prevGlyphs[globalIndex];
          nextGlyphs.push({
            char,
            index: globalIndex,
            lineIndex,
            isSpace: char.trim() === '',
            baseX: cursorX,
            baseY: baselineY,
            width: charW,
            height: capHeight,
            ox: prev ? prev.ox : 0,
            oy: prev ? prev.oy : 0,
            vx: prev ? prev.vx : 0,
            vy: prev ? prev.vy : 0,
            reveal: prev ? prev.reveal : 0,
          });
          cursorX += charW + spacingPx;
          globalIndex += 1;
        });
      });

      glyphs = nextGlyphs;
    };

    const spawnSpeck = (glyph: GlyphState): Speck => {
      const pad = Math.max(glyph.height * 0.22, 10);
      return {
        x:
          glyph.baseX +
          glyph.ox -
          pad * 0.4 +
          Math.random() * (glyph.width + pad * 0.8),
        y:
          glyph.baseY +
          glyph.oy -
          glyph.height -
          pad * 0.4 +
          Math.random() * (glyph.height + pad * 0.8),
        size: Math.random() < 0.65 ? 2 : 3,
        life: 0,
        maxLife: 24 + Math.random() * 34,
        glyphIndex: glyph.index,
      };
    };

    buildLayout();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        buildLayout();
      });
    }

    const resizeObserver = new ResizeObserver(() => {
      buildLayout();
    });
    resizeObserver.observe(container);

    const findGlyphAt = (x: number, y: number): number => {
      let bestIdx = -1;
      let bestDist = Infinity;
      for (let i = 0; i < glyphs.length; i++) {
        const g = glyphs[i];
        if (g.isSpace) continue;
        const cx = g.baseX + g.ox + g.width * 0.5;
        const cy = g.baseY + g.oy - g.height * 0.5;
        const inX =
          x >= g.baseX + g.ox - 6 && x <= g.baseX + g.ox + g.width + 6;
        const inY =
          y >= g.baseY + g.oy - g.height - 12 && y <= g.baseY + g.oy + 12;
        if (inX && inY) {
          const dist = Math.hypot(x - cx, y - cy);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        }
      }
      return bestIdx;
    };

    const triggerKick = (hitIndex: number) => {
      if (!clickKick || hitIndex < 0) return;
      const kickPower = Math.max(effectiveFontSize * 0.14, 12);
      for (let i = 0; i < glyphs.length; i++) {
        const g = glyphs[i];
        if (g.isSpace) continue;
        const dist = Math.abs(i - hitIndex);
        if (dist <= 3) {
          const falloff = Math.pow(0.55, dist);
          g.vy -= kickPower * falloff;
          if (dist > 0) {
            g.vx += Math.sign(i - hitIndex) * kickPower * 0.18 * falloff;
          }
          g.reveal = Math.max(g.reveal, falloff * 0.9);
        }
      }
    };

    const getLocalCoords = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const onPointerMove = (e: PointerEvent) => {
      const { x, y } = getLocalCoords(e.clientX, e.clientY);
      pointerX = x;
      pointerY = y;
      pointerActive = true;

      if (draggedIndex !== null && draggable) {
        const g = glyphs[draggedIndex];
        if (g) {
          const dx = x - dragStartX;
          const dy = y - dragStartY;
          if (Math.hypot(dx, dy) > 3) dragMoved = true;
          g.ox = clamp(dx, -width * 0.35, width * 0.35);
          g.oy = clamp(dy, -height * 0.45, height * 0.45);
          g.vx = 0;
          g.vy = 0;
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const { x, y } = getLocalCoords(e.clientX, e.clientY);
      pointerX = x;
      pointerY = y;
      pointerActive = true;

      const hit = findGlyphAt(x, y);
      if (hit >= 0) {
        dragMoved = false;
        if (draggable) {
          draggedIndex = hit;
          dragStartX = x - glyphs[hit].ox;
          dragStartY = y - glyphs[hit].oy;
          canvas.setPointerCapture(e.pointerId);
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const { x, y } = getLocalCoords(e.clientX, e.clientY);
      if (draggedIndex !== null) {
        const releasedIdx = draggedIndex;
        draggedIndex = null;
        if (canvas.hasPointerCapture(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
        if (!dragMoved) {
          triggerKick(releasedIdx);
        } else {
          for (let i = 0; i < glyphs.length; i++) {
            const dist = Math.abs(i - releasedIdx);
            if (dist === 1 || dist === 2) {
              glyphs[i].vy -= (3 - dist) * 2.2;
            }
          }
        }
      } else {
        const hit = findGlyphAt(x, y);
        if (hit >= 0) triggerKick(hit);
      }
    };

    const onPointerLeave = () => {
      if (draggedIndex === null) {
        pointerActive = false;
      }
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    let isVisible = !document.hidden;
    let isInView = true;
    let rafId = 0;
    const startTime = performance.now();
    let lastTime = startTime;

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
        if (isInView && isVisible && !rafId) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(render);
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible && isInView && !rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const stiffness = 0.14 * speed;
    const damping = clamp(0.88 - (1 - bounce) * 0.22, 0.58, 0.92);

    const render = (now: number) => {
      rafId = 0;
      if (!isVisible || !isInView) return;

      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const elapsedSec = (now - startTime) / 1000;
      const nonSpaceGlyphs = glyphs.filter((g) => !g.isSpace);

      // Automated idle sweep rolls smoothly letter-by-letter across all lines
      let focusX = pointerX;
      let focusY = pointerY;
      let hasFocus = pointerActive;

      if (
        !pointerActive &&
        sweep &&
        !prefersReducedMotion &&
        nonSpaceGlyphs.length > 0
      ) {
        const cycleDuration = 5.2 / Math.max(speed, 0.25);
        const activeSpan = 2.8 / Math.max(speed, 0.25);
        const phase = (elapsedSec + sweepDelay) % cycleDuration;

        if (phase < activeSpan) {
          const t = phase / activeSpan;
          const easedT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          const floatIndex = easedT * (nonSpaceGlyphs.length - 1);
          const idxA = Math.floor(floatIndex);
          const idxB = Math.min(idxA + 1, nonSpaceGlyphs.length - 1);
          const frac = floatIndex - idxA;
          const gA = nonSpaceGlyphs[idxA];
          const gB = nonSpaceGlyphs[idxB];
          const ax = gA.baseX + gA.width * 0.5;
          const ay = gA.baseY - gA.height * 0.5;
          const bx = gB.baseX + gB.width * 0.5;
          const by = gB.baseY - gB.height * 0.5;
          focusX = ax + (bx - ax) * frac;
          focusY = ay + (by - ay) * frac;
          hasFocus = true;
        }
      }

      let introAlpha = 1;
      if (intro === 'fade' && elapsedSec < introDuration) {
        introAlpha = clamp(elapsedSec / Math.max(introDuration, 0.1), 0, 1);
      }

      if (guides && nonSpaceGlyphs.length > 0) {
        ctx.save();
        ctx.strokeStyle = `${accent}26`;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        const drawnLines = new Set<number>();
        for (const g of nonSpaceGlyphs) {
          if (drawnLines.has(g.lineIndex)) continue;
          drawnLines.add(g.lineIndex);
          ctx.beginPath();
          ctx.moveTo(0, g.baseY - g.height);
          ctx.lineTo(width, g.baseY - g.height);
          ctx.moveTo(0, g.baseY);
          ctx.lineTo(width, g.baseY);
          ctx.stroke();
        }
        ctx.restore();
      }

      let primaryIndex = draggedIndex ?? -1;
      let bestPrimaryDist = Infinity;

      const effectiveReach = Math.max(
        reach * ((effectiveFontSize / Math.max(fontSize, 1)) * 0.6 + 0.4),
        85
      );

      for (let i = 0; i < glyphs.length; i++) {
        const g = glyphs[i];
        if (g.isSpace) continue;

        if (draggedIndex !== i) {
          const ax = -g.ox * stiffness;
          const ay = -g.oy * stiffness;
          g.vx = (g.vx + ax * dt) * Math.pow(damping, dt);
          g.vy = (g.vy + ay * dt) * Math.pow(damping, dt);
          g.ox += g.vx * dt;
          g.oy += g.vy * dt;

          if (Math.abs(g.ox) < 0.05 && Math.abs(g.vx) < 0.05) {
            g.ox = 0;
            g.vx = 0;
          }
          if (Math.abs(g.oy) < 0.05 && Math.abs(g.vy) < 0.05) {
            g.oy = 0;
            g.vy = 0;
          }
        }

        const cx = g.baseX + g.ox + g.width * 0.5;
        const cy = g.baseY + g.oy - g.height * 0.5;
        let targetReveal = 0;

        if (draggedIndex === i) {
          targetReveal = 1;
          primaryIndex = i;
          bestPrimaryDist = 0;
        } else if (hasFocus) {
          const dist =
            reveal === 'line'
              ? Math.abs(focusY - cy)
              : Math.hypot(focusX - cx, focusY - cy);

          if (dist < effectiveReach) {
            const norm = 1 - dist / effectiveReach;
            const curve = Math.pow(norm, clamp(1.3 - softness * 0.85, 0.35, 1.4));
            targetReveal = clamp(curve, 0, 1);

            if (draggedIndex === null && dist < bestPrimaryDist) {
              bestPrimaryDist = dist;
              primaryIndex = i;
            }
          }
        }

        const revealLerp = 1 - Math.pow(0.82, dt * speed);
        g.reveal += (targetReveal - g.reveal) * revealLerp;
        if (g.reveal < 0.005) g.reveal = 0;
      }

      ctx.font = `${fontWeight} ${effectiveFontSize}px ${resolvedFontFamily}`;
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'left';

      const dashOffset = -(elapsedSec * 22 * speed);

      for (let i = 0; i < glyphs.length; i++) {
        const g = glyphs[i];
        if (g.isSpace) continue;

        const gx = g.baseX + g.ox;
        const gy = g.baseY + g.oy;
        const rev = g.reveal;

        const fillAlpha = (1 - rev * 0.86) * introAlpha;
        if (fillAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = fillAlpha;
          if (gradientColors) {
            const grad = ctx.createLinearGradient(gx, gy - g.height, gx, gy);
            grad.addColorStop(0, gradientColors[0]);
            grad.addColorStop(0.52, gradientColors[1]);
            grad.addColorStop(1, gradientColors[2]);
            ctx.fillStyle = grad;
          } else {
            ctx.fillStyle = fillColor;
          }
          ctx.fillText(g.char, gx, gy);
          ctx.restore();
        }

        if (rev > 0.02) {
          ctx.save();
          ctx.globalAlpha = clamp(rev * 1.15, 0, 1) * introAlpha;
          ctx.strokeStyle = accent;
          ctx.lineWidth = strokeWidth;
          ctx.lineJoin = 'round';
          if (lineStyle === 'dashed') {
            ctx.setLineDash([dashLength, dashGap]);
            ctx.lineDashOffset = dashOffset;
          } else {
            ctx.setLineDash([]);
          }
          ctx.strokeText(g.char, gx, gy);
          ctx.restore();
        }
      }

      const activeGlyph =
        primaryIndex >= 0 && glyphs[primaryIndex]?.reveal > 0.28
          ? glyphs[primaryIndex]
          : null;

      if (selection) {
        if (activeGlyph) {
          const padX = Math.max(effectiveFontSize * 0.055, 5);
          const padY = Math.max(effectiveFontSize * 0.07, 6);
          const tx = activeGlyph.baseX + activeGlyph.ox - padX;
          const ty =
            activeGlyph.baseY + activeGlyph.oy - activeGlyph.height - padY;
          const tw = activeGlyph.width + padX * 2;
          const th = activeGlyph.height + padY * 2;

          if (!selBox.initialized) {
            selBox.x = tx;
            selBox.y = ty;
            selBox.w = tw;
            selBox.h = th;
            selBox.initialized = true;
          } else {
            const boxLerp = 1 - Math.pow(0.74, dt * speed);
            selBox.x += (tx - selBox.x) * boxLerp;
            selBox.y += (ty - selBox.y) * boxLerp;
            selBox.w += (tw - selBox.w) * boxLerp;
            selBox.h += (th - selBox.h) * boxLerp;
          }
          selBox.alpha += (1 - selBox.alpha) * (1 - Math.pow(0.8, dt));
          selBox.activeIndex = activeGlyph.index;
        } else {
          selBox.alpha *= Math.pow(0.84, dt);
          if (selBox.alpha < 0.01) {
            selBox.alpha = 0;
            selBox.initialized = false;
          }
        }

        if (selBox.alpha > 0.02) {
          ctx.save();
          ctx.globalAlpha = selBox.alpha * introAlpha;

          ctx.strokeStyle = accent;
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 3]);
          ctx.strokeRect(selBox.x, selBox.y, selBox.w, selBox.h);

          ctx.setLineDash([]);
          ctx.fillStyle = accent;
          const hSize = 4;
          const half = hSize / 2;
          ctx.fillRect(selBox.x - half, selBox.y - half, hSize, hSize);
          ctx.fillRect(
            selBox.x + selBox.w - half,
            selBox.y - half,
            hSize,
            hSize
          );
          ctx.fillRect(
            selBox.x - half,
            selBox.y + selBox.h - half,
            hSize,
            hSize
          );
          ctx.fillRect(
            selBox.x + selBox.w - half,
            selBox.y + selBox.h - half,
            hSize,
            hSize
          );

          if (
            labels &&
            selBox.activeIndex >= 0 &&
            glyphs[selBox.activeIndex]
          ) {
            const g = glyphs[selBox.activeIndex];
            const labelSize = effectiveFontSize < 56 ? 9 : 10;
            ctx.font = `600 ${labelSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
            ctx.fillStyle = accent;

            const topLabel =
              draggedIndex === g.index
                ? `Δ ${g.ox >= 0 ? '+' : ''}${Math.round(g.ox)}, ${g.oy >= 0 ? '+' : ''}${Math.round(g.oy)}`
                : `${g.char} · ${String(g.index + 1).padStart(2, '0')}`;

            const topLabelY = Math.max(selBox.y - 5, labelSize + 1);
            ctx.fillText(topLabel, selBox.x, topLabelY);

            const dimLabel = `${Math.round(g.width)}×${Math.round(g.height)}`;
            const dimW = ctx.measureText(dimLabel).width;
            const botLabelY = Math.min(
              selBox.y + selBox.h + labelSize + 2,
              height - 2
            );
            ctx.globalAlpha = selBox.alpha * 0.72 * introAlpha;
            ctx.fillText(dimLabel, selBox.x + selBox.w - dimW, botLabelY);
          }

          ctx.restore();
        }
      }

      if (specks > 0 && !prefersReducedMotion) {
        if (activeGlyph && speckPool.length < specks && Math.random() < 0.45) {
          speckPool.push(spawnSpeck(activeGlyph));
        }

        ctx.save();
        for (let i = speckPool.length - 1; i >= 0; i--) {
          const sp = speckPool[i];
          sp.life += dt;
          if (sp.life >= sp.maxLife) {
            speckPool.splice(i, 1);
            continue;
          }
          const t = sp.life / sp.maxLife;
          const blink =
            Math.sin(t * Math.PI) * (0.55 + 0.45 * Math.sin(sp.life * 0.7));
          ctx.globalAlpha = clamp(blink, 0, 1) * introAlpha;
          ctx.fillStyle = i % 3 === 0 ? '#ece7dd' : accent;
          ctx.fillRect(Math.round(sp.x), Math.round(sp.y), sp.size, sp.size);
        }
        ctx.restore();
      }

      if (!prefersReducedMotion && isVisible && isInView) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [
    text,
    fontWeight,
    fontSize,
    lineHeight,
    reveal,
    dashLength,
    dashGap,
    specks,
    intro,
    introDuration,
    clickKick,
    guides,
    fontFamily,
    letterSpacing,
    accentColor,
    reach,
    softness,
    lineStyle,
    strokeWidth,
    speed,
    bounce,
    selection,
    labels,
    color,
    gradientColors,
    align,
    draggable,
    sweep,
    sweepDelay,
  ]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full select-none ${draggable ? 'cursor-grab active:cursor-grabbing' : ''} ${className}`}
      aria-label={text.replace('\n', '')}
    >
      <canvas ref={canvasRef} className="block h-full w-full touch-pan-y" />
    </div>
  );
}
