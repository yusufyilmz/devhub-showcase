"use server";

import { loadJobs } from "@/features/jobs/services/get-workspace";
import { jobCommandFailure, submitJobCommand } from "@/features/jobs/services/job-command";
import { submitJobResearch } from "@/features/jobs/services/job-research";

import { requireWorkspace } from "../../../features/auth/services/get-auth";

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
