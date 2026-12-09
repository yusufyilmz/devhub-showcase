import type { CatalogItemFields } from "@shared/mezatonline-lib/repositories/catalog-items";
import type { ProfileDetails } from "@shared/mezatonline-lib/repositories/profiles";
import type { SellerApplicationDetails } from "@shared/mezatonline-lib/repositories/seller-applications";
import type { OfferState } from "@shared/mezatonline-lib/services/auction";

export type FormAction<State> = (state: State, formData: FormData) => Promise<State>;

export type SignInState = OfferState;
export type ProfileSaveState = {
  message: string;
  status: "idle" | "error" | "saved";
  values?: ProfileDetails;
};
export type ItemSaveState = { error: string; fields?: CatalogItemFields };
export type SellerApplicationState = { error: string; details?: SellerApplicationDetails };

export type SignOutAction = (formData: FormData) => Promise<void>;
export type PlaceOfferAction = FormAction<OfferState>;
