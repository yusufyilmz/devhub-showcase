import { useRef, useState } from "react";

import { FolderOpen } from "lucide-react";

import { Button } from "../../actions/button";
import { MotionPresence } from "../../motion";
import { ThemeScopeProvider } from "../../theme/providers/theme-scope";
import { Typography } from "../../typography/typography";
import { Badge } from "../badge";
import { Banner } from "../banner";
import { Chip } from "../chip";
import { EmptyState } from "../empty-state";
import { Progress } from "../progress";
import { ProgressValueChange } from "../progress/Progress.fixtures";
import { Skeleton } from "../skeleton";
import { Spinner } from "../spinner";
import { StatusIndicator } from "../status-indicator";
import { Tag } from "../tag";
import { RemovableTag } from "../tag/Tag.fixtures";
import { Toast } from "./Toast";

export function ToastLifecycleExample() {
  const [visible, setVisible] = useState(true);
  const control = useRef<HTMLButtonElement>(null);
  return (
    <div className="grid w-full max-w-[260px] gap-s">
      <MotionPresence preset="toast" show={visible}>
        <Toast
          description="Your changes are up to date."
          onClose={() => {
            setVisible(false);
            control.current?.focus();
          }}
          presentation="toast"
          showClose
          title="Draft saved"
          type="success"
        />
      </MotionPresence>
      <Button
        className="w-fit"
        onClick={() => setVisible(!visible)}
        ref={control}
        size="sm"
        variant="outline"
      >
        {visible ? "Dismiss notification" : "Show notification"}
      </Button>
    </div>
  );
}

export function ToastReviewExamples() {
  return (
    <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
      <section className="grid content-start gap-sm">
        <Typography as="h3" className="font-medium" variant="inherit">
          Toast dismissal and restoration
        </Typography>
        <ToastLifecycleExample />
      </section>
      <section className="grid content-start gap-sm">
        <Typography as="h3" className="font-medium" variant="inherit">
          Tag removal and restoration
        </Typography>
        <RemovableTag />
      </section>
      <section className="grid content-start gap-sm">
        <Typography as="h3" className="font-medium" variant="inherit">
          Progress value change
        </Typography>
        <ProgressValueChange />
      </section>
    </div>
  );
}

const themes = [
  { label: "Page default · Light", mode: "light" },
  { label: "Page default · Dark", mode: "dark" },
  { brand: "copper", label: "Copper · Light", mode: "light" },
  { label: "Platform · Dark", mode: "dark", theme: "platform" },
] as const;

const messages = [
  { message: "Draft is still private", severity: "info" },
  { message: "Draft saved", severity: "success" },
  { message: "Could not save your draft. Your changes are still here.", severity: "danger" },
] as const;

function ChipPair({ focused }: { focused?: boolean }) {
  const [selected, setSelected] = useState({ primary: true, secondary: false });
  return (
    <div className="flex flex-wrap items-center gap-s">
      {Object.entries(selected).map(([id, active]) => (
        <Chip
          focused={focused}
          key={id}
          label="Design"
          onClick={() => setSelected((previous) => ({ ...previous, [id]: !active }))}
          selected={active}
        />
      ))}
      <span className="text-xs">{focused ? "Focused" : "Resting"}</span>
    </div>
  );
}

function DismissalSample({
  message,
  severity,
  focused,
}: (typeof messages)[number] & { focused?: boolean }) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <Toast
      className={
        focused
          ? "[&_[data-slot=toast-dismiss]]:outline-2 [&_[data-slot=toast-dismiss]]:-outline-offset-2 [&_[data-slot=toast-dismiss]]:outline-ring"
          : undefined
      }
      onClose={() => setVisible(false)}
      presentation="compact"
      showClose
      title={message}
      type={severity}
    />
  );
}

export function SelectionAndDismissal() {
  return (
    <div className="grid max-w-6xl gap-sm sm:grid-cols-2 xl:grid-cols-4">
      {themes.map(({ label, mode, ...theme }) => (
        <ThemeScopeProvider
          className="grid content-start gap-s rounded-xl bg-muted p-sm text-foreground"
          key={label}
          mode={mode}
          {...theme}
        >
          <Typography as="h3" className="font-medium" variant="inherit">
            {label}
          </Typography>
          <Typography as="p" className="text-sm" variant="inherit">
            Selection
          </Typography>
          <ChipPair />
          <ChipPair focused />
          <Typography as="p" className="text-sm" variant="inherit">
            Toast dismissal
          </Typography>
          {messages.map((entry) => (
            <div className="grid gap-s" key={entry.severity}>
              <DismissalSample {...entry} />
              <DismissalSample {...entry} focused />
            </div>
          ))}
          <Typography as="p" className="text-sm" variant="inherit">
            Destructive status
          </Typography>
          <Badge variant="destructive">Publish failed</Badge>
        </ThemeScopeProvider>
      ))}
    </div>
  );
}

function LoadingPanel({ reduceMotion = false }: { reduceMotion?: boolean }) {
  const [design, setDesign] = useState(true);
  const [research, setResearch] = useState(false);
  const [tag, setTag] = useState(true);
  return (
    <ThemeScopeProvider
      appearance={reduceMotion ? { animation: "none", transition: "none" } : undefined}
      className="grid content-start gap-md rounded-xl bg-muted p-md text-foreground"
      mode={reduceMotion ? "dark" : "light"}
    >
      <Typography as="h3" className="font-medium" variant="inherit">
        {reduceMotion ? "Dark · reduced motion" : "Light · motion enabled"}
      </Typography>
      <div className="grid items-start gap-s lg:grid-cols-2">
        <Toast description="Review your draft before publishing." title="Private until published" />
        <Toast
          description="Your draft is up to date."
          presentation="toast"
          title="Changes saved"
          type="success"
        />
        <Toast description="Your changes are still here." title="Could not save" type="danger" />
        <Banner tone="info">Your workspace is private.</Banner>
      </div>
      <div className="flex flex-wrap gap-s">
        <Chip label="Design" onClick={() => setDesign(!design)} selected={design} />
        <Chip label="Research" onClick={() => setResearch(!research)} selected={research} />
        <Tag label="Published" variant="success" />
        {tag && <Tag label="Portfolio" onRemove={() => setTag(false)} shiny variant="brand" />}
      </div>
      <div className="grid gap-s">
        <Typography
          as="p"
          className="flex items-center gap-s text-muted-foreground text-sm"
          variant="inherit"
        >
          <span aria-hidden="true" className="inline-flex text-primary">
            <Spinner />
          </span>
          Loading workspace…
        </Typography>
        <Progress indeterminate="animated" label="Loading workspace" />
        <div className="flex items-center gap-s">
          <Skeleton className="bg-border/35" shape="circle" />
          <div className="grid min-w-0 flex-1 gap-xs">
            <Skeleton className="bg-border/35" />
            <Skeleton className="w-40 bg-border/35" />
          </div>
        </div>
        <Skeleton className="bg-border/35" shape="block" />
      </div>
      <div className="flex flex-wrap gap-sm">
        <StatusIndicator label="Online" />
        <StatusIndicator label="Live connection" mode="semantic" pulse />
      </div>
      <EmptyState
        actions={<Button size="sm">Add project</Button>}
        className="items-center text-center"
        description="Add a project to start your portfolio."
        icon={<FolderOpen />}
        title="No projects yet"
      />
    </ThemeScopeProvider>
  );
}

export function LoadingComparison() {
  return (
    <div className="grid max-w-5xl gap-md md:grid-cols-2">
      <LoadingPanel />
      <LoadingPanel reduceMotion />
    </div>
  );
}
