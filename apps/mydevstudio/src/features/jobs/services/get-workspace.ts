import { assessJobMatches, prepareJobApplication } from "@internal/assistant";
import { createJobWorkspaceService } from "@internal/lib/services/job-workspace";

import { cvResponse } from "@/features/cv/services/get-response";
import {
  jobAlertConfig,
  jobStorageSettings,
  jobsPushConfig,
} from "@/features/jobs/services/get-config";

export { JobsError } from "@internal/lib/services/job-workspace";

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
