"use server";

import type { ReviewState } from "@shared/lib/types";

import { loadCvLibrary, saveCvLibrary } from "@/services/cv-variants/cv-library";
import { listProfileHistory, readProfileRevision } from "@/services/profile-history/history";
import { changePublication, publicationStatus } from "@/services/publication/publication";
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
