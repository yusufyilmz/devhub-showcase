import { renderCv } from "@internal/assistant/cv";
import template from "@internal/assistant/cv.hbs";
import { readCvVariant } from "@internal/lib/services/cv-library";
import { AuthAccessError } from "@mydevstudio/services/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store" };
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const result = await readCvVariant(id);
    if (!result) return new Response("CV version not found.", { headers, status: 404 });
    const { revision, variant } = result;
    const bytes = await renderCv(variant.profile, template, undefined, variant.order);
    const filename = variant.name.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 90);
    return new Response(new Uint8Array(bytes), {
      headers: {
        ...headers,
        "Content-Disposition": `attachment; filename="${filename}.pdf"`,
        "Content-Type": "application/pdf",
        "X-Content-Type-Options": "nosniff",
        "X-CV-Library-Revision": String(revision),
      },
    });
  } catch (error) {
    return new Response("CV version unavailable.", {
      headers,
      status: error instanceof AuthAccessError ? 403 : 503,
    });
  }
}
