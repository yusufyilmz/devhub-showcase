import type { PortfolioProfile } from "@internal/types";
import { getNameInitials } from "@internal/types/portfolio";
import { initialsIconSvg } from "@mystudio/ui/initials-icon";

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
export function portfolioIcon(profile: PortfolioProfile) {
  return initialsIconSvg({
    color: brandColor(profile),
    initials: getNameInitials(profile.name),
    title: profile.name,
  });
}
