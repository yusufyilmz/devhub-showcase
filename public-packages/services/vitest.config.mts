import { defineNodeConfig } from "@mystudio/devtools/vitest/node.config";

export default defineNodeConfig({ name: "@mystudio/services", pool: "threads" });
