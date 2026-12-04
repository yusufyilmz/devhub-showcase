"use client";

import { useRouter } from "next/navigation";

import { ArrowLeft, CircleAlert, House } from "lucide-react";

import { useMessages } from "@shared/i18n/react";
import { recoveryPageStyles } from "@shared/ui/layout";
import { StudioButton } from "@shared/ui/studio-button";

export function ErrorPage() {
  const router = useRouter();
  const { pages } = useMessages();
  const { errorPage } = pages;

  return (
    <div className={recoveryPageStyles.shell}>
      <section className={`${recoveryPageStyles.card} [--recovery-tone:var(--destructive)]`}>
        <span className={recoveryPageStyles.icon}>
          <CircleAlert aria-hidden="true" className="size-[1.375rem]" />
        </span>
        <p className={recoveryPageStyles.label}>{errorPage.eyebrow}</p>
        <h1 className={recoveryPageStyles.title}>{errorPage.title}</h1>
        <p className={recoveryPageStyles.description}>{errorPage.message}</p>
        <div className={recoveryPageStyles.actions}>
          <StudioButton
            className={recoveryPageStyles.button}
            onClick={() => router.back()}
            size="lg"
            startIcon={<ArrowLeft className="rtl:rotate-180" />}
            variant="outline"
          >
            {errorPage.goBack}
          </StudioButton>
          <StudioButton
            className={recoveryPageStyles.button}
            onClick={() => router.replace("/")}
            size="lg"
            startIcon={<House />}
            variant="outline"
          >
            {errorPage.goHome}
          </StudioButton>
        </div>
      </section>
    </div>
  );
}
