"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useT } from "@/hooks/useT";

const FADE = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
};

export default function AboutMeSection() {
  const t = useT();

  const QUICK_FACTS = [
    { label: t.about.fact_availability, value: t.about.fact_availability_val },
    { label: t.about.fact_modality,     value: t.about.fact_modality_val     },
    { label: t.about.fact_location,     value: t.about.fact_location_val     },
  ];

  return (
    <section id="about" className="px-6 py-20 lg:px-10 lg:pt-24">

      <motion.div
        variants={FADE}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mb-14"
      >
        <span className="text-xs uppercase tracking-[0.35em] text-zinc-600">
          {t.about.eyebrow}
        </span>
        <h2 className="mt-2 text-3xl font-bold text-zinc-100">{t.about.title}</h2>
      </motion.div>

      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[auto_1fr]">

        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="relative h-56 w-56 overflow-hidden rounded-xl border border-zinc-800">
            <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--accent)]/10 to-transparent" />
            <Image
              src="https://res.cloudinary.com/dfc5psy3z/image/upload/v1778444044/FotoProfManuel_acrp9w.jpg"
              alt="Foto de perfil de Manuel Alcántara Pelicano"
              fill
              sizes="224px"
              className="object-cover object-center"
              priority
            />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          variants={FADE}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col gap-5 text-zinc-500"
        >
          <p className="text-lg leading-8">
            {t.about.bio_intro}{" "}
            <span className="font-semibold text-zinc-200">Manuel Alcántara Pelicano</span>
            {", "}{t.about.bio1}
          </p>
          <p className="leading-8">{t.about.bio2}</p>
          <p className="leading-8">{t.about.bio3}</p>

          {/* Quick facts */}
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {QUICK_FACTS.map(({ label, value }) => (
              <div
                key={label}
                className="rounded-lg border border-zinc-800/80 bg-zinc-900/30 p-4"
              >
                <p className="text-[10px] uppercase tracking-widest text-zinc-700">{label}</p>
                <p className="mt-1.5 text-sm font-medium text-zinc-300">{value}</p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
