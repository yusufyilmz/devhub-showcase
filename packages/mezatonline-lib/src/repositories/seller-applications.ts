import type { SupabaseClient } from "@supabase/supabase-js";

export type SellerApplicationDetails = {
  business_name: string | null;
  city: string;
  display_name: string;
  seller_type: "individual" | "business";
};

export type SellerApplication = SellerApplicationDetails & {
  status: "pending" | "verified" | "rejected";
};

export function readSellerApplication(client: SupabaseClient, applicantId: string) {
  return client
    .from("seller_applications")
    .select("business_name,city,display_name,seller_type,status")
    .eq("applicant_id", applicantId)
    .maybeSingle<SellerApplication>();
}

export function submitSellerApplication(
  client: SupabaseClient,
  applicantId: string,
  details: SellerApplicationDetails,
) {
  return client.from("seller_applications").insert({ ...details, applicant_id: applicantId });
}

export type PendingSellerApplication = SellerApplicationDetails & {
  applicant_id: string;
  submitted_at: string;
};

export function listPendingSellerApplications(client: SupabaseClient, reviewerId: string) {
  return client
    .from("seller_applications")
    .select("applicant_id,business_name,city,display_name,seller_type,submitted_at")
    .eq("status", "pending")
    .neq("applicant_id", reviewerId)
    .order("submitted_at")
    .limit(50)
    .overrideTypes<PendingSellerApplication[]>();
}

export function decideSellerApplication(
  client: SupabaseClient,
  applicantId: string,
  status: "verified" | "rejected",
) {
  return client
    .from("seller_applications")
    .update({ status })
    .eq("applicant_id", applicantId)
    .eq("status", "pending")
    .select("applicant_id")
    .maybeSingle();
}
