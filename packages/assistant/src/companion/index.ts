export {
  fitnessCompanionFeatures,
  portfolioVisitorFeatures,
  studioCompanionFeatures,
} from "@internal/config";

export { accountPreferenceSession } from "./account-preference-session";
export { companionStorage, type TipSettings } from "./companion-storage";
export { fitnessGuide } from "./fitness-guide";
export { portfolioGuide, studioEditorGuide, studioHomeGuide, studioPublicGuide } from "./guides";
export type {
  AgentCompanionProps,
  AgentFeature,
  AgentGuide,
  AgentNotice,
  CompanionEvent,
  CompanionFeed,
} from "./types";
