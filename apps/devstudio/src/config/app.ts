/**
 * Fixed MyStudio settings: brand, routes, cookies and lifetimes.
 * Secrets and per-environment values stay in `../env`.
 */
export const appConfig = {
  brand: {
    name: "MyDevStudio",
  },
  cookies: {
    accountLocaleMaxAge: 60 * 60 * 24 * 365,
    googleCalendar: "studio_google_calendar",
    googleCalendarOauth: "studio_google_calendar_oauth",
    pageForgeReturn: { maxAge: 600, name: "pageforge-create-return" },
    portfolioGrantMaxAge: 3600,
  },
  routes: {
    accountPreferencesApi: "/api/account-preferences",
    authCallback: "/auth/callback",
    jobsApi: "/api/jobs",
    localTestLoginApi: "/api/auth/local-test",
    login: "/login",
    loginGoogleFailed: "/login?error=google_failed",
    privacy: "/auth/privacy",
    studio: "/studio",
    terms: "/auth/terms",
  },
} as const;

export type AppRoutes = typeof appConfig.routes;
