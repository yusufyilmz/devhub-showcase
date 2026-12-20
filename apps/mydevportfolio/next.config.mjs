/** @type {import("next").NextConfig} */
const config = {
  experimental: { serverActions: { bodySizeLimit: "4mb" }, useTypeScriptCli: true },
  reactStrictMode: true,
  serverExternalPackages: ["openai", "pino", "pdfmake", "sharp"],
  transpilePackages: [
    "@internal/assistant",
    "@internal/config",
    "@internal/lib",
    "@internal/pageforge",
    "@internal/runtime",
    "@internal/types",
    "@internal/utils",
    "@mydevstudio/services",
    "@mydevstudio/ui",
  ],
  turbopack: {
    resolveAlias: { handlebars: "handlebars/dist/cjs/handlebars.js" },
    rules: { "*.hbs": { type: "raw" } },
  },
  typescript: { tsconfigPath: "tsconfig.build.json" },
};
export default config;
