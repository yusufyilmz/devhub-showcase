"use server";

import { requireWorkspace } from "@/features/auth/get-auth";
import { submitJobResearch } from "@/features/jobs/research/job-research";
import { loadJobs } from "@/features/jobs/workspace/get-workspace";
import { jobCommandFailure, submitJobCommand } from "@/features/jobs/workspace/job-command";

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
