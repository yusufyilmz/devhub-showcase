import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { readPortfolioAccessStatus } from "@internal/lib/services/published-profile";
import { PortfolioPasswordGate } from "@mydevstudio/ui/portfolio-password-gate";

import { unlockPortfolioAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  description: "Enter the password shared by the portfolio owner.",
  robots: { follow: false, index: false },
  title: "Protected portfolio | MyDevStudio",
};
export default async function AccessPage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  if (!(await readPortfolioAccessStatus(username))) notFound();
  return (
    <PortfolioPasswordGate
      successPath={`/${encodeURIComponent(username)}`}
      unlock={unlockPortfolioAction.bind(null, username)}
    />
  );
}
