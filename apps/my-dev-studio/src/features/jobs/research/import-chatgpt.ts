import { createJobResearchImporter } from "@shared/lib/services/job-research";

import { jobStorageSettings } from "@/features/jobs/get-config";

export const importChatgptResearch = createJobResearchImporter(jobStorageSettings);
