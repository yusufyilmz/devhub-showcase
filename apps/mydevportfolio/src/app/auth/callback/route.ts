import { cookies } from "next/headers";

import { authHandlers, invalidOrigin, layoutCookie } from "../../../lib/auth-handlers";
import { env } from "../../../lib/env";
import { authorRequest } from "../../../lib/origins";

export async function GET(request: Request) {
  if (!authorRequest(request)) return invalidOrigin();
  const jar = await cookies();
  const layout = jar.get(layoutCookie)?.value;
  if (layout) jar.delete(layoutCookie);
  const callback = new URL("/auth/callback", env.MYDEVPORTFOLIO_ORIGIN);
  callback.search = new URL(request.url).search;
  return authHandlers(layout).callback(new Request(callback));
}
