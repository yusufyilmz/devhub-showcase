import { createJobResearchImporter } from "@internal/lib/services/job-research";

import { jobStorageSettings } from "@/lib/jobs/get-config";

export const importChatgptResearch = createJobResearchImporter(jobStorageSettings);
