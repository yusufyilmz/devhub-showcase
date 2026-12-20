import { isIP } from "node:net";

import { env } from "@/env";

/** Trust provider metadata only on Vercel. Other hosts share a conservative fallback. */
export function clientAddress(headers: Pick<Headers, "get">) {
  if (env.VERCEL_ENV !== "preview" && env.VERCEL_ENV !== "production") return "unknown";
  const address = headers.get("x-vercel-forwarded-for")?.trim() ?? "";
  if (address.includes("%")) return "unknown";
  switch (isIP(address)) {
    case 4:
      return address;
    case 6:
      return new URL(`http://[${address}]`).hostname.slice(1, -1);
    default:
      return "unknown";
  }
}
