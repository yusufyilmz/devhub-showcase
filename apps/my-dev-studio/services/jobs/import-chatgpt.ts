import { createJobResearchImporter } from "@shared/lib/services/job-research";

import { jobStorageSettings } from "./get-config";

export const importChatgptResearch = createJobResearchImporter(jobStorageSettings);
