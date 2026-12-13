import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowUp, Gamepad2, RotateCcw, Trophy, X } from 'lucide-react';
import SlideCommit from './SlideCommit';

const HIGH_SCORE_KEY = 'hidvi_trex_highscore_v1';

// Palette aligned with tailwind.config.js (ink, ink-soft, paper, mist, ember, ember-deep)
const THEME = {
  bg: '#0c0c0c',
  bgAccent: '#141416',
  dinoMain: '#ece7dd', // paper
  dinoShade: '#d7e2ea', // mist
  dinoAccent: '#ff5a1f', // ember
  dinoEyeBg: '#0c0c0c', // ink
  cactusMain: '#ff5a1f', // ember
  cactusHighlight: '#ff8a4c',
  cactusDeep: '#c2410c', // ember-deep
  pteroMain: '#ff8a4c',
  pteroAccent: '#ff5a1f',
  ground: 'rgba(215, 226, 234, 0.34)',
  pebble: 'rgba(215, 226, 234, 0.22)',
  skyDetail: 'rgba(215, 226, 234, 0.14)',
  scoreMain: '#ece7dd',
  scoreHi: 'rgba(215, 226, 234, 0.5)',
  scoreFlash: '#ff5a1f',
  overlayText: '#ece7dd',
  overlaySub: 'rgba(215, 226, 234, 0.62)',
} as const;

// Pixel-art sprite matrices (self-contained, zero external assets)
// Legend: '#' = primary color, 'A' = accent color, 'E' = eye cutout
const DINO_IDLE: readonly string[] = [
  '..........########..',
  '.........##########.',
  '.........##E#######.',
  '.........##########.',
  '.........##########.',
  '.........#####......',
  '.........########...',
  '#.......######......',
  '#......########.....',
  '##....##########....',
  '###..###########A...',
  '################....',
  '###############.....',
  '.#############......',
  '..###########.......',
  '...#########........',
  '....###..###........',
  '....##....##........',
  '....##....##........',
  '....###...###.......',
];

const DINO_RUN_1: readonly string[] = [
  '..........########..',
  '.........##########.',
  '.........##E#######.',
  '.........##########.',
  '.........##########.',
  '.........#####......',
  '.........########...',
  '#.......######......',
  '#......########.....',
  '##....##########....',
  '###..###########A...',
  '################....',
  '###############.....',
  '.#############......',
  '..###########.......',
  '...#########........',
  '....###..###........',
  '....##....###.......',
  '....##..............',
  '....###.............',
];

const DINO_RUN_2: readonly string[] = [
  '..........########..',
  '.........##########.',
  '.........##E#######.',
  '.........##########.',
  '.........##########.',
  '.........#####......',
  '.........########...',
  '#.......######......',
  '#......########.....',
  '##....##########....',
  '###..###########A...',
  '################....',
  '###############.....',
  '.#############......',
  '..###########.......',
  '...#########........',
  '....###..###........',
  '....###...##........',
  '..........##........',
  '..........###.......',
];

const DINO_DEAD: readonly string[] = [
  '..........########..',
  '.........#EEE######.',
  '.........#E#E######.',
  '.........#EEE######.',
  '.........##########.',
  '.........#####......',
  '.........########...',
  '#.......######......',
  '#......########.....',
  '##....##########....',
  '###..###########A...',
  '################....',
  '###############.....',
  '.#############......',
  '..###########.......',
  '...#########........',
  '....###..###........',
  '....##....##........',
  '....##....##........',
  '....###...###.......',
];

const DINO_DUCK_1: readonly string[] = [
  '................########..',
  '...............##########.',
  '...............##E#######.',
  '#.............###########.',
  '##....###################.',
  '###..################.....',
  '#####################A....',
  '.##################.......',
  '..###############.........',
  '....###....###............',
  '....##......###...........',
  '....###...................'];

const DINO_DUCK_2: readonly string[] = [
  '................########..',
  '...............##########.',
  '...............##E#######.',
  '#.............###########.',
  '##....###################.',
  '###..################.....',
  '#####################A....',
  '.##################.......',
  '..###############.........',
  '....###....###............',
  '....###.....##............',
  '............###...........',
];

const PTERO_UP: readonly string[] = [
  '......###.......',
  '.....#####......',
  '....######......',
  '..###..#####....',
  '######.########.',
  '..############..',
  '.....######.....',
];

const PTERO_DOWN: readonly string[] = [
  '..###...........',
  '######..####....',
  '..#############.',
  '.....#######....',
  '......#####.....',
  '.......###......',
  '........#.......',
];

type GameStatus = 'ready' | 'playing' | 'gameover';

