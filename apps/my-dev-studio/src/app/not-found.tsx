"use client";

import { useMessages } from "@internal/config/i18n/react";
import { NotFoundPage } from "@mydevstudio/ui/not-found-page";

export default function ErrorRoute(): React.JSX.Element {
  const { pages } = useMessages();
  return <NotFoundPage labels={pages.notFoundPage} />;
}
