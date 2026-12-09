import Link from "next/link";

import { Button } from "../../components/button";
import { CTABlock } from "./cta-block";
import type { CTASectionOptions } from "./types";

export function CTASection({
  action,
  description,
  eyebrow,
  headingId = "cta-title",
  note,
  sectionId,
  title,
  variant = "landing",
}: CTASectionOptions) {
  return (
    <CTABlock
      actions={
        <Button asChild className="min-h-12 gap-2 px-5 text-xs font-semibold">
          <Link href={action.href}>
            {action.label} <span aria-hidden="true">↗</span>
          </Link>
        </Button>
      }
      description={description}
      eyebrow={eyebrow}
      headingId={headingId}
      id={sectionId}
      note={note}
      title={title}
      variant={variant}
    />
  );
}
