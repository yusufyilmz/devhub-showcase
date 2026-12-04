"use server";

import { cvImportStatus, extractCvImport } from "@/services/cv-import/cv-import";
import { googleProfileSetup, importGoogleProfile } from "@/services/google-profile/google-profile";
import {
  createManagedPortfolio,
  transferManagedPortfolio,
} from "@/services/management/write-portfolio";
import { readProfileKnowledge, saveProfile } from "@/services/profile/profile-save";
import { listProfileHistory, readProfileRevision } from "@/services/profile-history/history";
import { changePublication, publicationStatus } from "@/services/publication/publication";
import {
  changePublicationSchedule,
  loadPublicationSchedule,
} from "@/services/publication/publication-schedule";

export async function createManagedPortfolioAction(body: string) {
  return createManagedPortfolio(body);
}

export async function transferManagedPortfolioAction(id: string, body: string) {
  const result = await transferManagedPortfolio(id, body);
  return result;
}

export async function loadManagedPublicationScheduleAction(managedId?: string) {
  return loadPublicationSchedule(managedId);
}

export async function changeManagedPublicationScheduleAction(
  managedId: string | undefined,
  input: unknown,
) {
  return changePublicationSchedule(managedId, input);
}

export async function managedCvImportStatusAction() {
  return cvImportStatus();
}

export async function managedCvImportExtractAction(form: FormData) {
  return extractCvImport(form);
}

export async function managedGoogleProfileSetupAction() {
  return googleProfileSetup();
}

export async function managedImportGoogleProfileAction(input: unknown) {
  return importGoogleProfile(input);
}

export async function saveManagedProfileAction(managedId: string | undefined, input: unknown) {
  return saveProfile(managedId, input);
}

export async function managedProfileKnowledgeAction(managedId?: string) {
  return readProfileKnowledge(managedId);
}

export async function loadManagedPublicationAction(managedId?: string) {
  return publicationStatus(managedId);
}

export async function changeManagedPublicationAction(
  managedId: string | undefined,
  input: unknown,
) {
  return changePublication(input, managedId);
}

export async function listManagedHistoryAction(managedId?: string) {
  return listProfileHistory(managedId);
}

export async function readManagedRevisionAction(revision: number, managedId?: string) {
  return readProfileRevision(String(revision), managedId);
}
