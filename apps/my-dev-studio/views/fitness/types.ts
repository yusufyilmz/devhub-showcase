import type { FitnessSuggestion, TaskEditProposal } from "@shared/assistant/fitness";
import type { Task } from "@shared/types";

export interface TaskEditorTarget {
  editDraft?: TaskEditProposal;
  parent?: Task;
  scheduleDraft?: { time: string; weekdays: number[] };
  suggestion?: FitnessSuggestion;
  task?: Task;
}
