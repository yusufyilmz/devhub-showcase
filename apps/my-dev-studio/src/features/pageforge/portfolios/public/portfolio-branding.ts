import type { PortfolioProfile } from "@internal/types";
import { getNameInitials } from "@internal/types/portfolio";

export function brandColor(profile: PortfolioProfile) {
  const colors = {
    amber: "#fbbf24",
    cyan: "#22d3ee",
    emerald: "#34d399",
    rose: "#fb7185",
    violet: "#a78bfa",
  };
  return colors[profile.appearance?.accent ?? "cyan"] ?? colors.cyan;
}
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
export function portfolioIcon(profile: PortfolioProfile) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><title>${escapeXml(profile.name)}</title><rect width="64" height="64" rx="16" fill="#111827"/><text x="32" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-size="27" font-weight="700" fill="${brandColor(profile)}">${escapeXml(getNameInitials(profile.name))}</text></svg>`;
}
