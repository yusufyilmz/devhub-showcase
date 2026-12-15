import { redirect } from "next/navigation";

import { Background } from "@shared/ui/background";

import { getAccountMenu } from "@/components/account-menu/GetAccountMenu";
import { StudioChat } from "@/features/assistant/chat";
import { requireWorkspace } from "@/features/auth/get-auth";

import {
  chatAssistantProposeAction,
  chatAssistantStatusAction,
  chatInterviewPrepAction,
  saveChatProfileAction,
} from "./actions";

export const metadata = {
  robots: { follow: false, index: false },
  title: "Studio assistant",
};

export default async function ChatPage() {
  let workspace: Awaited<ReturnType<typeof requireWorkspace>>;
  try {
    workspace = await requireWorkspace();
  } catch {
    redirect("/login");
  }
  const snapshot = await workspace.readProfile();
  if (!snapshot) redirect("/studio");
  return (
    <Background className="min-h-dvh" effect="aurora">
      <StudioChat
        accountMenu={await getAccountMenu({ protectDraft: true })}
        assistantActions={{
          interviewPrep: chatInterviewPrepAction,
          propose: chatAssistantProposeAction,
          status: chatAssistantStatusAction,
        }}
        initial={snapshot}
        saveProfile={saveChatProfileAction}
      />
    </Background>
  );
}
