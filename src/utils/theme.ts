export const ThemeColors = {
  brown: "brown",
  slate: "slate",
  gray: "gray",
  red: "red",
  orange: "orange",
  amber: "amber",
  yellow: "yellow",
  lime: "lime",
  green: "green",
  emerald: "emerald",
  teal: "teal",
  cyan: "cyan",
  sky: "sky",
  blue: "blue",
  indigo: "indigo",
  violet: "violet",
  purple: "purple",
  fuchsia: "fuchsia",
  pink: "pink",
  rose: "rose",
  transparent: "transparent",
} as const;

export type ThemeColors = (typeof ThemeColors)[keyof typeof ThemeColors];

export interface ThemeConfig {
  color: ThemeColors;
}

export const defaultConfig: ThemeConfig = {
  color: ThemeColors.violet,
};

export class Theme {
  static config: ThemeConfig = defaultConfig;

  static setConfig = (newConfig: ThemeConfig) => {
    Theme.config = {
      ...Theme.config,
      ...newConfig,
    };
  };
}
