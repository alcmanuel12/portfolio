"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useT } from "@/hooks/useT";

const LANGUAGES = [
  { value: "es", label: "Español" },
  { value: "en", label: "English" },
] as const;

function cx(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function SettingsPanel() {
  const [open, setOpen] = useState(false);
  const { language, setLanguage, themeColor, setThemeColor, fontSize, setFontSize, xRayMode, toggleXRay } =
    useSettingsStore();
  const t = useT();

  const THEME_OPTIONS = [
    { value: "cyan",   label: t.settings.theme_cyan,   swatchClass: "bg-cyan-400"   },
    { value: "violet", label: t.settings.theme_violet, swatchClass: "bg-violet-500" },
    { value: "orange", label: t.settings.theme_orange, swatchClass: "bg-orange-500" },
  ] as const;

  const FONT_OPTIONS = [
    { value: "small",  label: t.settings.font_small  },
    { value: "medium", label: t.settings.font_medium },
    { value: "large",  label: t.settings.font_large  },
  ] as const;

  return (
    <>
      {/* Trigger */}
      <button
        type="button"
        aria-expanded={open}
        aria-label={t.settings.label}
        onClick={() => setOpen((v) => !v)}
        className="fixed right-6 bottom-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-zinc-700/60 bg-zinc-900/80 text-zinc-400 shadow-xl shadow-black/50 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/50"
      >
        <GearIcon />
      </button>

      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.aside
            key="panel"
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 48 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            aria-label={t.settings.title}
            className="no-xray fixed right-4 top-4 z-50 flex h-[calc(100vh-2rem)] w-full max-w-sm flex-col overflow-hidden rounded-[28px] border border-zinc-800/70 bg-zinc-950/90 p-6 text-zinc-200 shadow-2xl shadow-black/60 backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-zinc-600">
                  {t.settings.label}
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-zinc-100">
                  {t.settings.title}
                </h2>
                <p className="mt-1 text-sm text-zinc-500">{t.settings.subtitle}</p>
              </div>
              <button
                type="button"
                aria-label="✕"
                onClick={() => setOpen(false)}
                className="mt-1 rounded-full p-2 text-zinc-500 transition hover:bg-zinc-800 hover:text-zinc-200"
              >
                <span aria-hidden="true">✕</span>
              </button>
            </div>

            {/* Accent rule */}
            <div className="mt-5 h-px w-full bg-gradient-to-r from-[color:var(--accent)]/40 via-zinc-800 to-transparent" />

            <div className="mt-6 flex flex-col gap-7 overflow-y-auto pr-1">

              {/* Language */}
              <section aria-label={t.settings.lang_title}>
                <Label>{t.settings.lang_title}</Label>
                <Sub>{t.settings.lang_desc}</Sub>
                <div className="mt-4 flex gap-3">
                  {LANGUAGES.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setLanguage(item.value)}
                      className={cx(
                        "rounded-full px-5 py-2 text-sm font-medium transition",
                        language === item.value
                          ? "bg-[color:var(--accent)] text-zinc-950"
                          : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200"
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </section>

              {/* Theme color */}
              <section aria-label={t.settings.theme_title}>
                <Label>{t.settings.theme_title}</Label>
                <Sub>{t.settings.theme_desc}</Sub>
                <div className="mt-4 flex gap-5">
                  {THEME_OPTIONS.map((option) => {
                    const isActive = themeColor === option.value;
                    return (
                      <div key={option.value} className="flex flex-col items-center gap-2">
                        <button
                          type="button"
                          aria-label={option.label}
                          aria-pressed={isActive}
                          onClick={() => setThemeColor(option.value)}
                          className={cx(
                            "flex h-12 w-12 items-center justify-center rounded-full border-2 transition duration-200",
                            isActive
                              ? "scale-110 border-[color:var(--accent)] [box-shadow:0_0_16px_var(--accent-glow)]"
                              : "border-zinc-700 hover:border-zinc-500"
                          )}
                        >
                          <span className={cx("h-8 w-8 rounded-full", option.swatchClass)} />
                        </button>
                        <span className="text-xs text-zinc-600">{option.label}</span>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Font size */}
              <section aria-label={t.settings.font_title}>
                <Label>{t.settings.font_title}</Label>
                <Sub>{t.settings.font_desc}</Sub>
                <div className="mt-4 flex gap-3">
                  {FONT_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setFontSize(option.value)}
                      className={cx(
                        "rounded-xl px-4 py-2 text-sm font-medium transition",
                        fontSize === option.value
                          ? "bg-[color:var(--accent)] text-zinc-950"
                          : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </section>

              {/* X-Ray mode */}
              <section
                aria-label={t.settings.xray_title}
                className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-zinc-200">
                      {t.settings.xray_title}
                      <span className="ml-2 rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] uppercase tracking-wider text-zinc-500">
                        {t.settings.xray_badge}
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-zinc-500">{t.settings.xray_desc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={xRayMode}
                    aria-label={t.settings.xray_title}
                    onClick={toggleXRay}
                    className={cx(
                      "relative inline-flex h-9 w-16 shrink-0 items-center rounded-full p-1 transition-colors",
                      xRayMode ? "bg-[color:var(--accent)]" : "bg-zinc-700"
                    )}
                  >
                    <motion.span
                      animate={{ x: xRayMode ? 28 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      className="inline-block h-7 w-7 rounded-full bg-white shadow-sm"
                    />
                  </button>
                </div>
              </section>

            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-medium text-zinc-300">{children}</p>;
}
function Sub({ children }: { children: React.ReactNode }) {
  return <p className="mt-0.5 text-sm text-zinc-600">{children}</p>;
}

function GearIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
      <path d="M19.4 15a1.5 1.5 0 0 0 .15 1.84l.01.02a2 2 0 0 1-2.82 2.82l-.02-.01a1.5 1.5 0 0 0-1.84-.15 1.5 1.5 0 0 0-.7 1.4 1.5 1.5 0 0 1-1.3 1.2 2 2 0 0 1-2.06-1.3 1.5 1.5 0 0 0-1.4-.7 1.5 1.5 0 0 0-1.84.15l-.02.01a2 2 0 0 1-2.82-2.82l.01-.02a1.5 1.5 0 0 0 .15-1.84 1.5 1.5 0 0 0-1.4-.7 1.5 1.5 0 0 1-1.3-1.2 2 2 0 0 1 1.3-2.06 1.5 1.5 0 0 0 .7-1.4 1.5 1.5 0 0 0-.15-1.84l-.01-.02a2 2 0 0 1 2.82-2.82l.02.01a1.5 1.5 0 0 0 1.84.15 1.5 1.5 0 0 0 .7-1.4 1.5 1.5 0 0 1 1.3-1.2 2 2 0 0 1 2.06 1.3 1.5 1.5 0 0 0 1.4.7 1.5 1.5 0 0 0 1.84-.15l.02-.01a2 2 0 0 1 2.82 2.82l-.01.02a1.5 1.5 0 0 0-.15 1.84 1.5 1.5 0 0 0 1.4.7 1.5 1.5 0 0 1 1.3 1.2 2 2 0 0 1-1.3 2.06 1.5 1.5 0 0 0-.7 1.4Z" />
    </svg>
  );
}
