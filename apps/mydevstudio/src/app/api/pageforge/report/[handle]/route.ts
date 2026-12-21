import { z } from "zod";

import { reportPageForgeRelease } from "@internal/lib/services/pageforge-releases";
import { pageForgeHandleSchema } from "@internal/types";
import { sameOrigin } from "@mydevstudio/services/auth";

import { isPageForgeEnabled } from "@/features/pageforge/access/builder-access";

export async function POST(request: Request, { params }: { params: Promise<{ handle: string }> }) {
  if (!isPageForgeEnabled()) return new Response(null, { status: 404 });
  if (!sameOrigin(request)) return new Response(null, { status: 403 });
  const handle = pageForgeHandleSchema.safeParse((await params).handle);
  const length = request.headers.get("content-length");
  if (!length || !/^\d+$/.test(length) || Number(length) > 1024)
    return new Response(null, { status: 413 });
  const form = await request.formData().catch(() => null);
  const reason = z.enum(["abuse", "copyright", "broken"]).safeParse(form?.get("reason"));
  if (!handle.success || !reason.success) return new Response(null, { status: 400 });
  const received = await reportPageForgeRelease(handle.data, reason.data);
  return new Response(received ? "Report received." : "Site not found.", {
    headers: { "Cache-Control": "no-store", "Content-Type": "text/plain; charset=utf-8" },
    status: received ? 200 : 404,
  });
}
