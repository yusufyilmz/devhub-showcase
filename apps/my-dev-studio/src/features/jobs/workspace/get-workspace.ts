import { assessJobMatches, prepareJobApplication } from "@shared/assistant";
import { createJobWorkspaceService } from "@shared/lib/services/job-workspace";

import { cvResponse } from "@/features/cv/get-response";
import { jobAlertConfig, jobStorageSettings, jobsPushConfig } from "@/features/jobs/get-config";

export { JobsError } from "@shared/lib/services/job-workspace";

const { changeJobs, loadJobs, readJobCv } = createJobWorkspaceService({
  assessJobMatches,
  jobAlertConfig,
  jobsPushConfig,
  prepareJobApplication,
  storage: jobStorageSettings,
});

export { changeJobs, loadJobs };

export async function jobCv(workspace: Parameters<typeof readJobCv>[0], input: string | null) {
  return cvResponse(await readJobCv(workspace, input));
}
