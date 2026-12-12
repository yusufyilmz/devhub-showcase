import { Fragment, useState } from "react";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "../../actions/button";
import { useMotionPreference } from "../../motion/useMotionPreference";
import { ThemeScope } from "../../theme/theme-scope";
import { ContentText } from "../../typography/content-text";
import { Eyebrow } from "../../typography/eyebrow";
import { PageHeading } from "../../typography/page-heading";
import { Typography } from "../../typography/typography";
import { SectionHeading } from "./SectionHeading";

const title = "Projects and case studies";
const accent = "Make it your own.";
const eyebrow = "Selected work";
const description = "A closer look at the work, decisions, and outcomes.";
const mobilePageHeading = {
  heading: {
    accent,
    description: "Manage and organize your projects in one place.",
    eyebrow: "Workspace",
    level: 3,
    title: "My projects",
  },
  role: "cinematic",
} as const;
const stat = {
  caption: "Select · Arrange · Make it yours",
  description: "A place for every part of your story.",
  label: "section types",
  value: "48",
};

function NumberedHeading({ id }: { id: string }) {
  return (
    <SectionHeading
      accent={accent}
      description={description}
      eyebrow={eyebrow}
      id={id}
      layout="responsive"
      level={3}
      stat={stat}
      title={title}
      variant="library-stat"
    />
  );
}

export function TypographyAppearances() {
  return (
    <main className="grid gap-lg">
      <Typography as="h1" className="text-2xl font-semibold tracking-tight" variant="inherit">
        Typography review
      </Typography>
      <div className="grid gap-lg min-[2576px]:grid-cols-2">
        {(["light", "dark"] as const).map((mode) => (
          <ThemeScope
            className="grid min-w-0 gap-lg rounded-2xl border p-lg"
            key={mode}
            mode={mode}
          >
            <section aria-labelledby={`typography-review-${mode}`} className="grid min-w-0 gap-lg">
              <Typography
                as="h2"
                className="text-2xl font-semibold tracking-tight"
                id={`typography-review-${mode}`}
                variant="inherit"
              >
                {mode === "light" ? "Light" : "Dark"} · Static appearance
              </Typography>
              <div className="grid items-start gap-xl grid-cols-[repeat(auto-fit,minmax(min(100%,343px),343px))]">
                <div className="grid min-w-0 gap-sm">
                  <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
                    PageHeading · Mobile
                  </Typography>
                  <PageHeading
                    actions={
                      <div className="grid justify-items-start gap-s">
                        <Button
                          className="h-[2.875rem] gap-3 px-6 font-semibold"
                          endIcon={<ArrowUpRight />}
                          presentation="expressive"
                        >
                          Open your studio
                        </Button>
                        <Button
                          className="px-3"
                          endIcon={<ArrowRight />}
                          presentation="expressive"
                          variant="text"
                        >
                          Explore examples
                        </Button>
                      </div>
                    }
                    {...mobilePageHeading}
                  />
                </div>
                <div className="grid min-w-0 gap-sm">
                  <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
                    SectionHeading · Mobile
                  </Typography>
                  <NumberedHeading id={`typography-review-${mode}-mobile`} />
                </div>
                <div className="grid min-w-0 gap-sm">
                  <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
                    Typography + Eyebrow
                  </Typography>
                  <Eyebrow>{eyebrow}</Eyebrow>
                  <Typography variant="body1">Body one — readable content</Typography>
                  <Typography variant="caption">Body one — readable content</Typography>
                </div>
              </div>
              <div className="grid min-w-0 max-w-[780px] gap-lg">
                <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
                  SectionHeading · Standard / Wide
                </Typography>
                <SectionHeading
                  description={description}
                  eyebrow={eyebrow}
                  id={`typography-review-${mode}-standard`}
                  layout="responsive"
                  level={3}
                  title={title}
                />
              </div>
              <div className="grid min-w-0 max-w-[1200px] gap-lg">
                <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
                  SectionHeading · Numbered / Wide
                </Typography>
                <NumberedHeading id={`typography-review-${mode}-wide`} />
              </div>
              <div className="grid min-w-0 max-w-[680px] gap-lg">
                <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
                  ContentText
                </Typography>
                <ContentText
                  body="We start with the people who will use the product. Their goals shape the content, the interactions and the details."
                  closing="Clear structure leaves room for your story."
                  title="A considered approach"
                />
              </div>
            </section>
          </ThemeScope>
        ))}
      </div>
    </main>
  );
}

