"use client";

import { motion } from "framer-motion";
import { useT } from "@/hooks/useT";
import { useSettingsStore } from "@/store/useSettingsStore";
import "sweetalert2/dist/sweetalert2.css";

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="2" y="9" width="4" height="12" rx="1" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const LINKS = [
  {
    label: "LinkedIn",
    href:  "https://www.linkedin.com/in/manuel-alcántara-pelicano",
    icon:  <LinkedinIcon />,
  },
  {
    label: "GitHub",
    href:  "https://github.com/alcmanuel12",
    icon:  <GithubIcon />,
  },
];

export default function Footer() {
  const year     = new Date().getFullYear();
  const t        = useT();
  const language = useSettingsStore((s) => s.language);

  const handleContact = async () => {
    const Swal = (await import("sweetalert2")).default;

    const accentColor =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--accent")
        .trim() || "#06b6d4";

    const es = language === "es";

    const labels = {
      title:        es ? "Hablemos"   : "Let's talk",
      name:         es ? "Nombre"       : "Name",
      namePh:       es ? "Nombre"    : "Name",
      emailPh:      es ? "correo@ejemplo.com" : "your@email.com",
      message:      es ? "Mensaje"      : "Message",
      messagePh:    es ? "¿En qué puedo ayudarte?" : "How can I help you?",
      send:         es ? "Enviar"       : "Send",
      cancel:       es ? "Cancelar"     : "Cancel",
      required:     es ? "Por favor completa todos los campos." : "Please fill in all fields.",
      invalidEmail: es ? "Email inválido." : "Invalid email address.",
    };

    const fieldStyle =
      "width:100%;padding:10px 14px;background:#09090b;border:1px solid #3f3f46;" +
      "border-radius:8px;color:#e4e4e7;font-size:14px;outline:none;font-family:inherit;box-sizing:border-box";

    const labelStyle =
      "display:block;font-size:11px;color:#71717a;margin-bottom:6px;" +
      "text-transform:uppercase;letter-spacing:.08em";

    const { isConfirmed, value } = await Swal.fire({
      title:              labels.title,
      background:         "#18181b",
      color:              "#e4e4e7",
      confirmButtonColor: accentColor,
      cancelButtonColor:  "#27272a",
      confirmButtonText:  labels.send,
      cancelButtonText:   labels.cancel,
      showCancelButton:   true,
      focusConfirm:       false,
      width:              480,
      customClass:        { popup: "swal-portfolio-popup" },
      html: `
        <div style="display:flex;flex-direction:column;gap:14px;margin-top:4px;text-align:left">
          <div>
            <label style="${labelStyle}">${labels.name}</label>
            <input id="swal-name" type="text" placeholder="${labels.namePh}" style="${fieldStyle}" />
          </div>
          <div>
            <label style="${labelStyle}">Email</label>
            <input id="swal-email" type="email" placeholder="${labels.emailPh}" style="${fieldStyle}" />
          </div>
          <div>
            <label style="${labelStyle}">${labels.message}</label>
            <textarea id="swal-msg" rows="4" placeholder="${labels.messagePh}"
              style="${fieldStyle};resize:vertical"></textarea>
          </div>
        </div>
      `,
      preConfirm: () => {
        const name    = (document.getElementById("swal-name")  as HTMLInputElement)?.value.trim();
        const email   = (document.getElementById("swal-email") as HTMLInputElement)?.value.trim();
        const message = (document.getElementById("swal-msg")   as HTMLTextAreaElement)?.value.trim();

        if (!name || !email || !message) {
          Swal.showValidationMessage(labels.required);
          return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          Swal.showValidationMessage(labels.invalidEmail);
          return false;
        }
        return { name, email, message };
      },
    });

    if (isConfirmed && value) {
      const { name, email, message } = value as { name: string; email: string; message: string };
      const subject = encodeURIComponent(`Portfolio — ${name}`);
      const body    = encodeURIComponent(`De: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:alc.manuel12@gmail.com?subject=${subject}&body=${body}`;
    }
  };

  return (
    <footer className="border-t border-zinc-800/60 px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center"
      >
        <p className="text-sm text-zinc-600">
          {t.footer.cta}{" "}
          <button
            type="button"
            onClick={handleContact}
            className="font-medium text-[color:var(--accent)] underline-offset-4 hover:underline"
          >
            {t.footer.cta_link}
          </button>
        </p>

        <nav aria-label="Redes de contacto" className="flex items-center gap-6">
          {LINKS.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex items-center gap-2 text-zinc-600 transition hover:text-[color:var(--accent)]"
            >
              {icon}
              <span className="hidden text-sm sm:inline">{label}</span>
            </a>
          ))}
        </nav>

        <div className="h-px w-24 bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

        <div className="flex flex-col items-center gap-1">
          <p className="text-xs text-zinc-700">
            Manuel Alcántara Pelicano · Full Stack Developer
          </p>
          <p className="text-xs text-zinc-800" suppressHydrationWarning>
            © {year} · {t.footer.built}
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
