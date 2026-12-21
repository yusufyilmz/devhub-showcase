import { ZodError } from "zod";

import { chatgptImportIssues, parseChatgptJobImport } from "@internal/lib/services/jobs";
import { ProfileAccessError } from "@internal/lib/services/profile";
import { allowJobResearchImport } from "@internal/lib/services/rate-limits";

import { requireWorkspace } from "@/features/auth/services/get-auth";
import { chatgptImportEnabled } from "@/features/jobs/services/get-config";

import { importChatgptResearch } from "./import-chatgpt";

function rejectedReport(error: unknown) {
  if (error instanceof ProfileAccessError) return { error: "Sign in to import jobs.", status: 403 };
  if (error instanceof SyntaxError) {
    return {
      error: "Invalid ChatGPT report format.",
      fields: [{ message: "Enter valid JSON.", path: "report" }],
      status: 400,
    };
  }
  const fields = chatgptImportIssues(error);
  if (error instanceof ZodError || fields.length > 0) {
    return { error: "Invalid ChatGPT report format.", fields, status: 400 };
  }
  return { error: "Job import is unavailable.", status: 503 };
}

export async function submitJobResearch(body: string, preview: boolean) {
  if (!chatgptImportEnabled()) return { error: "ChatGPT import is turned off.", status: 404 };
  try {
    const workspace = await requireWorkspace();
    if (typeof body !== "string" || typeof preview !== "boolean") {
      return { error: "Invalid ChatGPT report format.", status: 400 };
    }
    if (body.length > 20_000) return { error: "Report is too large.", status: 413 };
    if (!(await allowJobResearchImport(workspace.user.id))) {
      return { error: "Too many import attempts. Try again later.", status: 429 };
    }
    const payload: unknown = JSON.parse(body);
    parseChatgptJobImport(payload);
    return await importChatgptResearch(workspace, payload, preview);
  } catch (error) {
    return rejectedReport(error);
  }
}
