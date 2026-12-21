import type { PortfolioProfile } from "@internal/types";
import { createStructuredData } from "@mydevstudio/ui/seo";

export function createProfileStructuredData(profile: PortfolioProfile, canonicalUrl?: string) {
  const currentRole = profile.experiences.find((item) => !item.end);
  return createStructuredData({
    "@type": "Person",
    alumniOf: profile.education.map((item) => ({
      "@type": "CollegeOrUniversity",
      name: item.institution,
    })),
    description: profile.summary,
    jobTitle: profile.title,
    knowsAbout: Object.values(profile.skills).flat(),
    name: profile.name,
    sameAs: [profile.github, profile.linkedin, profile.website].filter(Boolean),
    url: canonicalUrl ?? profile.website,
    worksFor: currentRole ? { "@type": "Organization", name: currentRole.company } : undefined,
  });
}
