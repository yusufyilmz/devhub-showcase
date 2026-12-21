import { redirect } from "next/navigation";

import { editCvPath } from "@internal/types";

import { getModeratedPortfolioUsername } from "@/features/reviews/services/get-service";

export default async function ReviewsPage() {
  const username = await getModeratedPortfolioUsername().catch(() => redirect("/login"));
  if (!username) redirect("/studio");

  redirect(`${editCvPath(username)}?tab=reviews`);
}
