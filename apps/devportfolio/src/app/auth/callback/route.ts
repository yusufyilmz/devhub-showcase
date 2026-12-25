import { cookies } from "next/headers";

import { env } from "@/env/index";
import { authHandlers, invalidOrigin, layoutCookie } from "@/lib/auth/auth-handlers";
import { authorRequest } from "@/utils/origins";

export async function GET(request: Request) {
  if (!authorRequest(request)) return invalidOrigin();
  const jar = await cookies();
  const layout = jar.get(layoutCookie)?.value;
  if (layout) jar.delete(layoutCookie);
  const callback = new URL("/auth/callback", env.MYDEVPORTFOLIO_ORIGIN);
  callback.search = new URL(request.url).search;
  return authHandlers(layout).callback(new Request(callback));
}
