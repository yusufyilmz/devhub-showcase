export type PageChrome =
  | { kind: "home"; locale: "en" | "tr" }
  | { kind: "legal"; path: string }
  | { kind: "studio"; path: string }
  | null;

/**
 * Which header and footer a URL gets. `segments` come after the proxy rewrite, so a custom domain
 * reads as its hosted site.
 */
export function getPageChrome(
  segments: readonly string[],
  query: { chat?: string } = {},
): PageChrome {
  const [first, second] = segments;
  const last = segments.at(-1);
  const path = `/${segments.join("/")}`;

  if (segments.length === 0)
    return query.chat === "preview" ? null : { kind: "home", locale: "en" };
  if (segments.length === 1 && first === "tr") return { kind: "home", locale: "tr" };
  if (segments.length === 2 && first === "auth" && (second === "privacy" || second === "terms"))
    return { kind: "legal", path };
  if (segments.length === 1 && first === "login") return { kind: "legal", path };
  if (first === "studio") {
    const chat = segments.length === 2 && second === "chat";
    const preview =
      segments.length === 6 && second === "sites" && segments[3] === "pages" && last === "preview";
    return chat || preview ? null : { kind: "studio", path };
  }
  if (segments.length === 2 && (second === "edit" || second === "review"))
    return { kind: "studio", path };
  return null;
}
