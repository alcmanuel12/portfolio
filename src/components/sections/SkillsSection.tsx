"use client";

import { motion } from "framer-motion";
import { Server, Monitor, Terminal } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useT } from "@/hooks/useT";
import { useSettingsStore } from "@/store/useSettingsStore";

interface SkillCat {
  id:     string;
  Icon:   LucideIcon;
  label:  { es: string; en: string };
  skills: string[];
}

const SKILL_CATS: SkillCat[] = [
  {
    id:     "backend",
    Icon:   Server,
    label:  { es: "Backend", en: "Backend" },
    skills: ["Node.js", "NestJS", "Express", "Java", "PHP", "Python", "MongoDB", "MySQL", "PostgreSQL", "Prisma", "REST APIs", "JWT"],
  },
  {
    id:     "frontend",
    Icon:   Monitor,
    label:  { es: "Frontend", en: "Frontend" },
    skills: ["React", "Angular", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    id:     "tools",
    Icon:   Terminal,
    label:  { es: "Herramientas", en: "Tools" },
    skills: ["Git", "GitHub", "Docker", "Vercel", "VS Code", "Figma"],
  },
];

const STAGGER = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.06 } },
};
const BADGE = {
  hidden:  { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } },
};

export default function SkillsSection() {
  const t    = useT();
  const lang = useSettingsStore((s) => s.language);

  return (
    <section id="skills" className="px-6 py-20 lg:px-10 lg:py-24">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <span className="text-xs uppercase tracking-[0.35em] text-zinc-600">
          {t.skills.eyebrow}
        </span>
        <h2 className="mt-2 text-3xl font-bold text-zinc-100">{t.skills.title}</h2>
      </motion.div>

      <div className="flex flex-col gap-12">
        {SKILL_CATS.map(({ id, Icon, label, skills }) => (
          <div key={id}>
            <div className="mb-5 flex items-center gap-3">
              <Icon className="h-4 w-4 text-[color:var(--accent)] opacity-60" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                {label[lang]}
              </span>
              <span className="flex-1 border-t border-zinc-800" />
            </div>

            <motion.div
              variants={STAGGER}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="flex flex-wrap gap-3"
            >
              {skills.map((skill) => (
                <motion.span
                  key={skill}
                  variants={BADGE}
                  whileHover={{ y: -2, transition: { duration: 0.15 } }}
                  className="cursor-default rounded-full border border-zinc-800 bg-zinc-900/70 px-4 py-2 text-sm font-medium text-zinc-300 backdrop-blur-sm transition hover:border-[color:var(--accent)]/40 hover:text-[color:var(--accent)]"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
