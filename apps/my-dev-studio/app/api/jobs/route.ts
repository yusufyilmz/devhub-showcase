import { requireWorkspace, sameOrigin } from "@/services/admin/get-auth";
import { loadJobs } from "@/services/jobs/get-workspace";
import { jobCommandFailure, submitJobCommand } from "@/services/jobs/job-command";

const headers = { "Cache-Control": "private, no-store" };

export const maxDuration = 60;
export async function GET() {
  try {
    return Response.json(await loadJobs(await requireWorkspace()), { headers });
  } catch (error) {
    const { status, ...body } = jobCommandFailure(error);
    return Response.json(body, { headers, status });
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request))
    return Response.json({ error: "Invalid origin." }, { headers, status: 403 });
  const result = await submitJobCommand(() => request.text(), request.signal);
  if (!("status" in result)) return Response.json(result, { headers });
  const { status, ...body } = result;
  return Response.json(body, { headers, status });
}
