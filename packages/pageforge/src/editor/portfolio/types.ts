import type { AssistantTaskOptions, PortfolioProfile } from "@internal/types";
import type { CompletionItem as ChecklistItem } from "@mydevstudio/ui/portfolio/controls";

export type PortfolioEditorProps = {
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
};

export type FieldVisibilityOptions = PortfolioEditorProps & {
  surfaces?: readonly ("website" | "cv")[];
};

export type CompletionItem = ChecklistItem<"Profile" | "Projects" | "Experience" | "Skills">;
export type PortfolioHistoryState = {
  past: PortfolioProfile[];
  present: PortfolioProfile;
  future: PortfolioProfile[];
};
export type AssistantToolsProps = {
  profile: PortfolioProfile;
  value: AssistantTaskOptions | undefined;
  onChange: (value: AssistantTaskOptions | undefined) => void;
  disabled?: boolean;
};

export type AssistantFeedbackProps = {
  feedback: NonNullable<import("@internal/types").AiEditProposal["feedback"]>;
  onNavigate?: (tab: string) => void;
  editorHref?: string;
};
