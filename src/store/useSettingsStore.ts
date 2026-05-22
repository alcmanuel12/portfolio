import { create } from "zustand";

export type ThemeColor = "cyan" | "violet" | "orange";
export type FontSize   = "small" | "medium" | "large";
export type Language   = "es" | "en";

interface SettingsState {
  language:   Language;
  themeColor: ThemeColor;
  fontSize:   FontSize;
  xRayMode:   boolean;
  setLanguage:   (language: Language)     => void;
  setThemeColor: (themeColor: ThemeColor) => void;
  setFontSize:   (fontSize: FontSize)     => void;
  toggleXRay:    ()                       => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  language:      "es",
  themeColor:    "cyan",
  fontSize:      "medium",
  xRayMode:      false,
  setLanguage:   (language)   => set({ language }),
  setThemeColor: (themeColor) => set({ themeColor }),
  setFontSize:   (fontSize)   => set({ fontSize }),
  toggleXRay:    ()           => set((s) => ({ xRayMode: !s.xRayMode })),
}));
