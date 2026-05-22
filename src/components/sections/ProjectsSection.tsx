"use client";

import { motion } from "framer-motion";
import { useT } from "@/hooks/useT";
import { useSettingsStore } from "@/store/useSettingsStore";

type ProjectStatus = "live" | "dev" | "done";

interface Project {
  title:          string;
  description_es: string;
  description_en: string;
  tags:           string[];
  status:         ProjectStatus;
  featured?:      boolean;
  github?:        string;
  demo?:          string;
}

const PROJECTS: Project[] = [
  {
    title:          "PelicanTracker",
    description_es: "Aplicación web full-stack que permite a los pasajeros ver la posición de un autobús urbano en tiempo real, explorar paradas y horarios, y recibir alertas en vivo desde la sala de control.",
    description_en: "Full-stack web application that lets passengers see a city bus position in real time, browse stops and schedules, and receive live alerts from the control room.",
    tags:     ["React", "Leaflet", "Tailwind CSS", "Node.js", "MongoDB Atlas"],
    status:   "dev",
    featured: true,
  },
  {
    title:          "Fury of Thor",
    description_es: "Una experiencia frontend interactiva donde la mística nórdica antigua se encuentra con la artesanía del desarrollo web moderno.",
    description_en: "An interactive front-end experience where ancient Norse mysticism meets modern web development craftsmanship.",
    tags:   ["HTML5", "CSS3", "JavaScript"],
    status: "done",
    demo:   "https://fury-rouge.vercel.app/",
  },
  {
    title:          "Skincare To-Do List",
    description_es: "Una aplicación web sencilla y elegante diseñada para gestionar tu rutina de cuidado de la piel diaria.",
    description_en: "A simple and elegant web app designed to manage your daily skincare routine.",
    tags:   ["React", "Vite", "CSS3"],
    status: "done",
    demo:   "https://to-do-list-skincare.vercel.app/",
  },
  {
    title:          "Faceless",
    description_es: "Un proyecto dedicado a explorar las historias de escritoras que se vieron obligadas a publicar bajo seudónimos masculinos para que sus voces fueran escuchadas.",
    description_en: "A project dedicated to exploring the stories of women writers who were forced to publish under male pseudonyms in order to have their voices heard.",
    tags:   ["HTML5", "CSS3"],
    status: "done",
    demo:   "https://faceless-orcin.vercel.app/",
  },
];

const STATUS_STYLES: Record<ProjectStatus, string> = {
  live: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  dev:  "bg-[color:var(--accent)]/10 text-[color:var(--accent)] border-[color:var(--accent)]/20",
  done: "bg-zinc-800/60 text-zinc-500 border-zinc-700/40",
};

const STAGGER = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const ITEM = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
};

function ArrowIcon() {
  return (
    <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ExternalIcon() {
  return (
    <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 3H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3M9 2h5m0 0v5m0-5L7 10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function GitHubIcon() {
  return (
    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface CardProps { project: Project; index: number; lang: "es" | "en" }

function ProjectCard({ project, index, lang }: CardProps) {
  const t      = useT();
  const num    = String(index + 1).padStart(2, "0");

  const statusLabel: Record<ProjectStatus, string> = {
    live: t.projects.status_live,
    dev:  t.projects.status_dev,
    done: t.projects.status_done,
  };

  const links = (
    <div className="flex items-center gap-5 pt-1">
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs text-zinc-600 transition hover:text-zinc-300">
          <GitHubIcon />{t.projects.code}
        </a>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-medium text-[color:var(--accent)] transition hover:brightness-110">
          <ExternalIcon />{t.projects.demo}
        </a>
      )}
      {!project.github && !project.demo && (
        <span className="flex items-center gap-1.5 text-xs text-zinc-700">
          {project.status === "dev" ? t.projects.in_progress : t.projects.coming_soon}
          <ArrowIcon />
        </span>
      )}
    </div>
  );

  if (project.featured) {
    return (
      <motion.article variants={ITEM} className="col-span-full">
        <div className="group overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-7 transition duration-300 hover:border-zinc-700 hover:bg-zinc-900/50">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-zinc-700">{num}</span>
              <div className="flex items-center gap-2">
                <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${STATUS_STYLES[project.status]}`}>
                  {statusLabel[project.status]}
                </span>
                <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-600">
                  {t.projects.featured}
                </span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-zinc-100 transition-colors group-hover:text-[color:var(--accent)]">
              {project.title}
            </h3>
            <p className="max-w-xl text-sm leading-7 text-zinc-500">
              {lang === "es" ? project.description_es : project.description_en}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-md bg-zinc-800/80 px-2.5 py-1 text-xs text-zinc-500">{tag}</span>
              ))}
            </div>
            {links}
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article variants={ITEM}>
      <div className="group flex h-full flex-col gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-6 transition duration-300 hover:border-zinc-700 hover:bg-zinc-900/50">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-zinc-700">{num}</span>
          <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${STATUS_STYLES[project.status]}`}>
            {statusLabel[project.status]}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-zinc-100 transition-colors group-hover:text-[color:var(--accent)]">
          {project.title}
        </h3>
        <p className="flex-1 text-sm leading-7 text-zinc-500">
          {lang === "es" ? project.description_es : project.description_en}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-md bg-zinc-800/80 px-2.5 py-1 text-xs text-zinc-500">{tag}</span>
          ))}
        </div>
        {links}
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const t    = useT();
  const lang = useSettingsStore((s) => s.language);

  const featured      = PROJECTS.filter((p) => p.featured);
  const secondary     = PROJECTS.filter((p) => !p.featured);
  const featuredCount = featured.length;

  return (
    <section id="projects" className="px-6 py-20 lg:px-10 lg:py-24">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <span className="text-xs uppercase tracking-[0.35em] text-zinc-600">
          {t.projects.eyebrow}
        </span>
        <h2 className="mt-2 text-3xl font-bold text-zinc-100">{t.projects.title}</h2>
      </motion.div>

      <motion.div
        variants={STAGGER}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {featured.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} lang={lang} />
        ))}
        {secondary.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i + featuredCount} lang={lang} />
        ))}
      </motion.div>

    </section>
  );
}