const entranceEase = [0.4, 0, 0.2, 1] as const;
const entrances = [
  {
    duration: 0.2,
    from: { opacity: 0 },
    label: "Fade · 200ms",
    note: "Opacity from 0 to 1",
    to: { opacity: 1 },
  },
  {
    duration: 0.4,
    from: { opacity: 0, y: 8 },
    label: "Fade + rise · 400ms",
    note: "Opacity and an 8px rise",
    to: { opacity: 1, y: 0 },
  },
  {
    duration: 0.4,
    from: { filter: "blur(8px)", opacity: 0 },
    label: "Blur reveal · 400ms",
    note: "Opacity and blur from 8px to 0",
    to: { filter: "blur(0px)", opacity: 1 },
  },
];

const tileClass = "grid min-w-0 content-start gap-lg rounded-2xl border bg-background p-lg";
const specimenClass = "text-[2.625rem] leading-[1.15] font-semibold tracking-tight wrap-anywhere";

function StaggeredTitle() {
  return (
    <span aria-hidden="true">
      {title.split(" ").map((word, index) => (
        <Fragment key={word}>
          {index > 0 && " "}
          <motion.span
            animate={{ opacity: 1, y: 0 }}
            className="inline-block"
            initial={{ opacity: 0, y: 8 }}
            transition={{ delay: index * 0.095745, duration: 0.212765, ease: entranceEase }}
          >
            {word}
          </motion.span>
        </Fragment>
      ))}
    </span>
  );
}

export function TypographyEntrances() {
  const { transitions } = useMotionPreference();
  return <EntranceSpecimens key={String(transitions)} motionEnabled={transitions} />;
}

function EntranceSpecimens({ motionEnabled }: { motionEnabled: boolean }) {
  const [replay, setReplay] = useState(0);
  const playing = motionEnabled && replay > 0;

  return (
    <main className="grid gap-lg">
      <Typography as="h1" className="text-2xl font-semibold tracking-tight" variant="inherit">
        Optional text entrances
      </Typography>
      <Button
        className="w-fit"
        disabled={!motionEnabled}
        onClick={() => setReplay((previous) => previous + 1)}
        presentation="expressive"
        variant="outline"
      >
        Replay entrances
      </Button>
      <div className="grid gap-lg grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),23rem))]">
        {entrances.map(({ label, note, from, to, duration }) => (
          <section aria-label={label} className={tileClass} key={label}>
            <Typography as="h2" className="text-2xl font-semibold tracking-tight" variant="inherit">
              {label}
            </Typography>
            <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
              {note}
            </Typography>
            <Typography as="h3" className={specimenClass} variant="inherit">
              {playing ? (
                <motion.span
                  animate={to}
                  className="block"
                  initial={from}
                  key={replay}
                  transition={{ duration, ease: entranceEase }}
                >
                  {title}
                </motion.span>
              ) : (
                title
              )}
            </Typography>
          </section>
        ))}
        <section aria-label="Word stagger · 500ms" className={tileClass}>
          <Typography as="h2" className="text-2xl font-semibold tracking-tight" variant="inherit">
            Word stagger · 500ms
          </Typography>
          <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
            Left to right, with an 8px rise
          </Typography>
          <Typography aria-label={title} as="h3" className={specimenClass} variant="inherit">
            {playing ? <StaggeredTitle key={replay} /> : title}
          </Typography>
        </section>
        <section aria-label="Static / reduced motion" className={tileClass}>
          <Typography as="h2" className="text-2xl font-semibold tracking-tight" variant="inherit">
            Static / reduced motion
          </Typography>
          <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
            Immediately visible
          </Typography>
          <Typography as="h3" className={specimenClass} variant="inherit">
            {title}
          </Typography>
        </section>
      </div>
    </main>
  );
}
