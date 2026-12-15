"use server";

import { prepareInterview } from "@/features/assistant/interview-prep";
import { assistantStatus, proposeStudioEdit } from "@/features/assistant/studio-assistant";
import { saveProfile } from "@/features/pageforge/portfolios/profile-save";

export async function chatAssistantStatusAction() {
  return assistantStatus();
}

export async function chatAssistantProposeAction(input: unknown) {
  return proposeStudioEdit(input);
}

export async function chatInterviewPrepAction(input: unknown) {
  return prepareInterview(input);
}

export async function saveChatProfileAction(managedId: string | undefined, input: unknown) {
  return saveProfile(managedId, input);
}
