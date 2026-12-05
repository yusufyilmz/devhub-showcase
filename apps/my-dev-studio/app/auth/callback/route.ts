import { cookies } from "next/headers";

import { authHandlers } from "@/services/admin/get-auth-handlers";
import {
  pageForgeCreationReturn,
  pageForgeReturnCookie,
} from "@/services/pageforge/creation-return";

export async function GET(request: Request) {
  const response = await authHandlers.callback(request);
  const jar = await cookies();
  const pending = jar.get(pageForgeReturnCookie);
  if (!pending) return response;
  jar.delete(pageForgeReturnCookie);
  const next = pageForgeCreationReturn(pending.value);
  const studio = new URL("/studio", request.url);
  if (response.status === 303 && next && response.headers.get("location") === studio.href) {
    response.headers.set("location", new URL(next, studio).href);
  }
  return response;
}
