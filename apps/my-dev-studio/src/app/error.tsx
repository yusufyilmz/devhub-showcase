"use client";

import { useMessages } from "@shared/i18n/react";
import { ErrorPage } from "@shared/ui/error-page";

export default function ErrorRoute(): React.JSX.Element {
  const { pages } = useMessages();
  return <ErrorPage labels={pages.errorPage} />;
}
