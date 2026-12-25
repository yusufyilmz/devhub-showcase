import { saveProfileAction } from "@/app/[username]/edit/actions";
import { Setup } from "@/components/setup/Setup";
import { ownerDraft } from "@/lib/editor/owner-draft";
import { getLocale } from "@/utils/locale";
import { selectedLayout } from "@/utils/origins";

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