interface Obstacle {
  kind: 'cactus-sm' | 'cactus-lg' | 'cactus-pair' | 'cactus-trio' | 'ptero';
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Cloud {
  x: number;
  y: number;
  width: number;
  speedFactor: number;
}

interface Pebble {
  x: number;
  yOffset: number;
  width: number;
  height: number;
}

interface Star {
  xRatio: number;
  y: number;
  size: number;
  phase: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

function readStoredHighScore(): number {
  try {
    const raw = window.localStorage.getItem(HIGH_SCORE_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveStoredHighScore(score: number): void {
  try {
    window.localStorage.setItem(HIGH_SCORE_KEY, String(Math.floor(score)));
  } catch {
    // Ignore storage errors (private browsing / disabled storage)
  }
}

function formatScore(value: number): string {
  return String(Math.min(99999, Math.max(0, Math.floor(value)))).padStart(5, '0');
}

function drawMatrix(
  ctx: CanvasRenderingContext2D,
  matrix: readonly string[],
  x: number,
  y: number,
  pixelSize: number,
  primaryColor: string,
  accentColor: string,
  eyeColor: string
): void {
  for (let row = 0; row < matrix.length; row++) {
    const line = matrix[row];
    for (let col = 0; col < line.length; col++) {
      const ch = line[col];
      if (ch === '.') continue;
      if (ch === '#') ctx.fillStyle = primaryColor;
      else if (ch === 'A') ctx.fillStyle = accentColor;
      else if (ch === 'E') ctx.fillStyle = eyeColor;
      ctx.fillRect(
        Math.round(x + col * pixelSize),
        Math.round(y + row * pixelSize),
        Math.ceil(pixelSize),
        Math.ceil(pixelSize)
      );
    }
  }
}

function drawSingleCactus(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  width: number,
  height: number
): void {
  const stemW = Math.max(6, Math.round(width * 0.36));
  const stemX = Math.round(x + (width - stemW) / 2);
  const topY = Math.round(groundY - height);

  // Main stem
  ctx.fillStyle = THEME.cactusMain;
  ctx.fillRect(stemX, topY + 2, stemW, height - 2);
  ctx.fillRect(stemX + 1, topY, Math.max(2, stemW - 2), 3);

  // Subtle highlight ridge
  ctx.fillStyle = THEME.cactusHighlight;
  ctx.fillRect(stemX + 1, topY + 2, 2, Math.max(4, height - 6));

  // Deep shadow edge
  ctx.fillStyle = THEME.cactusDeep;
  ctx.fillRect(stemX + stemW - 2, topY + 3, 2, Math.max(4, height - 5));

  // Left arm
  const armW = Math.max(4, Math.round(stemW * 0.65));
  const leftArmX = Math.round(x);
  const leftArmY = Math.round(topY + height * 0.32);
  const leftArmH = Math.round(height * 0.3);
  ctx.fillStyle = THEME.cactusMain;
  ctx.fillRect(leftArmX, leftArmY, armW, leftArmH);
  ctx.fillRect(leftArmX, leftArmY + leftArmH - armW, stemX - leftArmX + 2, armW);
  ctx.fillStyle = THEME.cactusHighlight;
  ctx.fillRect(leftArmX + 1, leftArmY + 1, 1.5, Math.max(3, leftArmH - 3));

  // Right arm
  const rightArmX = Math.round(x + width - armW);
  const rightArmY = Math.round(topY + height * 0.22);
  const rightArmH = Math.round(height * 0.34);
  ctx.fillStyle = THEME.cactusMain;
  ctx.fillRect(rightArmX, rightArmY, armW, rightArmH);
  ctx.fillRect(
    stemX + stemW - 1,
    rightArmY + rightArmH - armW,
    rightArmX - (stemX + stemW) + armW,
    armW
  );
  ctx.fillStyle = THEME.cactusDeep;
  ctx.fillRect(rightArmX + armW - 1.5, rightArmY + 1, 1.5, Math.max(3, rightArmH - 2));
}

function drawObstacle(
  ctx: CanvasRenderingContext2D,
  obs: Obstacle,
  groundY: number,
  wingFrame: number
): void {
  if (obs.kind === 'ptero') {
    const sprite = wingFrame === 0 ? PTERO_UP : PTERO_DOWN;
    drawMatrix(
      ctx,
      sprite,
      obs.x,
      obs.y,
      2.6,
      THEME.pteroMain,
      THEME.pteroAccent,
      THEME.bg
    );
    return;
  }

  if (obs.kind === 'cactus-sm' || obs.kind === 'cactus-lg') {
    drawSingleCactus(ctx, obs.x, groundY, obs.width, obs.height);
    return;
  }

  if (obs.kind === 'cactus-pair') {
    const firstW = Math.round(obs.width * 0.52);
    const secondW = Math.round(obs.width * 0.44);
    drawSingleCactus(ctx, obs.x, groundY, firstW, obs.height);
    drawSingleCactus(
      ctx,
      obs.x + firstW + 2,
      groundY,
      secondW,
      Math.round(obs.height * 0.78)
    );
    return;
  }

  // cactus-trio
  const w1 = Math.round(obs.width * 0.32);
  const w2 = Math.round(obs.width * 0.36);
  const w3 = Math.round(obs.width * 0.3);
  drawSingleCactus(ctx, obs.x, groundY, w1, Math.round(obs.height * 0.76));
  drawSingleCactus(ctx, obs.x + w1 + 1, groundY, w2, obs.height);
  drawSingleCactus(
    ctx,
    obs.x + w1 + w2 + 2,
    groundY,
    w3,
    Math.round(obs.height * 0.82)
  );
}

function drawCloud(ctx: CanvasRenderingContext2D, cloud: Cloud): void {
  ctx.fillStyle = THEME.skyDetail;
  const x = Math.round(cloud.x);
  const y = Math.round(cloud.y);
  const w = Math.round(cloud.width);
  ctx.fillRect(x, y + 6, w, 5);
  ctx.fillRect(x + Math.round(w * 0.18), y + 2, Math.round(w * 0.52), 5);
  ctx.fillRect(x + Math.round(w * 0.32), y, Math.round(w * 0.28), 3);
}

function drawMoon(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.save();
  ctx.fillStyle = 'rgba(215, 226, 234, 0.16)';
  ctx.beginPath();
  ctx.arc(x, y, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(x - 5, y - 2, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawRestartButton(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number
): void {
  const size = 38;
  const half = size / 2;
  const x = Math.round(centerX - half);
  const y = Math.round(centerY - half);

  // Rounded badge in ember (manual path for full cross-browser safety)
  const r = 10;
  ctx.save();
  ctx.fillStyle = THEME.cactusMain;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + size - r, y);
  ctx.quadraticCurveTo(x + size, y, x + size, y + r);
  ctx.lineTo(x + size, y + size - r);
  ctx.quadraticCurveTo(x + size, y + size, x + size - r, y + size);
  ctx.lineTo(x + r, y + size);
  ctx.quadraticCurveTo(x, y + size, x, y + size - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fill();

  // Crisp circular reload arrow inside
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(centerX, centerY, 8.5, -Math.PI * 0.35, Math.PI * 1.35);
  ctx.stroke();

  // Arrow head
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(centerX + 5.5, centerY - 12);
  ctx.lineTo(centerX + 10.5, centerY - 6.5);
  ctx.lineTo(centerX + 3.2, centerY - 5.2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

interface TRexCanvasProps {
  isActive: boolean;
  onHighScoreChange: (highScore: number) => void;
}

/**
 * When `isActive` is false, renders a single static preview frame (0 RAF loops, 0 keyboard listeners).
 * When `isActive` is true, starts the requestAnimationFrame loop and scoped keyboard controls.
 */
function TRexCanvas({ isActive, onHighScoreChange }: TRexCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<GameStatus>('ready');

  const stateRef = useRef({
    status: 'ready' as GameStatus,
    worldWidth: 760,
    worldHeight: 220,
    groundY: 184,
    dinoX: 48,
    dinoY: 184 - 44,
    dinoVy: 0,
    isGrounded: true,
    isDucking: false,
    speed: 325,
    score: 0,
    highScore: readStoredHighScore(),
    lastMilestone: 0,
    milestoneFlashTimer: 0,
    distanceSinceSpawn: 0,
    nextSpawnGap: 320,
    animTimer: 0,
    gameOverCooldown: 0,
    obstacles: [] as Obstacle[],
    clouds: [] as Cloud[],
    pebbles: [] as Pebble[],
    stars: [
      { xRatio: 0.24, y: 42, size: 2, phase: 0.2 },
      { xRatio: 0.48, y: 28, size: 2, phase: 1.5 },
      { xRatio: 0.67, y: 50, size: 2, phase: 2.9 },
      { xRatio: 0.82, y: 34, size: 2, phase: 4.1 },
    ] as Star[],
    sparks: [] as Spark[],
  });

  const spawnLandingSparks = useCallback((x: number, groundY: number) => {
    const s = stateRef.current;
    for (let i = 0; i < 4; i++) {
      s.sparks.push({
        x: x + 10 + Math.random() * 14,
        y: groundY - 2,
        vx: -40 - Math.random() * 65,
        vy: -25 - Math.random() * 45,
        life: 0.24 + Math.random() * 0.14,
      });
    }
  }, []);

  const resetRun = useCallback((startImmediately: boolean) => {
    const s = stateRef.current;
    s.obstacles = [];
    s.sparks = [];
    s.score = 0;
    s.lastMilestone = 0;
    s.milestoneFlashTimer = 0;
    s.speed = 325;
    s.distanceSinceSpawn = 0;
    s.nextSpawnGap = 310;
    s.dinoVy = 0;
    s.isGrounded = true;
    s.isDucking = false;
    s.dinoY = s.groundY - 44;
    s.gameOverCooldown = 0;
    s.status = startImmediately ? 'playing' : 'ready';
    setStatus(s.status);
  }, []);

  const triggerJump = useCallback(() => {
    const s = stateRef.current;

    if (s.status === 'ready') {
      resetRun(true);
      s.dinoVy = -620;
      s.isGrounded = false;
      spawnLandingSparks(s.dinoX, s.groundY);
      return;
    }

    if (s.status === 'gameover') {
      if (s.gameOverCooldown <= 0) {
        resetRun(true);
      }
      return;
    }

    if (s.isGrounded) {
      s.isDucking = false;
      s.dinoVy = -620;
      s.isGrounded = false;
      spawnLandingSparks(s.dinoX, s.groundY);
    }
  }, [resetRun, spawnLandingSparks]);

  const setDucking = useCallback((active: boolean) => {
    const s = stateRef.current;
    if (s.status !== 'playing') return;
    s.isDucking = active;
    if (active && !s.isGrounded && s.dinoVy < 420) {
      // Fast-fall when pressing down mid-air
      s.dinoVy = Math.max(s.dinoVy + 380, 420);
    }
  }, []);

  // Scoped keyboard controls: active ONLY while game is unlocked/playing
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        if (!e.repeat) {
          triggerJump();
        }
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        setDucking(true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        setDucking(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isActive, setDucking, triggerJump]);

  // Canvas ResizeObserver + on-demand requestAnimationFrame loop (idle preview = 0 RAF)
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const s = stateRef.current;
    onHighScoreChange(s.highScore);

    const seedEnvironment = (width: number) => {
      s.clouds = [
        { x: width * 0.25, y: 42, width: 46, speedFactor: 0.12 },
        { x: width * 0.62, y: 66, width: 38, speedFactor: 0.09 },
        { x: width * 0.88, y: 36, width: 52, speedFactor: 0.14 },
      ];
      s.pebbles = [];
      const count = Math.max(18, Math.floor(width / 26));
      for (let i = 0; i < count; i++) {
        s.pebbles.push({
          x: Math.random() * width,
          yOffset: 4 + Math.random() * 14,
          width: 2 + Math.floor(Math.random() * 7),
          height: Math.random() > 0.7 ? 2 : 1.5,
        });
      }
    };

    const seedPreviewObstacles = (width: number) => {
      s.obstacles = [
        {
          kind: 'cactus-lg',
          x: Math.round(width * 0.56),
          y: s.groundY - 44,
          width: 24,
          height: 44,
        },
        {
          kind: 'cactus-pair',
          x: Math.round(width * 0.8),
          y: s.groundY - 38,
          width: 38,
          height: 38,
        },
      ];
    };

    const syncCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const cssWidth = Math.max(260, Math.floor(rect.width));
      const cssHeight = cssWidth < 460 ? 196 : 220;

      // Zero-cost hardware blur when locked: render 1 static frame at 0.24x resolution
      // and let the browser bilinearly upscale it (0% CSS filter overhead, 94% less VRAM).
      // When active: cap DPR at 1.5 on mobile to save GPU fill-rate while keeping pixel-art crisp.
      const maxDpr = cssWidth < 640 ? 1.5 : 2;
      const scale = isActive ? Math.min(window.devicePixelRatio || 1, maxDpr) : 0.24;

      const backingW = Math.max(64, Math.round(cssWidth * scale));
      const backingH = Math.max(48, Math.round(cssHeight * scale));

      canvas.width = backingW;
      canvas.height = backingH;
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;

      ctx.setTransform(backingW / cssWidth, 0, 0, backingH / cssHeight, 0, 0);
      ctx.imageSmoothingEnabled = !isActive;

      const widthChanged = Math.abs(s.worldWidth - cssWidth) > 2;
      s.worldWidth = cssWidth;
      s.worldHeight = cssHeight;
      s.groundY = cssHeight - 34;
      s.dinoX = cssWidth < 460 ? 28 : 54;

      if (s.isGrounded) {
        const standH = s.isDucking ? 28 : 44;
        s.dinoY = s.groundY - standH;
      }

      if (widthChanged || s.pebbles.length === 0) {
        seedEnvironment(cssWidth);
      }

      if (!isActive) {
        seedPreviewObstacles(cssWidth);
      }
    };

    // Reset clean state whenever switching between blurred preview and active play
    s.score = 0;
    s.lastMilestone = 0;
    s.milestoneFlashTimer = 0;
    s.speed = 325;
    s.distanceSinceSpawn = 0;
    s.nextSpawnGap = 310;
    s.dinoVy = 0;
    s.isGrounded = true;
    s.isDucking = false;
    s.sparks = [];
    s.gameOverCooldown = 0;
    s.status = 'ready';
    s.obstacles = [];
    setStatus('ready');

    syncCanvasSize();
    const handleResize = () => {
      syncCanvasSize();
      if (!isActive) {
        render();
      }
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    const spawnObstacle = () => {
      const canSpawnPtero = s.score >= 250 && Math.random() < 0.24;
      if (canSpawnPtero) {
        const lanes = [s.groundY - 30, s.groundY - 56, s.groundY - 76];
        const laneY = lanes[Math.floor(Math.random() * lanes.length)];
        s.obstacles.push({
          kind: 'ptero',
          x: s.worldWidth + 24,
          y: laneY,
          width: 42,
          height: 20,
        });
        return;
      }

      const roll = Math.random();
      if (roll < 0.34) {
        const h = 32;
        s.obstacles.push({
          kind: 'cactus-sm',
          x: s.worldWidth + 20,
          y: s.groundY - h,
          width: 18,
          height: h,
        });
      } else if (roll < 0.66) {
        const h = 44;
        s.obstacles.push({
          kind: 'cactus-lg',
          x: s.worldWidth + 20,
          y: s.groundY - h,
          width: 24,
          height: h,
        });
      } else if (roll < 0.88 || s.score < 120) {
        const h = 38;
        s.obstacles.push({
          kind: 'cactus-pair',
          x: s.worldWidth + 20,
          y: s.groundY - h,
          width: 38,
          height: h,
        });
      } else {
        const h = 42;
        s.obstacles.push({
          kind: 'cactus-trio',
          x: s.worldWidth + 20,
          y: s.groundY - h,
          width: 52,
          height: h,
        });
      }
    };

    let rafId = 0;
    let lastTime = performance.now();
    let isVisible = true;

    const startLoop = () => {
      if (!isActive || !isVisible || rafId !== 0) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(step);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const step = (now: number) => {
      rafId = 0;
      if (!isActive || !isVisible) return;

      // Clamp dt to prevent huge jumps after tab switching
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!document.hidden) {
        update(dt);
        render();
      }

      rafId = window.requestAnimationFrame(step);
    };

    const update = (dt: number) => {
      s.animTimer += dt;

      if (s.gameOverCooldown > 0) {
        s.gameOverCooldown = Math.max(0, s.gameOverCooldown - dt);
      }

      if (s.milestoneFlashTimer > 0) {
        s.milestoneFlashTimer = Math.max(0, s.milestoneFlashTimer - dt);
      }

      // Gentle ambient cloud drift even in ready state
      for (const cloud of s.clouds) {
        const drift = s.status === 'playing' ? s.speed * cloud.speedFactor : 10;
        cloud.x -= drift * dt;
        if (cloud.x + cloud.width < -10) {
          cloud.x = s.worldWidth + 20 + Math.random() * 80;
          cloud.y = 26 + Math.random() * 52;
        }
      }

      // Update sparks
      for (let i = s.sparks.length - 1; i >= 0; i--) {
        const p = s.sparks[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 260 * dt;
        p.life -= dt;
        if (p.life <= 0) s.sparks.splice(i, 1);
      }

      if (s.status !== 'playing') return;

      // Progressive speed increase (capped so it stays fair)
      s.speed = Math.min(720, 325 + s.score * 0.34);

      // Score accumulation
      s.score += dt * (s.speed / 30);
      const currentMilestone = Math.floor(s.score / 100);
      if (currentMilestone > s.lastMilestone && currentMilestone > 0) {
        s.lastMilestone = currentMilestone;
        s.milestoneFlashTimer = 0.75;
      }

      // Dino vertical physics
      const dinoHeight = s.isDucking && s.isGrounded ? 28 : 44;
      const dinoWidth = s.isDucking && s.isGrounded ? 56 : 44;

      if (!s.isGrounded) {
        const gravity = s.isDucking ? 2900 : 1920;
        s.dinoVy += gravity * dt;
        s.dinoY += s.dinoVy * dt;

        if (s.dinoY >= s.groundY - dinoHeight) {
          s.dinoY = s.groundY - dinoHeight;
          s.dinoVy = 0;
          s.isGrounded = true;
          spawnLandingSparks(s.dinoX, s.groundY);
        }
      } else {
        s.dinoY = s.groundY - dinoHeight;
      }

      // Ground pebbles scroll
      for (const pebble of s.pebbles) {
        pebble.x -= s.speed * dt;
        if (pebble.x + pebble.width < 0) {
          pebble.x = s.worldWidth + Math.random() * 32;
          pebble.yOffset = 4 + Math.random() * 14;
        }
      }

      // Spawn obstacles with responsive spacing
      s.distanceSinceSpawn += s.speed * dt;
      if (s.distanceSinceSpawn >= s.nextSpawnGap) {
        spawnObstacle();
        s.distanceSinceSpawn = 0;
        const minGap = Math.max(210, s.speed * 0.56);
        const maxGap = Math.max(360, s.speed * 1.08);
        s.nextSpawnGap = minGap + Math.random() * (maxGap - minGap);
      }

      // Move obstacles & check forgiving AABB collision
      const dinoBox = {
        x: s.dinoX + 9,
        y: s.dinoY + 6,
        w: dinoWidth - 18,
        h: dinoHeight - 10,
      };

      for (let i = s.obstacles.length - 1; i >= 0; i--) {
        const obs = s.obstacles[i];
        const speedMultiplier = obs.kind === 'ptero' ? 1.12 : 1;
        obs.x -= s.speed * speedMultiplier * dt;

        if (obs.x + obs.width < -30) {
          s.obstacles.splice(i, 1);
          continue;
        }

        const obsBox = {
          x: obs.x + 4,
          y: obs.y + 4,
          w: Math.max(6, obs.width - 8),
          h: Math.max(6, obs.height - 8),
        };

        const collided =
          dinoBox.x < obsBox.x + obsBox.w &&
          dinoBox.x + dinoBox.w > obsBox.x &&
          dinoBox.y < obsBox.y + obsBox.h &&
          dinoBox.y + dinoBox.h > obsBox.y;

        if (collided) {
          s.status = 'gameover';
          s.gameOverCooldown = 0.28;
          if (Math.floor(s.score) > s.highScore) {
            s.highScore = Math.floor(s.score);
            saveStoredHighScore(s.highScore);
            onHighScoreChange(s.highScore);
          }
          setStatus('gameover');
          break;
        }
      }
    };

    const render = () => {
      const w = s.worldWidth;
      const h = s.worldHeight;

      // Transparent canvas background so it blends seamlessly with the page
      ctx.clearRect(0, 0, w, h);

      // Crescent moon & twinkling stars
      drawMoon(ctx, Math.round(w * 0.2), 54);
      for (const star of s.stars) {
        const alpha = 0.1 + 0.14 * (0.5 + 0.5 * Math.sin(s.animTimer * 2.2 + star.phase));
        ctx.fillStyle = `rgba(215, 226, 234, ${alpha.toFixed(3)})`;
        const sx = Math.round(w * star.xRatio);
        const sy = star.y;
        ctx.fillRect(sx - 2, sy, 5, 1);
        ctx.fillRect(sx, sy - 2, 1, 5);
      }

      // Clouds
      for (const cloud of s.clouds) {
        drawCloud(ctx, cloud);
      }

      // Ground horizon line
      ctx.fillStyle = THEME.ground;
      ctx.fillRect(0, s.groundY, w, 1.5);

      // Ground pebbles
      ctx.fillStyle = THEME.pebble;
      for (const pebble of s.pebbles) {
        ctx.fillRect(
          Math.round(pebble.x),
          Math.round(s.groundY + pebble.yOffset),
          pebble.width,
          pebble.height
        );
      }

      // Landing dust sparks
      for (const p of s.sparks) {
        const alpha = Math.max(0, Math.min(1, p.life * 3));
        ctx.fillStyle = `rgba(255, 90, 31, ${(alpha * 0.7).toFixed(2)})`;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), 2.5, 2.5);
      }

      // Obstacles
      const wingFrame = Math.floor(s.animTimer * 7) % 2;
      for (const obs of s.obstacles) {
        drawObstacle(ctx, obs, s.groundY, wingFrame);
      }

      // T-Rex sprite
      const legFrame = Math.floor(s.animTimer * 12) % 2;
      if (s.status === 'gameover') {
        drawMatrix(
          ctx,
          DINO_DEAD,
          s.dinoX,
          s.dinoY,
          2.2,
          THEME.dinoMain,
          THEME.dinoAccent,
          THEME.dinoEyeBg
        );
      } else if (s.isDucking && s.isGrounded) {
        drawMatrix(
          ctx,
          legFrame === 0 ? DINO_DUCK_1 : DINO_DUCK_2,
          s.dinoX,
          s.dinoY,
          2.25,
          THEME.dinoMain,
          THEME.dinoAccent,
          THEME.dinoEyeBg
        );
      } else if (s.status === 'ready' || !s.isGrounded) {
        drawMatrix(
          ctx,
          DINO_IDLE,
          s.dinoX,
          s.dinoY,
          2.2,
          THEME.dinoMain,
          THEME.dinoAccent,
          THEME.dinoEyeBg
        );
      } else {
        drawMatrix(
          ctx,
          legFrame === 0 ? DINO_RUN_1 : DINO_RUN_2,
          s.dinoX,
          s.dinoY,
          2.2,
          THEME.dinoMain,
          THEME.dinoAccent,
          THEME.dinoEyeBg
        );
      }

      // Score HUD (Top-Right, Chrome Dino style)
      const isCompact = w < 420;
      ctx.font = `700 ${isCompact ? 13 : 15}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';

      const currentStr = formatScore(s.score);
      const hiStr = `HI ${formatScore(Math.max(s.highScore, Math.floor(s.score)))}`;

      const isFlashing =
        s.milestoneFlashTimer > 0 && Math.floor(s.milestoneFlashTimer * 10) % 2 === 0;

      ctx.fillStyle = isFlashing ? THEME.scoreFlash : THEME.scoreMain;
      ctx.fillText(currentStr, w - 16, 16);

      ctx.fillStyle = THEME.scoreHi;
      ctx.fillText(hiStr, w - (isCompact ? 76 : 86), 16);

      // Ready prompt overlay (only shown when unlocked/active, not under the blurred slider)
      if (isActive && s.status === 'ready') {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = THEME.overlayText;
        ctx.font = `700 ${isCompact ? 12 : 14}px Kanit, system-ui, sans-serif`;
        ctx.fillText(
          isCompact ? 'TAP LAYAR UNTUK MULAI' : 'TEKAN SPASI / TAP LAYAR UNTUK MULAI',
          w / 2,
          h * 0.42
        );

        ctx.fillStyle = THEME.overlaySub;
        ctx.font = `500 ${isCompact ? 10 : 11}px Kanit, system-ui, sans-serif`;
        ctx.fillText('LOMPATI KAKTUS & HINDARI RINTANGAN', w / 2, h * 0.54);
      }

      // Game Over overlay
      if (isActive && s.status === 'gameover') {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = THEME.overlayText;
        ctx.font = `800 ${isCompact ? 15 : 18}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillText('G A M E   O V E R', w / 2, h * 0.36);

        drawRestartButton(ctx, w / 2, h * 0.57);
      }
    };

    // Draw initial frame immediately; only run RAF loop while active AND visible on screen
    render();

    let io: IntersectionObserver | null = null;
    if (isActive && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          isVisible = entry.isIntersecting;
          if (isVisible) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 }
      );
      io.observe(container);
    } else if (isActive) {
      startLoop();
    }

    return () => {
      stopLoop();
      ro.disconnect();
      io?.disconnect();
    };
  }, [isActive, onHighScoreChange, spawnLandingSparks]);

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isActive) return;
    e.preventDefault();
    triggerJump();
  };

  return (
    <div className="space-y-3">
      {/* Responsive Borderless Canvas (zero CSS filter — blur is baked via low-res preview) */}
      <div ref={containerRef} className="relative w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          onPointerDown={handleCanvasPointerDown}
          style={{ touchAction: 'manipulation' }}
          role="img"
          aria-label="Kanvas mini game T-Rex Runner. Tekan Spasi, Panah Atas, atau ketuk layar untuk melompat."
          className={`block w-full select-none transition-opacity duration-300 ease-out ${
            isActive ? 'cursor-pointer opacity-100' : 'pointer-events-none opacity-65'
          }`}
        />
      </div>

      {/* Bottom Controls Bar: shown when game is active */}
      <div
        className={`flex flex-col gap-3 transition-opacity duration-300 sm:flex-row sm:items-center sm:justify-between ${
          isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!isActive}
      >
        <p className="text-xs text-mist/55">
          <span className="hidden sm:inline">
            Kontrol:{' '}
            <kbd className="rounded border border-mist/20 bg-ink px-1.5 py-0.5 font-mono text-[10px] text-paper">
              Space
            </kbd>{' '}
            /{' '}
            <kbd className="rounded border border-mist/20 bg-ink px-1.5 py-0.5 font-mono text-[10px] text-paper">
              ↑
            </kbd>{' '}
            Lompat ·{' '}
            <kbd className="rounded border border-mist/20 bg-ink px-1.5 py-0.5 font-mono text-[10px] text-paper">
              ↓
            </kbd>{' '}
            Menunduk / Turun Cepat
          </span>
          <span className="sm:hidden">
            Ketuk kanvas atau gunakan tombol di bawah untuk bermain.
          </span>
        </p>

        {/* Mobile Touch Buttons + Quick Restart */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              triggerJump();
            }}
            style={{ touchAction: 'manipulation' }}
            className="inline-flex flex-1 select-none items-center justify-center gap-1.5 rounded-full border border-ember/40 bg-ember/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-paper active:scale-95 active:bg-ember active:text-white sm:hidden"
          >
            <ArrowUp className="h-3.5 w-3.5 text-ember" />
            <span>{status === 'gameover' ? 'Ulangi' : 'Lompat'}</span>
          </button>

          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              setDucking(true);
            }}
            onPointerUp={() => setDucking(false)}
            onPointerLeave={() => setDucking(false)}
            onPointerCancel={() => setDucking(false)}
            style={{ touchAction: 'manipulation' }}
            className="inline-flex flex-1 select-none items-center justify-center gap-1.5 rounded-full border border-mist/15 bg-ink px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-mist/80 active:scale-95 active:border-ember active:text-white sm:hidden"
          >
            <ArrowDown className="h-3.5 w-3.5 text-ember" />
            <span>Nunduk</span>
          </button>

          {status === 'gameover' && (
            <button
              type="button"
              onClick={() => resetRun(true)}
              style={{ touchAction: 'manipulation' }}
              className="hidden select-none items-center gap-1.5 rounded-full border border-ember/40 bg-ember/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-ember hover:text-white sm:inline-flex"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Main Lagi</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function TRexGame() {
  const [isActive, setIsActive] = useState(false);
  const [sliderKey, setSliderKey] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => readStoredHighScore());
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const handleUnlock = useCallback(() => {
    setIsActive(true);
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      scrollTimerRef.current = null;
    }, 80);
  }, []);

  const handleClose = useCallback(() => {
    setIsActive(false);
    setSliderKey((prev) => prev + 1);
  }, []);

  return (
    <div ref={sectionRef} className="mb-12 pt-4">
      {/* Header Bar (Always visible, borderless) */}
      <div className="flex items-center justify-between gap-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ember/10 text-ember">
            <Gamepad2 className="h-4 w-4" />
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ember">
              Arcade Break
            </p>
            {highScore > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-ink-soft/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-mist/80">
                <Trophy className="h-3 w-3 text-ember" />
                HI {formatScore(highScore)}
              </span>
            )}
          </div>
        </div>

        {/* Close Button appears only while game is active */}
        <AnimatePresence>
          {isActive && (
            <motion.button
              key="close-game-btn"
              type="button"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.2 }}
              onClick={handleClose}
              style={{ touchAction: 'manipulation' }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-soft/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-mist/80 transition-colors hover:bg-ink-soft hover:text-white"
            >
              <X className="h-3.5 w-3.5 text-ember" />
              <span>Tutup Game</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Game Stage: Blurred Static Preview + SlideCommit Overlay -> Clear Active Game */}
      <div className="relative pt-1">
        <TRexCanvas isActive={isActive} onHighScoreChange={setHighScore} />

        <AnimatePresence>
          {!isActive && (
            <motion.div
              key="slide-to-play-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-4 pb-6 text-center"
            >
              <p className="text-xs font-medium tracking-wide text-mist/80 sm:text-sm">
                Butuh jeda sebentar? Geser tombol di bawah untuk mulai bermain.
              </p>

              <SlideCommit
                key={sliderKey}
                label="Push to Play"
                doneLabel="Let's Go!"
                errorLabel="Coba lagi"
                onDone={handleUnlock}
                trackColor="rgba(20, 20, 22, 0.92)"
                handleColor="#ff5a1f"
                successColor="#ff5a1f"
                dangerColor="#e5484d"
                width={280}
                height={56}
                radius={28}
                speed={50}
                returnBounce={0.38}
                landingDip={0.026}
                holdMs={380}
                outcome="resolve"
                latency={340}
                disabled={false}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
