import type { FitnessSuggestion, TaskEditProposal } from "@shared/assistant/fitness-contract";
import type { Task } from "@shared/lib/types";

export interface TaskEditorTarget {
  editDraft?: TaskEditProposal;
  parent?: Task;
  scheduleDraft?: { time: string; weekdays: number[] };
  suggestion?: FitnessSuggestion;
  task?: Task;
}
