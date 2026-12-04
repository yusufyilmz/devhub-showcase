"use client";

import { useRouter } from "next/navigation";

import { CircleAlert } from "lucide-react";

import { copy } from "@shared/config";
import { recoveryPageStyles } from "@shared/ui/layout";
import { StudioButton } from "@shared/ui/studio-button";

export function ErrorPage() {
  const router = useRouter();

  return (
    <div className={recoveryPageStyles.shell}>
      <section className={`${recoveryPageStyles.card} [--recovery-tone:var(--destructive)]`}>
        <span className={recoveryPageStyles.icon}>
          <CircleAlert aria-hidden="true" className="size-[1.375rem]" />
        </span>
        <p className={recoveryPageStyles.label}>Server error</p>
        <h1 className={recoveryPageStyles.title}>{copy.errorPage.title}</h1>
        <p className={recoveryPageStyles.description}>{copy.errorPage.message}</p>
        <div className={recoveryPageStyles.actions}>
          <StudioButton
            className={recoveryPageStyles.button}
            kind="back"
            onClick={() => router.back()}
            size="lg"
            variant="outline"
          />
          <StudioButton
            className={recoveryPageStyles.button}
            kind="home"
            onClick={() => router.replace("/")}
            size="lg"
            variant="outline"
          />
        </div>
      </section>
    </div>
  );
}
