export type ThemeId = "dracula" | "monokai" | "tokyo-night" | "obsidian";

export interface ThemeOption {
  id: ThemeId;
  label: string;
  swatches: readonly [string, string, string];
}

export const DEFAULT_THEME: ThemeId = "dracula";
export const THEME_STORAGE_KEY = "portfolio-theme";

export const IDE_THEMES: readonly ThemeOption[] = [
  {
    id: "dracula",
    label: "Dracula",
    swatches: ["#282a36", "#bd93f9", "#ff79c6"],
  },
  {
    id: "monokai",
    label: "Monokai",
    swatches: ["#272822", "#a6e22e", "#f92672"],
  },
  {
    id: "tokyo-night",
    label: "Tokyo Night",
    swatches: ["#1a1b26", "#7aa2f7", "#bb9af7"],
  },
  {
    id: "obsidian",
    label: "Obsidian",
    swatches: ["#111114", "#2dd4bf", "#a1a1aa"],
  },
] as const;

export function isThemeId(value: string | null): value is ThemeId {
  return IDE_THEMES.some((theme) => theme.id === value);
}
