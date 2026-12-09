/** RFC 4122 UUID v4 via the runtime `crypto` global (Node 19+ and modern browsers). */
export function generateRandomUUID() {
  return crypto.randomUUID();
}
