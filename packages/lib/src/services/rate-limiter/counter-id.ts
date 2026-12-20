import { createHash } from "node:crypto";

export function counterId(value: string) {
  return createHash("sha256").update(value).digest("hex");
}
