"use client";

import { useMessages } from "@shared/i18n/react";
import { NotFoundPage } from "@shared/ui/not-found-page";

export default function ErrorRoute(): React.JSX.Element {
  const { pages } = useMessages();
  return <NotFoundPage labels={pages.notFoundPage} />;
}
