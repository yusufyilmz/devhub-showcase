"use client";

import { useRouter } from "next/navigation";

import { ArrowLeft, CircleAlert, House } from "lucide-react";

import { Button } from "../../actions/button";
import { recoveryPageStyles } from "./styles";

const defaults = {
  eyebrow: "Server error",
  goBack: "Go Back",
  goHome: "Go Home",
  message: "Something went wrong. Please try again later.",
  title: "Internal Server Error",
};

export function ErrorPage({
  labels,
  homeHref = "/",
}: {
  labels?: Partial<typeof defaults>;
  homeHref?: string;
}) {
  const router = useRouter();
  const errorPage = { ...defaults, ...labels };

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
          <Button
            className={recoveryPageStyles.button}
            onClick={() => router.back()}
            size="lg"
            startIcon={<ArrowLeft className="rtl:rotate-180" />}
            variant="outline"
          >
            {errorPage.goBack}
          </Button>
          <Button
            className={recoveryPageStyles.button}
            onClick={() => router.replace(homeHref)}
            size="lg"
            startIcon={<House />}
            variant="outline"
          >
            {errorPage.goHome}
          </Button>
        </div>
      </section>
    </div>
  );
}
