import type { JobsData as JobListings, JobsDashboardProps } from "@mydevstudio/ui/portfolio";

export type ImportReport = {
  id: string;
  automation_title: string;
  summary: string;
  job_count: number;
  new_count: number;
  duplicate_count: number;
  created_at: string;
};

export type JobsData = JobListings & {
  importReports?: ImportReport[];
  pushPublicKey: string | null;
};
export type JobsDashboardOptions = Omit<
  JobsDashboardProps,
  "actions" | "text" | "groups" | "data"
> & {
  data: JobsData;
  run: (command: object) => Promise<boolean>;
};
