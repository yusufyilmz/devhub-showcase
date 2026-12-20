"use client";

import { useSyncExternalStore } from "react";

import { pageForgeSectionBlocks } from "@internal/types/page";

import { ContactForm } from "../portfolio/sections/contact-form/fields/ContactForm";

const subscribe = () => () => {};

/** A visitor can only open their own mail app. Before hydration, never emit
 * a native form that could put field values into the page URL on submission. */
export function SectionInquiry({
  language,
  enabled,
  recipient,
}: {
  language?: string;
  enabled?: boolean;
  recipient?: string;
}) {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const locale = language?.split("-")[0];
  const address = pageForgeSectionBlocks.text.shape.inquiry.safeParse({ recipient });
  const email = enabled && ready && address.success ? address.data?.recipient : undefined;
  return (
    <ContactForm
      email={email ?? ""}
      language={locale === "tr" || locale === "es" ? locale : "en"}
      preview={!email}
    />
  );
}
