import { notFound, redirect } from "next/navigation";

import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { sitePath } from "@/services/pageforge/builder-paths";

export default async function Page({ params }: { params: Promise<{ siteId: string }> }) {
  const id = pageForgeIdSchema.safeParse((await params).siteId);
  if (!id.success) notFound();
  redirect(sitePath(id.data));
}
