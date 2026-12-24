import { Card } from "../../cards/card";
import { PortfolioDemo } from "../../displays/portfolio-demo";
import { Section } from "../../section/section";
import { SectionHeading } from "../../section/section-heading";
import { cn } from "../../styles/cn";
import { PreviewThemeBoundary } from "../../theme/preview-theme";
import { ThemeDemoPicker } from "./ThemeDemoPicker";
import type { ThemeDemoBlockProps } from "./types";

const panel = "h-full p-[24px]";

/** Live theme demo: named theme styles and accents beside a detailed Portfolio/CV preview. */
export function ThemeDemoBlock({
  title,
  headingId,
  eyebrow,
  accent,
  description,
  picker,
  preview,
  note,
  className,
  ...props
}: ThemeDemoBlockProps) {
  return (
    <Section
      aria-labelledby={headingId}
      className={cn("themed-frame-raised py-[5rem]", className)}
      layout="landing"
      {...props}
    >
      <SectionHeading
        className="mb-lg"
        description={description}
        eyebrow={eyebrow}
        id={headingId}
        layout="responsive"
        level={2}
        title={
          <>
            {title} <span className="text-muted-foreground">{accent}</span>
          </>
        }
        variant="landing"
      />
      <PreviewThemeBoundary>
        <div className="grid items-start gap-lg lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
          <Card className={panel} interaction="lift" layout="custom">
            <ThemeDemoPicker {...picker} />
          </Card>
          <Card className={panel} interaction="lift" layout="custom">
            <PortfolioDemo {...preview} controls={false} />
            {note && <p className="mt-sm text-xs text-muted-foreground">{note}</p>}
          </Card>
        </div>
      </PreviewThemeBoundary>
    </Section>
  );
}
