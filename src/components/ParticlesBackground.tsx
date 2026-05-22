"use client";

import { useEffect, useRef } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";

const ACCENT_RGB: Record<string, [number, number, number]> = {
  cyan:   [6,   182, 212],
  violet: [139, 92,  246],
  orange: [249, 115, 22 ],
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const MAX_LINK_DIST = 130;
const SPEED = 0.32;

function newParticle(w: number, h: number): Particle {
  const angle = Math.random() * Math.PI * 2;
  const speed = Math.random() * SPEED + 0.08;
  return {
    x:  Math.random() * w,
    y:  Math.random() * h,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    r:  Math.random() * 1.4 + 0.4,
  };
}

export default function ParticlesBackground() {
  const themeColor = useSettingsStore((s) => s.themeColor);
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const colorRef   = useRef<[number, number, number]>(ACCENT_RGB[themeColor] ?? [6, 182, 212]);
  const animRef    = useRef<number>(0);

  useEffect(() => {
    colorRef.current = ACCENT_RGB[themeColor] ?? [6, 182, 212];
  }, [themeColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let particles: Particle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width  = parent.offsetWidth;
      canvas.height = parent.offsetHeight;
      const count = Math.max(50, Math.floor((canvas.width * canvas.height) / 16000));
      particles = Array.from({ length: count }, () => newParticle(canvas.width, canvas.height));
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    let last = 0;

    const draw = (ts: number) => {
      animRef.current = requestAnimationFrame(draw);
      if (ts - last < 33) return; // ~30 fps
      last = ts;

      const { width: w, height: h } = canvas;
      const [r, g, b] = colorRef.current;

      ctx.clearRect(0, 0, w, h);

      // Move particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0)  p.x = w;
        if (p.x > w)  p.x = 0;
        if (p.y < 0)  p.y = h;
        if (p.y > h)  p.y = 0;
      }

      // Connections
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x;
          const dy   = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_LINK_DIST) {
            const alpha = (1 - dist / MAX_LINK_DIST) * 0.13;
            ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Dots
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},0.22)`;
        ctx.fill();
      }
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
