"use client";

import { useEffect, useState } from "react";
import { useT } from "@/hooks/useT";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const t = useT();

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  const NAV_LINKS = [
    { href: "#about",      label: t.nav.about      },
    { href: "#projects",   label: t.nav.projects   },
    { href: "#skills",     label: t.nav.skills     },
    { href: "#experience", label: t.nav.experience },
  ] as const;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
        scrolled
          ? "border-b border-zinc-800/60 bg-[#09090b]/90 backdrop-blur-md"
          : ""
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">

        <a
          href="#"
          className="text-sm font-semibold text-zinc-100 transition-colors hover:text-[color:var(--accent)]"
        >
          Manuel<span className="text-[color:var(--accent)]">.</span>dev
        </a>

        <nav aria-label="Navegación principal">
          <ul className="hidden items-center gap-7 sm:flex">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-sm text-zinc-500 transition-colors hover:text-zinc-200"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </header>
  );
}
