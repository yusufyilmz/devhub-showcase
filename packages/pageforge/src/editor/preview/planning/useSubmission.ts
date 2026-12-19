import { useState } from "react";

// The host owns the mutation and the resulting records. Show its localized
// failure label without displaying raw service errors in the browser.
export type Submission = void | Promise<void>;
export function useSubmission() {
  const [state, setState] = useState<"idle" | "saving" | "failed">("idle");
  async function submit(action: () => Submission) {
    if (state === "saving") return false;
    setState("saving");
    try {
      await action();
      setState("idle");
      return true;
    } catch {
      setState("failed");
      return false;
    }
  }
  return { failed: state === "failed", saving: state === "saving", submit };
}
