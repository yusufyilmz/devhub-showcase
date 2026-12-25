import { type PortfolioProfile, portfolioTypes, profileSchema } from "@internal/types";

export function initialSetup(profile: PortfolioProfile, layout?: string): PortfolioProfile {
  if (profile.templateChosen !== false) return profile;
  const choice = portfolioTypes.find((item) => item.id === layout);
  return {
    ...profile,
    name: profile.name === "Your name" ? "" : profile.name,
    portfolioType: choice?.id ?? profile.portfolioType ?? "engineer",
    title: profile.title === "Add your professional title" ? "" : profile.title,
  };
}

/** A new draft needs only a name and a title. Keep withheld contact details off both outputs. */
export function prepareDraft(profile: PortfolioProfile): PortfolioProfile {
  if (profile.templateChosen !== false) return profile;
  const noLocation = !profile.location.trim() || profile.location === "Add your location";
  const summary = profile.summary.trim();
  const defaults = { email: false, phone: false, ...(noLocation && { location: false }) };
  return {
    ...profile,
    cvFields: { ...defaults, ...profile.cvFields },
    cvLayout:
      portfolioTypes.find((item) => item.id === profile.portfolioType)?.cvLayout ?? "classic",
    location: noLocation ? "Not specified" : profile.location,
    summary:
      !summary || summary === "Add a short professional summary." ? profile.title.trim() : summary,
    templateChosen: true,
    websiteFields: { ...defaults, ...profile.websiteFields },
  };
}

/** Validate locally, before review. No file or unreviewed content goes to the server. */
export async function readImport(file: File) {
  if (file.size > 250_000 || !file.name.toLowerCase().endsWith(".json"))
    throw new Error("Invalid portfolio file");
  const parsed = profileSchema.parse(JSON.parse(await file.text()));
  return { ...parsed, projects: parsed.projects.map((project) => ({ ...project, public: false })) };
}
