"use server";

import type { ReviewState } from "@shared/lib/types";

import { prepareInterview } from "@/services/assistant/interview-prep";
import { assistantStatus, proposeStudioEdit } from "@/services/assistant/studio-assistant";
import { cvImportStatus, extractCvImport } from "@/services/cv-import/cv-import";
import { loadCvLibrary, saveCvLibrary } from "@/services/cv-variants/cv-library";
import { googleProfileSetup, importGoogleProfile } from "@/services/google-profile/google-profile";
import { readProfileKnowledge, saveProfile } from "@/services/profile/profile-save";
import { listProfileHistory, readProfileRevision } from "@/services/profile-history/history";
import { changePublication, publicationStatus } from "@/services/publication/publication";
import {
  changePublicationSchedule,
  loadPublicationSchedule,
} from "@/services/publication/publication-schedule";
import { decidePortfolioReview } from "@/services/review/get-service";
import {
  loadSectionLibrary,
  saveSectionLibrary,
} from "@/services/section-templates/section-library";

export async function submitPortfolioReviewAction(
  id: string,
  state: ReviewState,
  updatedAt: string,
) {
  return decidePortfolioReview(id, state, updatedAt);
}

export async function loadSectionLibraryAction() {
  return loadSectionLibrary();
}

export async function saveSectionLibraryAction(input: unknown) {
  return saveSectionLibrary(input);
}

export async function loadCvLibraryAction() {
  return loadCvLibrary();
}

export async function saveCvLibraryAction(input: unknown) {
  return saveCvLibrary(input);
}

export async function loadPublicationScheduleAction(managedId?: string) {
  return loadPublicationSchedule(managedId);
}

export async function changePublicationScheduleAction(
  managedId: string | undefined,
  input: unknown,
) {
  return changePublicationSchedule(managedId, input);
}

export async function assistantStatusAction() {
  return assistantStatus();
}

export async function assistantProposeAction(input: unknown) {
  return proposeStudioEdit(input);
}

export async function interviewPrepAction(input: unknown) {
  return prepareInterview(input);
}

export async function cvImportStatusAction() {
  return cvImportStatus();
}

export async function cvImportExtractAction(form: FormData) {
  return extractCvImport(form);
}

export async function googleProfileSetupAction() {
  return googleProfileSetup();
}

export async function importGoogleProfileAction(input: unknown) {
  return importGoogleProfile(input);
}

export async function saveProfileAction(managedId: string | undefined, input: unknown) {
  return saveProfile(managedId, input);
}

export async function profileKnowledgeAction(managedId?: string) {
  return readProfileKnowledge(managedId);
}

export async function loadPublicationAction(managedId?: string) {
  return publicationStatus(managedId);
}

export async function changePublicationAction(managedId: string | undefined, input: unknown) {
  return changePublication(input, managedId);
}

export async function listProfileHistoryAction(managedId?: string) {
  return listProfileHistory(managedId);
}

export async function readProfileRevisionAction(revision: number, managedId?: string) {
  return readProfileRevision(String(revision), managedId);
}
