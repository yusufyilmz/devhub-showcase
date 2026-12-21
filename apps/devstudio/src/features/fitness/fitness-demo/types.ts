import type { FitnessSuggestion, TaskEditProposal } from "@internal/assistant/fitness";
import type { Task } from "@internal/types";

export interface TaskEditorTarget {
  editDraft?: TaskEditProposal;
  parent?: Task;
  scheduleDraft?: { time: string; weekdays: number[] };
  suggestion?: FitnessSuggestion;
  task?: Task;
}
