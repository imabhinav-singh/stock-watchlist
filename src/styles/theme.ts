import { theme as antdTheme, type ThemeConfig } from "antd";

export const appFontFamily = '"DM Sans", sans-serif';

/** Central design tokens. Update colors here to restyle the whole application. */
export const theme = {
  fontFamily: appFontFamily,
  color: {
    background: "#0b1220",
    surface: "#111b2b",
    surfaceRaised: "#142135",
    surfaceInset: "#0e1929",
    surfaceHover: "#17263a",
    border: "#223147",
    borderStrong: "#30435b",
    text: "#e8edf5",
    textStrong: "#e5edf8",
    textSecondary: "#cbd8e8",
    textMuted: "#8796aa",
    textSubtle: "#71839a",
    textFaint: "#788ba3",
    accent: "#6d9df8",
    onPrimary: "#ffffff",
    accentStrong: "#4b83ed",
    accentHover: "#5b91fa",
    accentSoft: "#1b2d45",
    positive: "#36c995",
    positiveStrong: "#5ee0b1",
    positiveSoft: "#143b32",
    negative: "#f07178",
    negativeStrong: "#ff9299",
    negativeSoft: "#48262e",
    feedBackground: "#10251f",
    feedBorder: "#24483f",
    feedText: "#8de0bf",
    overlay: "rgba(5, 10, 18, 0.72)",
    shadowStrong: "rgba(0, 0, 0, 0.5)",
    shadowMedium: "rgba(0, 0, 0, 0.4)",
    flashUpBackground: "rgba(28, 140, 101, 0.22)",
    flashDownBackground: "rgba(183, 71, 80, 0.22)",
  },
} as const;

export type AppTheme = typeof theme;

export const antdThemeConfig: ThemeConfig = {
  algorithm: antdTheme.darkAlgorithm,
  token: {
    colorPrimary: theme.color.accentStrong,
    colorPrimaryHover: theme.color.accentHover,
    colorSuccess: theme.color.positive,
    colorError: theme.color.negative,
    colorBgBase: theme.color.background,
    colorBgLayout: theme.color.background,
    colorBgContainer: theme.color.surface,
    colorBgElevated: theme.color.surfaceRaised,
    colorBgMask: theme.color.overlay,
    colorFillAlter: theme.color.surfaceInset,
    colorFillSecondary: theme.color.surfaceHover,
    colorText: theme.color.text,
    colorTextSecondary: theme.color.textSecondary,
    colorTextTertiary: theme.color.textMuted,
    colorBorder: theme.color.borderStrong,
    colorBorderSecondary: theme.color.border,
    borderRadius: 6,
    fontFamily: theme.fontFamily,
    fontFamilyCode: theme.fontFamily,
  },
};
