import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { applicationStatuses } from "@shared/lib/services/jobs";
import { ProfileAccessError } from "@shared/lib/services/profile";
import { Card, CardContent, CardHeader, CardTitle } from "@shared/ui_old/cards";

import { requireWorkspace } from "@/services/admin/get-auth";
import { chatgptImportEnabled } from "@/services/jobs/get-config";
import { loadJobs } from "@/services/jobs/get-workspace";
import { JobsClient } from "@/services/jobs/jobs-client";

import { changeJobAction, importJobResearchAction, loadJobsAction } from "./actions";

export const maxDuration = 60;
export const metadata: Metadata = { title: "Job Hunter" };
export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  try {
    const data = await loadJobs(await requireWorkspace());
    const { tab } = await searchParams;
    const initialTab =
      tab === "saved" ||
      tab === "applications" ||
      tab === "settings" ||
      (tab === "linkedin" && data.linkedInAlerts)
        ? tab
        : "discover";
    return (
      <JobsClient
        changeAction={changeJobAction}
        importAction={importJobResearchAction}
        importEnabled={chatgptImportEnabled()}
        initial={data}
        initialTab={initialTab}
        readAction={loadJobsAction}
        statuses={applicationStatuses}
      />
    );
  } catch (error) {
    if (error instanceof ProfileAccessError) redirect("/login");
    return (
      <Card>
        <CardHeader>
          <CardTitle>Job Hunter</CardTitle>
        </CardHeader>
        <CardContent>Job Hunter is unavailable. Try again shortly.</CardContent>
      </Card>
    );
  }
}
