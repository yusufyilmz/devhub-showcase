import { renderCv } from "@internal/assistant/cv";
import template from "@internal/assistant/cv.hbs";
import { readCvVariant } from "@internal/lib/services/cv-library";
import { ProfileAccessError } from "@internal/lib/services/profile";
import { AuthAccessError } from "@mydevstudio/services/auth";

import { requireWorkspace } from "../../../../../lib/auth";

export const runtime = "nodejs";

const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const owner = await requireWorkspace();
    const result = await readCvVariant(id, owner);
    if (!result) return new Response("CV version not found.", { headers, status: 404 });
    const { revision, variant } = result;
    const bytes = await renderCv(variant.profile, template, undefined, variant.order);
    const filename = variant.name.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 90);
    return new Response(new Uint8Array(bytes), {
      headers: {
        ...headers,
        "Content-Disposition": `attachment; filename="${filename}.pdf"`,
        "Content-Language": variant.profile.cvLanguage ?? "en",
        "Content-Type": "application/pdf",
        "X-Content-Type-Options": "nosniff",
        "X-CV-Library-Revision": String(revision),
      },
    });
  } catch (error) {
    return new Response("CV version unavailable.", {
      headers,
      status: error instanceof AuthAccessError || error instanceof ProfileAccessError ? 403 : 503,
    });
  }
}
