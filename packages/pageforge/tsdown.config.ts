import { defineLibraryConfig } from "@mystudio/devtools/tsdown";

export default defineLibraryConfig({
  entry: [
    "src/document/pages/index.ts",
    "src/document/pages/page-edits.ts",
    "src/document/pages/assistant-contract.ts",
    "src/document/sections/index.ts",
    "src/catalog/templates/templates.ts",
    "src/document/transfer/transfer.ts",
    "src/document/portfolio/index.ts",
  ],
  platform: "neutral",
});
