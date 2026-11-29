import { Theme } from "@/types/portfolio";

export const generateCssVariables = (theme: Theme) => {
  return `:root { ${Object.entries(theme)
    .filter(([key, value]) => /^--[a-z-]+$/.test(key) && /^[\d.\s%a-z(),/-]+$/i.test(value))
    .map(([key, value]) => `${key}: ${value};`)
    .join(" ")} --theme-config-ready: 1; }`;
};
