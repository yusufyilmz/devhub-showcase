/**
 * Fixed MyDevPortfolio settings: brand, routes, cookies and lifetimes.
 * Secrets and per-environment values stay in `../env`.
 */
const year = 60 * 60 * 24 * 365;

export const appConfig = {
  brand: {
    mark: "↗ MyDevPortfolio",
    name: "MyDevPortfolio",
    titleTemplate: "%s · MyDevPortfolio",
  },
  cookies: {
    layout: { maxAge: 600, name: "mydevportfolio-layout" },
    locale: { maxAge: year, name: "mvp-locale" },
    mode: { name: "mvp-mode" },
    session: { name: "mydevportfolio-auth-token" },
    theme: { name: "mvp-theme" },
  },
  routes: {
    authCallback: "/auth/callback",
    authGoogle: "/auth/google",
    authSession: "/auth/session",
    login: "/login",
    setup: "/setup",
    setupFailed: "/login?error=setup",
    start: "/start",
  },
  theme: {
    defaultMode: "dark",
    defaultTheme: "platform",
    lightMode: "light",
    paperTheme: "paper",
  },
} as const;

export type AppRoutes = typeof appConfig.routes;
