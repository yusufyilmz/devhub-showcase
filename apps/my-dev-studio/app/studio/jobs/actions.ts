"use server";

import { submitJobCommand } from "@/services/jobs/job-command";
import { submitJobResearch } from "@/services/jobs/job-research";

export async function changeJobAction(command: string) {
  return submitJobCommand(async () => command);
}

export async function importJobResearchAction(report: string, preview: boolean) {
  return submitJobResearch(report, preview);
}
