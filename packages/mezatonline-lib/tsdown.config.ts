import { defineLibraryConfig } from "@shared/tsdown-config";

import manifest from "./package.json" with { type: "json" };

export default defineLibraryConfig({ entry: Object.values(manifest.exports) });
