import { notFound, redirect } from "next/navigation";

import { portfolioTemplates } from "@internal/config/portfolios";

import { env } from "../../../../lib/env";

// The shared template picker links to Studio's complete public example library.
export default async function TemplateExample({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!portfolioTemplates.some((template) => template.example === slug)) notFound();
  redirect(`${env.MYDEVSTUDIO_ORIGIN}/portfolios/examples/${slug}`);
}
