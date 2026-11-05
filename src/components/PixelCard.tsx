import { useRef, useEffect, useCallback, type ReactNode } from "react";

export interface PixelCardProps {
  /** Pixel grid gap in px (smaller = denser) */
  gap?: number;
  /** Animation speed factor (higher = faster fade) */
  speed?: number;
  /** Array of hex colour strings for random pixel fills */
  colors?: string[];
  /** Pixel square size in px */
  pixelSize?: number;
  /** Radius in px for the cursor-following spotlight */
  spotlightRadius?: number;
  /** Extra CSS class names forwarded to the outer wrapper */
  className?: string;
  children?: ReactNode;
}

/* ── Pixel data stored per-cell ── */
interface Pixel {
  x: number;
  y: number;
  color: string;
  /** Resting opacity when no spotlight is nearby */
  baseAlpha: number;
  /** Current rendered opacity (smoothly interpolated) */
  currentAlpha: number;
}

/**
 * PixelCard — interactive canvas-backed pixel-grid hover effect.
 *
 * A translucent canvas is layered behind `children`. On hover a small spotlight
 * follows the cursor, gently lighting nearby pixel cells. The effect fades in
 * when the card enters the viewport (IntersectionObserver) and is completely
 * disabled for users who prefer reduced motion.
 *
 * Implementation adapted from the React Bits PixelCard reference.
 */
export default function PixelCard({
  gap = 6,
  speed = 0.08,
  colors = ["#1E2D5C", "#BF1020"],
  pixelSize = 3,
  spotlightRadius = 100,
  className = "",
  children,
}: PixelCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* Mutable refs that the rAF loop can read without causing re-renders */
  const mouseRef = useRef({ x: -9999, y: -9999, targetX: -9999, targetY: -9999 });
  const hoveredRef = useRef(false);
  const visibleRef = useRef(false);
  const pixelsRef = useRef<Pixel[]>([]);
  const rafRef = useRef<number>(0);
  const reducedMotionRef = useRef(false);

  /* ── Build the pixel grid to fill the canvas ── */
  const initPixels = useCallback(
    (width: number, height: number) => {
      const step = pixelSize + gap;
      const cols = Math.floor(width / step);
      const rows = Math.floor(height / step);
      const offsetX = (width - cols * step) / 2;
      const offsetY = (height - rows * step) / 2;
      const arr: Pixel[] = [];

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          arr.push({
            x: offsetX + c * step,
            y: offsetY + r * step,
            color: colors[Math.floor(Math.random() * colors.length)] ?? "#1E2D5C",
            baseAlpha: Math.random() * 0.06 + 0.02,
            currentAlpha: 0,
          });
        }
      }
      pixelsRef.current = arr;
    },
    [gap, pixelSize, colors],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    /* Detect prefers-reduced-motion */
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mql.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mql.addEventListener("change", onMotionChange);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    /* Size the canvas to match the container's CSS dimensions */
    const syncSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = container.offsetWidth;
      const h = container.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initPixels(w, h);
    };
    syncSize();

    const ro = new ResizeObserver(syncSize);
    ro.observe(container);

    /* ── IntersectionObserver for intro-reveal ── */
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry) visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.15 },
    );
    io.observe(container);

    /* ── rAF render loop ── */
    const render = () => {
      const w = container.offsetWidth;
      const h = container.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      if (reducedMotionRef.current) {
        /* Still render the static base pattern at low opacity */
        for (const p of pixelsRef.current) {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.baseAlpha;
          ctx.fillRect(p.x, p.y, pixelSize, pixelSize);
        }
        rafRef.current = requestAnimationFrame(render);
        return;
      }

      /* Smooth lerp of spotlight position */
      const m = mouseRef.current;
      m.x += (m.targetX - m.x) * speed;
      m.y += (m.targetY - m.y) * speed;

      const isHovered = hoveredRef.current;
      const isVisible = visibleRef.current;

      for (const p of pixelsRef.current) {
        let targetAlpha = isVisible ? p.baseAlpha : 0;

        if (isHovered) {
          const dx = m.x - p.x;
          const dy = m.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < spotlightRadius) {
            const proximity = 1 - dist / spotlightRadius;
            targetAlpha = Math.min(1, p.baseAlpha + proximity * 0.55);
          }
        }

        /* Ease toward target */
        p.currentAlpha += (targetAlpha - p.currentAlpha) * 0.08;

        if (p.currentAlpha > 0.005) {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.currentAlpha;
          ctx.fillRect(p.x, p.y, pixelSize, pixelSize);
        }
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      io.disconnect();
      mql.removeEventListener("change", onMotionChange);
    };
  }, [gap, speed, colors, pixelSize, spotlightRadius, initPixels]);

  /* ── Mouse handlers ── */
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current.targetX = e.clientX - rect.left;
    mouseRef.current.targetY = e.clientY - rect.top;
  }, []);

  const handleMouseEnter = useCallback(() => {
    hoveredRef.current = true;
  }, []);

  const handleMouseLeave = useCallback(() => {
    hoveredRef.current = false;
    mouseRef.current.targetX = -9999;
    mouseRef.current.targetY = -9999;
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`pixel-card-wrapper ${className}`}
    >
      {/* Background pixel canvas — no pointer events, sits behind content */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Card content — above the canvas */}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

