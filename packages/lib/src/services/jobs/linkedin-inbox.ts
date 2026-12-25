import type { extractLinkedInAlert } from "./linkedin-alert";
import { createJobStorageClient, type JobStorageSettings } from "./storage";

/** Queue LinkedIn alert messages */
export async function enqueueLinkedInAlert(
  storage: JobStorageSettings,
  input: {
    addressToken: string;
    candidates: ReturnType<typeof extractLinkedInAlert>;
    verifiedSender: string;
  },
) {
  const { error } = await createJobStorageClient(storage).rpc("enqueue_linkedin_alert", {
    address_token: input.addressToken,
    candidates: input.candidates,
    verified_sender: input.verifiedSender,
  });
  return !error;
}
