import { defineLibraryConfig } from "@mydevstudio/dev-tools/tsdown";

export default defineLibraryConfig({
  entry: ["src/index.ts", "src/env/index.ts", "src/i18n/index.ts", "src/i18n/react.tsx"],
});
