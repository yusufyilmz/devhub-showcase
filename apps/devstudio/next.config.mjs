import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // TypeScript 7 provides the native CLI rather than the existing JavaScript API.
  experimental: {
    // Allow room for multipart fields with PageForge site files (3.9 MB) and CV uploads (3 MB).
    serverActions: { bodySizeLimit: "4mb" },
    useTypeScriptCli: true,
  },
  async headers() {
    if (process.env.NODE_ENV !== "production") return [];
    return [
      {
        headers: [{ key: "Strict-Transport-Security", value: "max-age=31536000" }],
        source: "/:path*",
      },
    ];
  },
  output: "standalone",
  // Creating a site from a finished design copies its sample pictures. See save-starter-designs.ts.
  outputFileTracingIncludes: {
    "/studio/sites/**": ["../../public-packages/ui/src/assets/artwork/starters/*.webp"],
  },
  outputFileTracingRoot: resolve(appRoot, "../.."),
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
    "@mystudio/ui",
    "@mystudio/services",
    "@internal/config",
    "@internal/types",
    "@internal/lib",
    "@internal/pageforge",
    "@internal/assistant",
    "@internal/utils",
    "@internal/trello",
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
