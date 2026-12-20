"use client";

import { useRouter } from "next/navigation";

import { ArrowLeft } from "lucide-react";

import { Button } from "../../actions/button";
import { NotFound } from "../../feedback/not-found";
import { recoveryPageStyles } from "./styles";

const defaults = {
  goBack: "Go Back",
  goHome: "Go Home",
  message: "Oops! The page you're looking for doesn't exist.",
  title: "Page Not Found",
};

export function NotFoundPage({
  labels,
  homeHref = "/",
}: {
  labels?: Partial<typeof defaults>;
  homeHref?: string;
}) {
  const router = useRouter();
  const notFoundPage = { ...defaults, ...labels };

  return (
    <NotFound
      buttonText={notFoundPage.goHome}
      description={notFoundPage.message}
      homeHref={homeHref}
      secondaryAction={
        <Button
          className={recoveryPageStyles.button}
          onClick={() => router.back()}
          size="lg"
          startIcon={<ArrowLeft className="rtl:rotate-180" />}
          variant="outline"
        >
          {notFoundPage.goBack}
        </Button>
      }
      title={notFoundPage.title}
    />
  );
}
