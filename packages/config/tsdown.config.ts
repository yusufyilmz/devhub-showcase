import { defineLibraryConfig } from "@mystudio/devtools/tsdown";

export default defineLibraryConfig({
  entry: ["src/index.ts", "src/env/index.ts", "src/i18n/index.ts", "src/i18n/LocaleProvider.tsx"],
});
