export const breakpoints = {
  xs: "320px",
  sm: "480px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  xxl: "1920px",
  tv: "2560px",
};

export const sizes = {
  spacingXs: "0.25rem",
  spacingSm: "0.5rem",
  spacingMd: "1rem",
  spacingLg: "1.5rem",
  spacingXl: "2rem",
  spacingXxl: "3rem",
  spacingSection: "2.5rem",
  contentMaxWidth: "1100px",
  fontXs: "0.75rem",
  fontSm: "0.875rem",
  fontMd: "1rem",
  fontLg: "1.25rem",
  fontXl: "1.5rem",
  fontXxl: "2rem",
  fontHero: "3rem",
  fontHeroLg: "4.5rem",
  radiusSm: "4px",
  radiusMd: "8px",
  radiusLg: "12px",
  radiusXl: "20px",
  radiusFull: "50%",
};

export const transitions = {
  fast: "150ms ease",
  normal: "300ms ease",
  slow: "500ms ease",
};

/** Tylko mysz/trackpad – nie dotyk przy przewijaniu (unika „skaczącego” hover na kafelkach) */
export const hoverDesktop = "(hover: hover) and (pointer: fine)";

export const colors = {
  primary: "#e8e3dc",
  secondary: "#ddd8d0",
  accent: "#a67a7a",
  accentLight: "#c49595",
  accentDark: "#8b6262",
  background: "#ebe6df",
  backgroundLight: "#f5f2ed",
  surface: "#f5f2ed",
  surfaceHover: "#f0ebe5",
  text: "#1a1816",
  textMuted: "#4a4744",
  textDark: "#3a3836",
  surfaceBorder: "#e0d9d0",
  shadow: "rgba(26, 24, 22, 0.2)",
  shadowAccent: "rgba(166, 122, 122, 0.45)",
  glow: "rgba(166, 122, 122, 0.25)",
  overlay: "rgba(235, 230, 223, 0.97)",
  onAccent: "#ffffff",
  gradientEnd: "#ddd8d0",
  footerBg: "#ddd8d0",
  footerText: "#4a4744",
  divider: "#d5cfc6",
  shadowSm: "0 1px 4px rgba(26, 24, 22, 0.08)",
  shadowMd: "0 2px 8px rgba(26, 24, 22, 0.1)",
  shadowLg: "0 4px 14px rgba(26, 24, 22, 0.1)",
  shadowAccentBox: "0 2px 8px rgba(166, 122, 122, 0.15)",
  shadowGlow: "0 0 12px rgba(166, 122, 122, 0.08)",
  shadowLayered: "0 2px 8px rgba(26, 24, 22, 0.1)",
  shadowDeep: "0 4px 12px rgba(26, 24, 22, 0.12)",
  glowStrong: "0 2px 8px rgba(166, 122, 122, 0.12)",
  /** Cień + obramowanie przy hover / naciśnięciu kafelka */
  shadowTileLift:
    "0 6px 20px rgba(26, 24, 22, 0.14), 0 2px 8px rgba(26, 24, 22, 0.08), 0 0 0 2px rgba(166, 122, 122, 0.35)",
  shadowTileGlow:
    "0 8px 28px rgba(26, 24, 22, 0.12), 0 4px 16px rgba(166, 122, 122, 0.22), 0 0 0 2px rgba(166, 122, 122, 0.3)",
};
