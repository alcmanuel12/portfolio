"use client";

import { useEffect } from "react";

export default function SpotlightWrapper({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <div className="spotlight-overlay" aria-hidden="true" />
      {children}
    </>
  );
}
