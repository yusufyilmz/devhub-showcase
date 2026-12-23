import { defineNodeConfig } from "@mystudio/devtools/vitest/node.config";

export default defineNodeConfig({ name: "@internal/pageforge", pool: "vmThreads" });
