export type JobMatchScorer = (
  context: { cv: unknown; jobs: { id: string; listing: unknown }[] },
  signal: AbortSignal,
) => Promise<{
  matches: {
    id: string;
    matchedSkills: string[];
    missingRequirements: string[];
    reason: string;
    score: number;
  }[];
}>;
