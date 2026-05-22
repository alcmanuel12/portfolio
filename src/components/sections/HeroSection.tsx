"use client";

import { useRef, useCallback } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useT } from "@/hooks/useT";

const SPRING = { damping: 25, stiffness: 120 };

const FADE = (delay = 0) => ({
  hidden:  { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1], delay },
  },
});

export default function HeroSection() {
  const t          = useT();
  const sectionRef = useRef<HTMLElement>(null);

  const mX = useMotionValue(0.5);
  const mY = useMotionValue(0.5);

  // Layer: dot grid (deepest)
  const rawGridX = useTransform(mX, [0, 1], [-30, 30]);
  const rawGridY = useTransform(mY, [0, 1], [-30, 30]);
  const gridX    = useSpring(rawGridX, SPRING);
  const gridY    = useSpring(rawGridY, SPRING);

  // Layer: accent glow blob
  const rawBlobX = useTransform(mX, [0, 1], [-25, 25]);
  const rawBlobY = useTransform(mY, [0, 1], [-25, 25]);
  const blobX    = useSpring(rawBlobX, SPRING);
  const blobY    = useSpring(rawBlobY, SPRING);

  // Layer: ring 1 (inverted Y for depth illusion)
  const rawR1X = useTransform(mX, [0, 1], [-20, 20]);
  const rawR1Y = useTransform(mY, [0, 1], [20, -20]);
  const r1X    = useSpring(rawR1X, SPRING);
  const r1Y    = useSpring(rawR1Y, SPRING);

  // Layer: ring 2 (opposite direction)
  const rawR2X = useTransform(mX, [0, 1], [16, -16]);
  const rawR2Y = useTransform(mY, [0, 1], [-16, 16]);
  const r2X    = useSpring(rawR2X, SPRING);
  const r2Y    = useSpring(rawR2Y, SPRING);

  // Layer: accent dots (inverted Y)
  const rawDotX = useTransform(mX, [0, 1], [-14, 14]);
  const rawDotY = useTransform(mY, [0, 1], [14, -14]);
  const dotX    = useSpring(rawDotX, SPRING);
  const dotY    = useSpring(rawDotY, SPRING);

  // Layer: text content (closest, most subtle)
  const rawTxtX = useTransform(mX, [0, 1], [-6, 6]);
  const rawTxtY = useTransform(mY, [0, 1], [-6, 6]);
  const txtX    = useSpring(rawTxtX, SPRING);
  const txtY    = useSpring(rawTxtY, SPRING);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      mX.set((e.clientX - rect.left) / rect.width);
      mY.set((e.clientY - rect.top) / rect.height);
    },
    [mX, mY],
  );

  const handleMouseLeave = useCallback(() => {
    mX.set(0.5);
    mY.set(0.5);
  }, [mX, mY]);

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-16"
    >
      {/* Dot grid */}
      <motion.div
        style={{ x: gridX, y: gridY }}
        aria-hidden
        className="pointer-events-none absolute inset-[-40px] opacity-[0.028]"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage: "radial-gradient(circle, #e4e4e7 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </motion.div>

      {/* Accent glow blob */}
      <motion.div
        style={{ x: blobX, y: blobY }}
        aria-hidden
        className="pointer-events-none absolute left-[35%] top-[30%] h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:var(--accent)] opacity-[0.045] blur-[120px]"
      />

      {/* Ring 1 — large, top-right */}
      <motion.div
        style={{ x: r1X, y: r1Y }}
        aria-hidden
        className="pointer-events-none absolute -right-16 top-[12%] h-80 w-80 rounded-full border border-[color:var(--accent)]/[0.07]"
      />

      {/* Ring 2 — smaller, bottom-left */}
      <motion.div
        style={{ x: r2X, y: r2Y }}
        aria-hidden
        className="pointer-events-none absolute -left-8 bottom-[22%] h-52 w-52 rounded-full border border-zinc-700/20"
      />

      {/* Accent dot cluster */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        aria-hidden
        className="pointer-events-none absolute right-[8%] bottom-[30%]"
      >
        <div className="grid grid-cols-5 gap-3">
          {Array.from({ length: 20 }).map((_, i) => (
            <span
              key={i}
              className="block h-[3px] w-[3px] rounded-full bg-[color:var(--accent)] opacity-25"
            />
          ))}
        </div>
      </motion.div>

      {/* Text content — closest layer */}
      <motion.div
        style={{ x: txtX, y: txtY }}
        className="relative z-10 mx-auto w-full max-w-5xl"
      >
        <motion.span
          variants={FADE(0)}
          initial="hidden"
          animate="visible"
          className="text-sm font-medium tracking-wide text-[color:var(--accent)]"
        >
          Full Stack Developer
        </motion.span>

        <motion.h1
          variants={FADE(0.1)}
          initial="hidden"
          animate="visible"
          className="mt-5 text-5xl font-bold leading-[1.08] tracking-tight text-zinc-100 sm:text-6xl lg:text-7xl"
        >
          <span className="text-zinc-400">{t.hero.line1}</span>
          <br />
          {t.hero.line2}
        </motion.h1>

        <motion.p
          variants={FADE(0.2)}
          initial="hidden"
          animate="visible"
          className="mt-7 max-w-xl text-lg leading-8 text-zinc-500"
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          variants={FADE(0.3)}
          initial="hidden"
          animate="visible"
          className="mt-9 flex flex-wrap gap-4"
        >
          <a
            href="#projects"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[color:var(--accent)] px-7 text-sm font-semibold text-zinc-950 transition hover:brightness-110"
          >
            {t.hero.cta_primary}
            <ArrowRight />
          </a>
          <a
            href="#about"
            className="inline-flex h-11 items-center rounded-full border border-zinc-800 px-7 text-sm font-medium text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-200"
          >
            {t.hero.cta_secondary}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-24 flex items-center gap-3 text-zinc-800"
        >
          <div className="h-px w-8 bg-current" />
          <span className="text-[11px] font-medium uppercase tracking-[0.25em]">
            {t.hero.scroll}
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}

function ArrowRight() {
  return (
    <svg
      className="h-3.5 w-3.5"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
