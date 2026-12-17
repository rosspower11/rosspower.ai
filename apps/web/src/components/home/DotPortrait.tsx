"use client";

import { useEffect, useRef } from "react";

type Dot = {
  /** Where it belongs. */
  x: number;
  y: number;
  /** Brightness of the photo there, 0 to 1. */
  l: number;
  /** 1, falling to 0 towards the foot of the picture. */
  edge: number;
  /** Where it is now, and how fast it is moving. */
  px: number;
  py: number;
  vx: number;
  vy: number;
  /** Where it drifts to when the picture comes apart. */
  jx: number;
  jy: number;
  delay: number;
  seed: number;
  r: number;
  a: number;
};

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Ross's portrait drawn as a field of dots, in the dot language of aipowered.xyz and aip100.com
 * (their hero is a sphere of dots; this site's is him). Each dot's size follows the photo's light:
 * on charcoal the bright parts are large, on paper the dark parts are.
 * The dots gather on arrival, part around the pointer, catch a slow sweep of light, and drift
 * apart as the hero scrolls away. With reduced motion it is a still picture.
 */
export function DotPortrait({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!host || !canvas || !ctx) return;

    const root = document.documentElement;
    const still = !root.classList.contains("anim");
    let dots: Dot[] = [];
    let w = 0;
    let h = 0;
    let gap = 6;
    let dpr = 1;
    let color = "#f0eee9";
    let dark = true;
    let raf = 0;
    let last = 0;
    let time = 0;
    const formedAt = still ? -10 : 0.35;
    let loosen = 0;
    let visible = false;
    let disposed = false;
    const pointer = { x: 0, y: 0, active: false, moved: 0 };

    const img = new Image();
    img.decoding = "async";

    const readTheme = () => {
      color = getComputedStyle(canvas).color;
      const rgb = color.match(/[\d.]+/g)?.map(Number) ?? [240, 238, 233];
      // Light ink means a dark ground.
      dark = (rgb[0] + rgb[1] + rgb[2]) / 3 > 128;
      for (const d of dots) shade(d);
    };

    /** A dot's resting size and strength, from the photo's brightness there. */
    const shade = (d: Dot) => {
      const v = dark ? Math.pow(d.l, 0.85) : Math.pow(1 - d.l, 1.1);
      // The dark parts (hair, shirt) keep a small dot, so the whole figure reads; the foot fades out.
      d.r = gap * 0.47 * (0.24 + 0.76 * v);
      d.a = (0.3 + 0.7 * v) * d.edge;
    };

    const build = () => {
      const rect = host.getBoundingClientRect();
      w = Math.round(rect.width);
      h = Math.round(rect.height);
      if (!w || !h || !img.naturalWidth) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gap = w < 340 ? 5 : 6;
      const cols = Math.floor(w / gap);
      const rows = Math.floor(h / gap);

      const sample = document.createElement("canvas");
      sample.width = cols;
      sample.height = rows;
      const sctx = sample.getContext("2d", { willReadFrequently: true });
      if (!sctx) return;
      // Head and shoulders: the top of the photo, cropped to the box's shape.
      const sw = img.naturalWidth;
      const sh = Math.min(img.naturalHeight, (sw * rows) / cols);
      sctx.drawImage(img, 0, img.naturalHeight * 0.04, sw, sh, 0, 0, cols, rows);
      let data: Uint8ClampedArray;
      try {
        data = sctx.getImageData(0, 0, cols, rows).data;
      } catch {
        return;
      }

      const first = dots.length === 0;
      const cx = w / 2;
      const cy = h * 0.42;
      const reach = Math.hypot(w, h) * 0.6;
      const next: Dot[] = [];
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = (row * cols + col) * 4;
          if (data[i + 3] < 110) continue;
          // Stretch the photo's range a little so the face holds its shape in dots.
          const l = smooth(0.04, 0.88, (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255);
          // Every other row sits half a step across, as in a printed halftone.
          const x = (col + (row % 2 ? 0.75 : 0.25)) * gap;
          const y = (row + 0.5) * gap;
          const angle = Math.random() * Math.PI * 2;
          const far = 40 + Math.random() * 220;
          const d: Dot = {
            x,
            y,
            l,
            edge: 1 - smooth(0.74, 1, row / rows),
            px: x,
            py: y,
            vx: 0,
            vy: 0,
            jx: Math.cos(angle) * far,
            jy: Math.sin(angle) * far - 50,
            delay: Math.random() * 0.4 + (Math.hypot(x - cx, y - cy) / reach) * 0.7,
            seed: Math.random() * 1000,
            r: 0,
            a: 0,
          };
          shade(d);
          if (first && !still) {
            d.px = x + d.jx;
            d.py = y + d.jy;
          }
          next.push(d);
        }
      }
      dots = next;
      if (still) draw();
    };

    const step = (dt: number) => {
      const formed = time - formedAt;
      const near = pointer.active && time - pointer.moved < 1.2;
      for (const d of dots) {
        if (formed < d.delay) {
          d.px += Math.sin(time * 0.7 + d.seed) * 9 * dt;
          d.py += Math.cos(time * 0.55 + d.seed * 1.7) * 9 * dt;
          continue;
        }
        let ax = (d.x + d.jx * loosen - d.px) * 30 - d.vx * 9.6;
        let ay = (d.y + d.jy * loosen - d.py) * 30 - d.vy * 9.6;
        if (near) {
          const dx = d.px - pointer.x;
          const dy = d.py - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 16900 && d2 > 0.01) {
            const dist = Math.sqrt(d2);
            const push = (1 - dist / 130) ** 2 * 4200;
            ax += (dx / dist) * push;
            ay += (dy / dist) * push;
          }
        }
        d.vx += ax * dt;
        d.vy += ay * dt;
        d.px += d.vx * dt;
        d.py += d.vy * dt;
      }
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      const formed = time - formedAt;
      const fade = 1 - 0.92 * smooth(0.3, 1, loosen);
      // A band of light crosses the picture from the top left every few seconds.
      const sweep = still ? -9 : ((time * 0.16) % 1.9) - 0.45;
      const span = w + h;
      for (let bucket = 0; bucket < 10; bucket++) {
        let any = false;
        ctx.beginPath();
        for (const d of dots) {
          const arrived = still ? 1 : smooth(0, 0.7, formed - d.delay);
          const along = (d.x * 0.55 + d.y) / span;
          const lit = Math.exp(-(((along - sweep) / 0.07) ** 2));
          const breath = still ? 1 : 1 + 0.05 * Math.sin(time * 0.9 + d.seed);
          const a = clamp((d.a * (0.35 + 0.65 * arrived) + 0.35 * lit) * fade);
          if (a < 0.02 || Math.min(9, Math.floor(a * 10)) !== bucket) continue;
          const r = d.r * (0.6 + 0.4 * arrived) * breath * (1 + 0.3 * lit);
          if (r < 0.25) continue;
          ctx.moveTo(d.px + r, d.py);
          ctx.arc(d.px, d.py, r, 0, Math.PI * 2);
          any = true;
        }
        if (any) {
          ctx.globalAlpha = (bucket + 0.6) / 10;
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      // Real time, so a slow or throttled tab still gathers on schedule; the springs take it in small steps.
      let dt = last ? Math.min((now - last) / 1000, 0.5) : 0.016;
      last = now;
      while (dt > 0) {
        const part = Math.min(dt, 0.033);
        time += part;
        step(part);
        dt -= part;
      }
      draw();
    };
    const start = () => {
      if (still) draw();
      else if (!raf && visible && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    img.onload = () => {
      if (disposed) return;
      readTheme();
      build();
      start();
    };
    img.src = src;

    const sizes = new ResizeObserver(() => {
      const rect = host.getBoundingClientRect();
      if (Math.round(rect.width) !== w || Math.round(rect.height) !== h) {
        const wasEmpty = dots.length === 0;
        build();
        // After a resize the picture is simply there, not gathered again.
        if (!wasEmpty)
          for (const d of dots) {
            d.px = d.x;
            d.py = d.y;
          }
      }
    });
    sizes.observe(host);
    const seen = new IntersectionObserver(
      (entries) => {
        visible = entries[entries.length - 1].isIntersecting;
        if (visible) start();
        else stop();
      },
      { rootMargin: "80px" },
    );
    seen.observe(host);
    const themes = new MutationObserver(() => {
      readTheme();
      if (still) draw();
    });
    themes.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      pointer.moved = time;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onScroll = () => {
      const rect = host.getBoundingClientRect();
      const gone = clamp(-rect.top / (rect.height * 0.75));
      loosen = 1 - Math.pow(1 - gone, 3);
    };
    document.addEventListener("visibilitychange", onVisibility);
    if (!still) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    return () => {
      disposed = true;
      stop();
      sizes.disconnect();
      seen.disconnect();
      themes.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [src]);

  return (
    <div ref={hostRef} role="img" aria-label={alt} className={className}>
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full text-ink" />
    </div>
  );
}
