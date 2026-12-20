import { OwnerEditor } from "../../../features/editor/OwnerEditor";
import { ownerDraft } from "../../../features/editor/owner-draft";
import { env } from "../../../lib/env";
import { getLocale } from "../../../lib/locale";
import { publicLinks } from "../../../lib/origins";
import { saveProfileAction } from "./actions";

export const metadata = { robots: { follow: false, index: false }, title: "Edit portfolio" };

export default async function EditPage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const draft = await ownerDraft(username);
  const publicOrigin = new URL(publicLinks(username).profile).origin;
  return (
    <OwnerEditor
      key={draft.initial.id}
      {...draft}
      canSchedule={env.STUDIO_PUBLICATION_SCHEDULER_ENABLED}
      lang={await getLocale()}
      publicOrigin={publicOrigin}
      saveAction={saveProfileAction}
    />
  );
}
