import type { PageForgeReview } from "@internal/types";

// A translated route follows the source page's path, even if its own slug differs.
export function draftPath(review: PageForgeReview, page: PageForgeReview["pages"][number]) {
  const link = review.settings.translations?.find(({ pageId }) => pageId === page.id);
  const source = link && review.pages.find(({ id }) => id === link.sourcePageId);
  const path = (source ?? page).id === review.settings.homePageId ? "" : (source ?? page).slug;
  return link && source ? [link.locale, path].filter(Boolean).join("/") : path;
}
