/** @type {import('next').NextConfig} */
const nextConfig = {
  // TypeScript 7 provides the native CLI rather than the existing JavaScript API.
  experimental: {
    // Server actions default to a 1MB body; the CV version library may be 2MB (services/cv-variants).
    serverActions: { bodySizeLimit: "2mb" },
    useTypeScriptCli: true,
  },
  reactStrictMode: true,
  async redirects() {
    return [
      { destination: "/studio", permanent: false, source: "/admin" },
      { destination: "/studio/:path*", permanent: false, source: "/admin/:path*" },
      { destination: "/portfolios/:path*", permanent: false, source: "/p/:path*" },
      { destination: "/:handle", permanent: false, source: "/s/:handle" },
      { destination: "/:handle/:path*", permanent: false, source: "/s/:handle/:path*" },
      { destination: "/studio/reviews", permanent: false, source: "/reviews" },
      {
        destination: "/studio/sites/:siteId/domains",
        permanent: false,
        source: "/studio/sites/:siteId/domain",
      },
    ];
  },
  serverExternalPackages: ["openai", "pino", "pdfmake", "sharp"],
  transpilePackages: [
    "@shared/env",
    "@shared/i18n",
    "@shared/calendar",
    "@shared/ui",
    "@shared/auth",
    "@shared/config",
    "@shared/lib",
    "@shared/assistant",
    "@shared/runtime",
    "@shared/utils",
    "@shared/billing",
    "@shared/trello",
  ],
  turbopack: {
    // Use the compiler entry without Handlebars' Node require.extensions hook.
    resolveAlias: { handlebars: "handlebars/dist/cjs/handlebars.js" },
    rules: { "*.hbs": { type: "raw" } },
  },
  // The production build type-checks app code only; tests stay in tsconfig.json.
  typescript: { tsconfigPath: "tsconfig.build.json" },
};
export default nextConfig;
