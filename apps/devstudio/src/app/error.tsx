"use client";

import { useMessages } from "@internal/config/i18n/react";
import { ErrorPage } from "@mystudio/ui/error-page";

export default function ErrorRoute(): React.JSX.Element {
  const { pages } = useMessages();
  return <ErrorPage labels={pages.errorPage} />;
}
