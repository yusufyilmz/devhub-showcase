export type BillingRequest = (input: string, init?: RequestInit) => Promise<Response>;

export const defaultBillingRequest: BillingRequest = (input, init) => fetch(input, init);

/** Id and visibility of the owner's profile, supplied by the app as a server-backed read. */
export type ProfileStatusRead = () => Promise<
  | { ok: true; profile: { id: string; isPublic: boolean } }
  | { ok: false; error: string; status: number }
>;

/** Reads the owner's billing summary; the app supplies it from a server action. */
export type BillingSummaryRead = () => Promise<
  { ok: true; summary: unknown } | { ok: false; error: string }
>;

/** Assigns Pro to one of the owner's profiles; the app supplies it from a server action. */
export type BillingAssign = (input: {
  profileId: string | null;
  chatEnabled: boolean;
}) => Promise<{ ok: true } | { ok: false; error: string }>;

export interface BillingAccountActions {
  assign: BillingAssign;
  readProfile: ProfileStatusRead;
  readSummary: BillingSummaryRead;
}
