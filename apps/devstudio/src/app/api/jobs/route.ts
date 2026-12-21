import { submitJobCommand } from "@/features/jobs/services/job-command";

import { sameOrigin } from "../../../features/auth/services/get-auth";

const headers = { "Cache-Control": "private, no-store" };

export const maxDuration = 60;

// POST stays a route only for commands that need request.signal (draft, reviewLinkedInJob).
// Every other command and the reload go through app/studio/jobs/actions.ts.
export async function POST(request: Request) {
  if (!sameOrigin(request))
    return Response.json({ error: "Invalid origin." }, { headers, status: 403 });
  const result = await submitJobCommand(() => request.text(), request.signal);
  if (!("status" in result)) return Response.json(result, { headers });
  const { status, ...body } = result;
  return Response.json(body, { headers, status });
}
