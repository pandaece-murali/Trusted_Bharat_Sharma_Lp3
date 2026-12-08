"use client";

import { useEffect, useRef } from "react";

interface Candle {
  o: number;
  c: number;
  h: number;
  l: number;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  tw: number;
  ts: number;
}

function nextCandle(prev: number): Candle {
  const drift = (Math.random() - 0.47) * 3.2;
  const o = prev;
  const c = Math.max(40, Math.min(160, o + drift));
  const h = Math.max(o, c) + Math.random() * 1.8;
  const l = Math.min(o, c) - Math.random() * 1.8;
  return { o, c, h, l };
}

function seededCandles(count: number, start = 100): Candle[] {
  const candles: Candle[] = [];
  let price = start;
  for (let i = 0; i < count; i++) {
    const candle = nextCandle(price);
    candles.push(candle);
    price = candle.c;
  }
  return candles;
}

function makeParticles(n: number, w: number, h: number): Particle[] {
  const arr: Particle[] = [];
  for (let i = 0; i < n; i++) {
    arr.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.4,
      vy: -(Math.random() * 0.35 + 0.08),
      vx: (Math.random() - 0.5) * 0.15,
      tw: Math.random() * Math.PI * 2,
      ts: Math.random() * 0.03 + 0.01,
    });
  }
  return arr;
}

function drawCandles(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  candles: Candle[],
  offset: number,
  opts: {
    candleWidth: number;
    gap: number;
    top: number;
    bottom: number;
    alpha: number;
  }
) {
  const cw = opts.candleWidth;
  const gap = opts.gap;
  const step = cw + gap;
  let min = Infinity;
  let max = -Infinity;
  candles.forEach((k) => {
    if (k.l < min) min = k.l;
    if (k.h > max) max = k.h;
  });
  const top = h * opts.top;
  const bottom = h * opts.bottom;
  const range = max - min || 1;
  const y = (v: number) => bottom - ((v - min) / range) * (bottom - top);

  ctx.beginPath();
  const ma: number[] = [];
  for (let m = 0; m < candles.length; m++) {
    const from = Math.max(0, m - 6);
    let sum = 0;
    for (let n = from; n <= m; n++) sum += candles[n].c;
    ma.push(sum / (m - from + 1));
  }
  ma.forEach((v, i) => {
    const x = i * step - offset + cw / 2;
    if (i === 0) ctx.moveTo(x, y(v));
    else ctx.lineTo(x, y(v));
  });
  ctx.strokeStyle = `rgba(245, 215, 122,${opts.alpha * 0.9})`;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  candles.forEach((k, i) => {
    const x = i * step - offset;
    if (x < -step || x > w + step) return;
    const up = k.c >= k.o;
    const a = opts.alpha;
    ctx.strokeStyle = up
      ? `rgba(245, 215, 122,${a})`
      : `rgba(150, 120, 60,${a})`;
    ctx.fillStyle = up
      ? `rgba(212, 175, 55,${a * 0.85})`
      : `rgba(40, 32, 18,${Math.min(1, a * 2.2)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + cw / 2, y(k.h));
    ctx.lineTo(x + cw / 2, y(k.l));
    ctx.stroke();
    const bt = y(Math.max(k.o, k.c));
    const bh = Math.max(1.5, Math.abs(y(k.o) - y(k.c)));
    ctx.fillRect(x, bt, cw, bh);
    ctx.strokeRect(x + 0.5, bt + 0.5, cw - 1, bh - 1);
  });
}

interface CanvasSceneProps {
  scene: "hero" | "mini";
  className?: string;
}

export function CanvasScene({ scene, className }: CanvasSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let rafId = 0;
    let visible = scene === "hero";

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
      });
      io.observe(canvas);
    } else {
      visible = true;
    }

    if (scene === "hero") {
      const small = w < 640;
      const opts = {
        candleWidth: small ? 8 : 12,
        gap: small ? 6 : 9,
        top: 0.3,
        bottom: 0.85,
        alpha: 0.22,
      };
      const step = opts.candleWidth + opts.gap;
      const candles = seededCandles(Math.ceil(w / step) + 4, 100);
      let offset = 0;
      let particles = makeParticles(small ? 40 : 90, w, h);

      const frame = () => {
        ctx.clearRect(0, 0, w, h);
        const needed = Math.ceil(w / step) + 4;
        while (candles.length < needed) {
          candles.push(nextCandle(candles[candles.length - 1].c));
        }
        drawCandles(ctx, w, h, candles, offset, opts);

        particles.forEach((p) => {
          p.tw += p.ts;
          const glow = 0.35 + Math.sin(p.tw) * 0.3;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(245, 215, 122,${Math.max(0.05, glow)})`;
          ctx.shadowColor = "rgba(245, 215, 122, 0.9)";
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;
          if (!reduceMotion) {
            p.y += p.vy;
            p.x += p.vx;
            if (p.y < -10) {
              p.y = h + 10;
              p.x = Math.random() * w;
            }
            if (p.x < -10) p.x = w + 10;
            if (p.x > w + 10) p.x = -10;
          }
        });

        if (!reduceMotion) {
          offset += 0.35;
          if (offset >= step) {
            offset -= step;
            candles.shift();
            candles.push(nextCandle(candles[candles.length - 1].c));
          }
        }
      };

      const onResize = () => {
        resize();
        particles = makeParticles(w < 640 ? 40 : 90, w, h);
        frame();
      };
      window.addEventListener("resize", onResize);

      const loop = () => {
        if (visible && !document.hidden) frame();
        if (!reduceMotion) rafId = window.requestAnimationFrame(loop);
      };
      frame();
      if (!reduceMotion) rafId = window.requestAnimationFrame(loop);

      return () => {
        window.removeEventListener("resize", onResize);
        io?.disconnect();
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    } else {
      const opts = {
        candleWidth: 9,
        gap: 6,
        top: 0.08,
        bottom: 0.92,
        alpha: 0.9,
      };
      const step = opts.candleWidth + opts.gap;
      const candles = seededCandles(Math.ceil(w / step) + 3, 100);
      let offset = 0;

      const frame = () => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(212, 175, 55, 0.08)";
        ctx.lineWidth = 1;
        for (let g = 1; g < 5; g++) {
          const gy = Math.round((h / 5) * g) + 0.5;
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
          ctx.stroke();
        }
        const needed = Math.ceil(w / step) + 3;
        while (candles.length < needed) {
          candles.push(nextCandle(candles[candles.length - 1].c));
        }
        drawCandles(ctx, w, h, candles, offset, opts);
        if (!reduceMotion) {
          offset += 0.25;
          if (offset >= step) {
            offset -= step;
            candles.shift();
            candles.push(nextCandle(candles[candles.length - 1].c));
          }
        }
      };

      const onResize = () => {
        resize();
        frame();
      };
      window.addEventListener("resize", onResize);

      const loop = () => {
        if (visible && !document.hidden) frame();
        if (!reduceMotion) rafId = window.requestAnimationFrame(loop);
      };
      frame();
      if (!reduceMotion) rafId = window.requestAnimationFrame(loop);

      return () => {
        window.removeEventListener("resize", onResize);
        io?.disconnect();
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }
  }, [scene]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
