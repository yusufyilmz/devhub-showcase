"use server";

import { requireWorkspace } from "@/services/admin/get-auth";
import { loadJobs } from "@/services/jobs/get-workspace";
import { jobCommandFailure, submitJobCommand } from "@/services/jobs/job-command";
import { submitJobResearch } from "@/services/jobs/job-research";

export async function changeJobAction(command: string) {
  return submitJobCommand(async () => command);
}

export async function importJobResearchAction(report: string, preview: boolean) {
  return submitJobResearch(report, preview);
}

export async function loadJobsAction() {
  try {
    return await loadJobs(await requireWorkspace());
  } catch (error) {
    return jobCommandFailure(error);
  }
}
