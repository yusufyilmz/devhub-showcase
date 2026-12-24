import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = dirname(fileURLToPath(import.meta.url));

/** @type {import("next").NextConfig} */
const config = {
  experimental: { serverActions: { bodySizeLimit: "4mb" }, useTypeScriptCli: true },
  output: "standalone",
  outputFileTracingRoot: resolve(appRoot, "../.."),
  reactStrictMode: true,
  serverExternalPackages: ["openai", "pino", "pdfmake", "sharp"],
  transpilePackages: [
    "@internal/assistant",
    "@internal/config",
    "@internal/lib",
    "@internal/pageforge",
    "@internal/types",
    "@mystudio/services",
    "@mystudio/ui",
  ],
  turbopack: {
    resolveAlias: { handlebars: "handlebars/dist/cjs/handlebars.js" },
    rules: { "*.hbs": { type: "raw" } },
  },
  typescript: { tsconfigPath: "tsconfig.build.json" },
};
export default config;
