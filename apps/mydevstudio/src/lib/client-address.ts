import { clientAddress as readClientAddress } from "@internal/utils/client-address";

import { env } from "../env";

/** Trust provider metadata only on Vercel. Other hosts share a conservative fallback. */
export function clientAddress(headers: Pick<Headers, "get">) {
  return readClientAddress(
    headers,
    env.VERCEL_ENV === "preview" || env.VERCEL_ENV === "production",
  );
}
