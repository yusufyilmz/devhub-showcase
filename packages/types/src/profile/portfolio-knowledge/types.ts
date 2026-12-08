import type { PortfolioLanguage } from "../../portfolio/languages";
import type { PortfolioProfile } from "../profile/contract";

export type KnowledgeSource = {
  profileId: string;
  username: string;
  revision: number;
  updatedAt: string;
};
export type KnowledgeItem = {
  id: string;
  title: string;
  body: string;
  details?: string[];
  url?: string;
  period?: string;
  value?: string;
};
export type KnowledgeSection = { id: string; title: string; items: KnowledgeItem[] };
export type PublicPortfolioKnowledge = {
  schemaVersion: 1;
  audience: "public";
  source: KnowledgeSource;
  language: PortfolioLanguage;
  identity: Pick<PortfolioProfile, "name" | "title" | "summary" | "location">;
  contact: Pick<PortfolioProfile, "email" | "phone" | "website" | "github" | "linkedin">;
  sections: KnowledgeSection[];
};
export type OwnerPortfolioKnowledge = {
  schemaVersion: 1;
  audience: "owner";
  source: KnowledgeSource;
  profile: PortfolioProfile;
};
