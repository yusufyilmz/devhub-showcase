"use server";

import {
  type CvLibraryResult,
  loadCvLibrary,
  saveCvLibrary,
} from "@internal/lib/services/cv-library";

import { workspace } from "../../../lib/profile-actions";

const unavailable = {
  error: "Reopen the editor to access your private CV versions.",
  ok: false,
} as const;

export async function loadCvLibraryAction(profileId: string): Promise<CvLibraryResult> {
  const owner = await workspace(profileId).catch(() => null);
  return owner ? loadCvLibrary(owner) : unavailable;
}

export async function saveCvLibraryAction(
  profileId: string,
  input: unknown,
): Promise<CvLibraryResult> {
  const owner = await workspace(profileId).catch(() => null);
  return owner ? saveCvLibrary(input, owner) : unavailable;
}
