function escapeXml(text: string) {
  return text.replace(
    /[<>&"']/g,
    (character) =>
      ({
        "'": "&apos;",
        '"': "&quot;",
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
      })[character] as string,
  );
}
/** SVG markup for a square icon with initials, for favicon responses. All text is escaped. */
export function initialsIconSvg({
  color,
  initials,
  title,
}: {
  color: string;
  initials: string;
  title: string;
}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><title>${escapeXml(title)}</title><rect width="64" height="64" rx="16" fill="#111827"/><text x="32" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-size="27" font-weight="700" fill="${escapeXml(color)}">${escapeXml(initials)}</text></svg>`;
}
