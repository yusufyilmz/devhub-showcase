import { defineLibraryConfig } from "@mydevstudio/dev-tools/tsdown";

export default defineLibraryConfig({
  entry: [
    "src/pages/index.ts",
    "src/pages/page-edits.ts",
    "src/pages/assistant-contract.ts",
    "src/sections/index.ts",
    "src/templates/templates.ts",
    "src/transfer/transfer.ts",
    "src/portfolio/index.ts",
  ],
  platform: "neutral",
});
