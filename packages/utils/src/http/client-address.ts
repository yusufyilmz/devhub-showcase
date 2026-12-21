import { isIP } from "node:net";

/**
 * Read the visitor address from the platform header.
 * Pass `trusted` only on hosts that set `x-vercel-forwarded-for` themselves.
 * Every other case returns the conservative fallback `"unknown"`.
 */
export function clientAddress(headers: Pick<Headers, "get">, trusted: boolean) {
  if (!trusted) return "unknown";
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
