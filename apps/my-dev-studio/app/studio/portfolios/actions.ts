"use server";

import {
  createManagedPortfolio,
  transferManagedPortfolio,
} from "@/services/management/write-portfolio";
import { listProfileHistory, readProfileRevision } from "@/services/profile-history/history";
import { changePublication, publicationStatus } from "@/services/publication/publication";

export async function createManagedPortfolioAction(body: string) {
  return createManagedPortfolio(body);
}

export async function transferManagedPortfolioAction(id: string, body: string) {
  const result = await transferManagedPortfolio(id, body);
  return result;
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
