"use client";

import { useRouter } from "next/navigation";

import { ArrowLeft } from "lucide-react";

import { useMessages } from "@shared/i18n/react";

import { StudioButton } from "../../actions/studio-button";
import { NotFound } from "../../feedback/not-found";
import { recoveryPageStyles } from "./styles";

export function NotFoundPage() {
  const router = useRouter();
  const { pages } = useMessages();
  const { notFoundPage } = pages;

  return (
    <NotFound
      buttonText={notFoundPage.goHome}
      description={notFoundPage.message}
      secondaryAction={
        <StudioButton
          className={recoveryPageStyles.button}
          onClick={() => router.back()}
          size="lg"
          startIcon={<ArrowLeft className="rtl:rotate-180" />}
          variant="outline"
        >
          {notFoundPage.goBack}
        </StudioButton>
      }
      title={notFoundPage.title}
    />
  );
}
