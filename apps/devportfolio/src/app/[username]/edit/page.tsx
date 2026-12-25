import { env } from "@/env/index";
import { OwnerEditor } from "@/features/editor/components/OwnerEditor";
import { ownerDraft } from "@/features/editor/services/owner-draft";
import { getLocale } from "@/utils/locale";
import { publicLinks } from "@/utils/origins";

import { saveProfileAction } from "./actions";

export const metadata = { robots: { follow: false, index: false }, title: "Edit portfolio" };

export default async function EditPage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const draft = await ownerDraft(username);
  const publicOrigin = new URL(publicLinks(username).profile).origin;
  return (
    // The editor previews a published portfolio, whose skip link must not replace the app's.
    <div data-keep-skip-link>
      <OwnerEditor
        key={draft.initial.id}
        {...draft}
        canSchedule={env.STUDIO_PUBLICATION_SCHEDULER_ENABLED}
        lang={await getLocale()}
        publicOrigin={publicOrigin}
        saveAction={saveProfileAction}
      />
    </div>
  );
}
