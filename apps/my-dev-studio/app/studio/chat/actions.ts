"use server";

import { prepareInterview } from "@/services/assistant/interview-prep";
import { assistantStatus, proposeStudioEdit } from "@/services/assistant/studio-assistant";
import { saveProfile } from "@/services/profile/profile-save";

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
