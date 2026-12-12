import { redirect } from "next/navigation";

import { Background } from "@shared/ui_old/background";

import { requireWorkspace } from "@/services/admin/get-auth";
import { getAccountMenu } from "@/services/home/get-account-menu";
import { StudioChat } from "@/views/studio-chat";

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
