"use client";

import { useRouter } from "next/navigation";

import { copy } from "@shared/config";
import { recoveryPageStyles } from "@shared/ui/layout";
import { NotFound } from "@shared/ui/not-found";
import { StudioButton } from "@shared/ui/studio-button";

export function NotFoundPage() {
  const router = useRouter();

  return (
    <NotFound
      buttonText={copy.cta.home}
      description={copy.notFoundPage.message}
      secondaryAction={
        <StudioButton
          className={recoveryPageStyles.button}
          kind="back"
          onClick={() => router.back()}
          size="lg"
          variant="outline"
        />
      }
      title={copy.notFoundPage.title}
    />
  );
}
