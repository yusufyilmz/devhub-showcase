"use server";

import { loadCvLibrary, saveCvLibrary } from "@internal/lib/services/cv-library";
import { loadSectionLibrary, saveSectionLibrary } from "@internal/lib/services/section-library";
import type { ReviewState } from "@internal/types";

import { decidePortfolioReview } from "@/features/reviews/services/get-service";

import { prepareInterview } from "../../../features/assistant/services/interview-prep";
import {
  assistantStatus,
  proposeStudioEdit,
} from "../../../features/assistant/services/studio-assistant";
import { cvImportStatus, extractCvImport } from "../../../features/cv/services/cv-import";
import {
  googleProfileSetup,
  importGoogleProfile,
} from "../../../features/pageforge/portfolios/google-import/google-profile";
import {
  listProfileHistory,
  readProfileRevision,
} from "../../../features/pageforge/portfolios/profile-history";
import {
  readProfileKnowledge,
  saveProfile,
} from "../../../features/pageforge/portfolios/profile-save";
import {
  changePublication,
  publicationStatus,
} from "../../../features/pageforge/portfolios/publishing/publication";
import {
  changePublicationSchedule,
  loadPublicationSchedule,
} from "../../../features/pageforge/portfolios/publishing/publication-schedule";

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
