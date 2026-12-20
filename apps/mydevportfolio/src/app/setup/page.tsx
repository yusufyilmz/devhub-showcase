import { ownerDraft } from "../../features/editor/owner-draft";
import { Setup } from "../../features/setup/Setup";
import { getLocale } from "../../lib/locale";
import { selectedLayout } from "../../lib/origins";
import { saveProfileAction } from "../[username]/edit/actions";

export const metadata = { robots: { follow: false, index: false }, title: "Create a portfolio" };

export default async function SetupPage({
  searchParams,
}: {
  searchParams: Promise<{ layout?: string | string[] }>;
}) {
  const layout = selectedLayout((await searchParams).layout);
  const draft = await ownerDraft(undefined, layout);
  return (
    <Setup {...draft} lang={await getLocale()} layout={layout} saveAction={saveProfileAction} />
  );
}
