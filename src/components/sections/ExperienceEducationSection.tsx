"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";
import { useT } from "@/hooks/useT";
import { useSettingsStore } from "@/store/useSettingsStore";

interface TimelineItem {
  period:      { es: string; en: string };
  title:       { es: string; en: string };
  subtitle:    string;
  description: { es: string; en: string };
}

const EDUCATION: TimelineItem[] = [
  {
    period:      { es: "2021 – 2023", en: "2021 – 2023" },
    title:       { es: "Técnico en Microinformática y Redes", en: "Computer Networking Technician" },
    subtitle:    "IES Martínez Montañez",
    description: {
      es: "Formación en sistemas informáticos, redes locales, instalación y mantenimiento de equipos, y administración básica de sistemas operativos Windows y Linux.",
      en: "Training in computer systems, local networks, hardware installation and maintenance, and basic administration of Windows and Linux operating systems.",
    },
  },
  {
    period:      { es: "2024 – 2026", en: "2024 – 2026" },
    title:       { es: "Técnico Superior en DAW", en: "Higher Technician in Web Application Development" },
    subtitle:    "Centro de Estudios Independientes",
    description: {
      es: "Desarrollo de aplicaciones web Full Stack: HTML, CSS, JavaScript, React, Node.js, bases de datos relacionales y no relacionales, y despliegue de aplicaciones en producción.",
      en: "Full Stack web application development: HTML, CSS, JavaScript, React, Node.js, relational and non-relational databases, and deploying applications to production.",
    },
  },
];

const EXPERIENCE: TimelineItem[] = [
  {
    period:      { es: "Marzo 2024 – Mayo 2024", en: "March 2024 – May 2024" },
    title:       { es: "Técnico Informático", en: "IT Technician" },
    subtitle:    "E-Računi, Spletni poslovni programi, d.o.o. · Maribor, Slovenia",
    description: {
      es: "Soporte técnico y mantenimiento de sistemas en empresa eslovena de software de gestión empresarial. Experiencia internacional en entorno profesional multilingüe.",
      en: "Technical support and systems maintenance at a Slovenian business management software company. International experience in a multilingual professional environment.",
    },
  },
  {
    period:      { es: "Marzo 2026 – Actualidad", en: "March 2026 – Present" },
    title:       { es: "Desarrollador Full Stack", en: "Full Stack Developer" },
    subtitle:    "Nurdoc · Spain",
    description: {
      es: "Desarrollo de aplicaciones web en entorno empresarial real, participando en el ciclo completo del producto: diseño, implementación, revisión de código y despliegue.",
      en: "Web application development in a real business environment, participating in the full product lifecycle: design, implementation, code review, and deployment.",
    },
  },
];

const ITEM = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
};
const STAGGER = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function TimelineList({ items, lang }: { items: TimelineItem[]; lang: "es" | "en" }) {
  return (
    <motion.ol
      variants={STAGGER}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="flex flex-col gap-0"
    >
      {items.map((item, i) => (
        <motion.li key={item.title.en} variants={ITEM} className="relative flex gap-5 pb-10 last:pb-0">
          {/* Vertical line */}
          <div className="flex flex-col items-center">
            <span className="mt-1 h-3 w-3 shrink-0 rounded-full border-2 border-[color:var(--accent)] bg-zinc-950" />
            {i < items.length - 1 && (
              <span className="mt-1 w-px flex-1 bg-zinc-800" />
            )}
          </div>

          {/* Content */}
          <div className="pb-2">
            <span className="text-xs font-medium text-[color:var(--accent)]">
              {item.period[lang]}
            </span>
            <h4 className="mt-1 text-base font-semibold text-zinc-100">{item.title[lang]}</h4>
            <p className="text-sm text-zinc-500">{item.subtitle}</p>
            <p className="mt-2 text-sm leading-7 text-zinc-500">{item.description[lang]}</p>
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}

export default function ExperienceEducationSection() {
  const t    = useT();
  const lang = useSettingsStore((s) => s.language);

  return (
    <section id="experience" className="px-6 py-20 lg:px-10 lg:py-24">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <span className="text-xs uppercase tracking-[0.35em] text-zinc-600">
          {t.experience.eyebrow}
        </span>
        <h2 className="mt-2 text-3xl font-bold text-zinc-100">{t.experience.title}</h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-14 md:grid-cols-2">

        {/* Education */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-[color:var(--accent)]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-zinc-400">
              {t.experience.education_label}
            </h3>
          </div>
          <TimelineList items={EDUCATION} lang={lang} />
        </div>

        {/* Experience */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-[color:var(--accent)]">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-zinc-400">
              {t.experience.experience_label}
            </h3>
          </div>
          <TimelineList items={EXPERIENCE} lang={lang} />
        </div>

      </div>
    </section>
  );
}
