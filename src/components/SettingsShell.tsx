"use client";

import { PropsWithChildren, useEffect } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import SettingsPanel from "@/components/SettingsPanel";

const fontSizeClass: Record<string, string> = {
  small:  "text-sm",
  medium: "text-base",
  large:  "text-lg",
};

const themeClass: Record<string, string> = {
  cyan:   "theme-cyan",
  violet: "theme-violet",
  orange: "theme-orange",
};

export default function SettingsShell({ children }: PropsWithChildren) {
  const themeColor = useSettingsStore((s) => s.themeColor);
  const fontSize   = useSettingsStore((s) => s.fontSize);
  const xRayMode   = useSettingsStore((s) => s.xRayMode);
  const language   = useSettingsStore((s) => s.language);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const classes = [
    fontSizeClass[fontSize],
    themeClass[themeColor],
    xRayMode ? "xray-mode" : "",
    "min-h-full flex flex-col",
  ].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <SettingsPanel />
      {children}
    </div>
  );
}
