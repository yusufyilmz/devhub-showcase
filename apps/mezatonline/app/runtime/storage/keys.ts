const name = "mezatonline";

export const storage = {
  draftRecovery: `${name}:draft-recovery`,
  name,
  theme: `${name}:theme`,
  userConfig: `${name}:user-config`,
  version: 2,
} as const;

export const themeOptions = {
  accent: ["cyan", "violet", "emerald"],
  animation: ["none", "base", "smooth", "bouncy"],
  blur: ["none", "soft", "medium", "strong"],
  border: ["none", "thin", "base", "thick"],
  brand: ["white", "sand", "gray", "slate", "emerald", "cyan", "blue", "violet"],
  container: ["small", "medium", "large"],
  font: ["sans", "serif", "mono"],
  "font-size": ["sm", "base", "lg", "xl"],
  radius: ["none", "small", "base", "rounded", "pill"],
  scale: ["90", "95", "100", "105", "110"],
  shadow: ["none", "soft", "medium", "strong"],
  spacing: ["compact", "comfortable", "spacious"],
  theme: ["light", "dark", "system"],
  transition: ["none", "base", "smooth"],
} as const;
