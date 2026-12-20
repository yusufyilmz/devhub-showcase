"use server";

import {
  changePublication,
  changeSchedule,
  history,
  loadPublication,
  loadSchedule,
  saveDraft,
} from "../../../lib/profile-actions";

export async function saveProfileAction(input: unknown) {
  return saveDraft(input);
}

export async function listProfileHistoryAction(id: string) {
  return history.listProfileHistory(id);
}

export async function readProfileRevisionAction(revision: number, id: string) {
  return history.readProfileRevision(String(revision), id);
}

export async function loadPublicationAction(id: string) {
  return loadPublication(id);
}

export async function changePublicationAction(id: string, input: unknown) {
  return changePublication(id, input);
}

export async function loadPublicationScheduleAction(id: string) {
  return loadSchedule(id);
}

export async function changePublicationScheduleAction(id: string, input: unknown) {
  return changeSchedule(id, input);
}
