import type { PortfolioProfile } from "@internal/types";

export function createProfileStructuredData(profile: PortfolioProfile, canonicalUrl?: string) {
  const currentRole = profile.experiences.find((item) => !item.end);
  const url = canonicalUrl ?? profile.website;
  const person = `${url}#person`;
  return {
    "@context": "https://schema.org" as const,
    "@graph": [
      { "@type": "ProfilePage", mainEntity: { "@id": person }, name: profile.name, url },
      {
        "@id": person,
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
        url,
        worksFor: currentRole ? { "@type": "Organization", name: currentRole.company } : undefined,
      },
    ],
  };
}
