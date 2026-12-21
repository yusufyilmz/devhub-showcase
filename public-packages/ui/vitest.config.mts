import { defineNodeConfig } from "@mystudio/devtools/vitest/node.config";

// Component files opt into jsdom with a pragma. Tailwind uses Node's registerHooks in the `.ts`
// suites, so those run on native workers and the components on VM forks.
export default defineNodeConfig({
  name: "@mystudio/ui",
  nativeFiles: ["src/**/*.test.ts"],
  pool: "vmForks",
});
