"use server";

import {
  createManagedPortfolio,
  transferManagedPortfolio,
} from "@/features/pageforge/portfolios/managed-portfolios/write-portfolio";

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
