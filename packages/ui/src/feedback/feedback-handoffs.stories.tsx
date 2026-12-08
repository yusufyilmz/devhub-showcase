import type { Meta, StoryObj } from "@storybook/react-vite";
import { Folder } from "lucide-react";
import { expect, waitFor, within } from "storybook/test";

import { Button } from "../actions/button";
import { Alert, AlertDescription, AlertTitle } from "../core/alert";
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "../core/avatar";
import { Badge } from "../core/badge";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../core/empty";
import { Progress } from "../core/progress";
import { Skeleton } from "../core/skeleton";
import { Spinner } from "../core/spinner";
import { Banner } from "./banner";
import { Feedback } from "./feedback";
import { StatusIndicator } from "./status-indicator";
import { Chip } from "./tag/Chip";
import { Tag } from "./tag/Tag";
import { Toaster, toast } from "./toast";

const meta = { title: "UI/Feedback/Approved States" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Badges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-sm">
      {(["default", "secondary", "outline", "ghost", "destructive"] as const).map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant === "destructive" ? "Unavailable" : variant}
        </Badge>
      ))}
    </div>
  ),
};

const tones = ["neutral", "brand", "danger", "info", "success", "warning"] as const;
export const ChipsAndTags: Story = {
  render: () => (
    <div className="grid gap-md">
      {(["s", "m", "l"] as const).map((size) => (
        <div className="flex flex-wrap gap-sm" key={size}>
          {tones.map((tone) => (
            <Tag key={tone} label={tone} size={size} variant={tone} />
          ))}
        </div>
      ))}
      {(["s", "m", "l"] as const).map((size) => (
        <div className="flex flex-wrap gap-sm" key={size}>
          <Chip label="Neutral unselected" selected={false} size={size} />
          {tones.map((tone) => (
            <Chip
              key={tone}
              label={tone}
              onClick={() => undefined}
              selected
              size={size}
              variant={tone}
            />
          ))}
        </div>
      ))}
    </div>
  ),
};

export const InlineMessages: Story = {
  render: () => (
    <div className="grid gap-md">
      <div className="grid w-[240px] max-w-full gap-xs">
        <Banner>Only you can see these draft changes.</Banner>
        <Banner tone="info">An update is available.</Banner>
        <Banner tone="success">Your draft was saved.</Banner>
        <Banner tone="error">We couldn’t save this draft.</Banner>
      </div>
      <div className="grid w-[300px] max-w-full gap-xs">
        <Feedback
          description="Review the draft before publishing."
          title="Review ready"
          variant="info"
        />
        <Feedback
          description="You can review the latest version in Studio."
          title="Draft saved"
          variant="success"
        />
        <Alert>
          <AlertTitle>Review available</AlertTitle>
          <AlertDescription>The current revision is ready.</AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertTitle>Saving failed</AlertTitle>
        </Alert>
        <Alert variant="destructive">
          <AlertTitle>Save unavailable</AlertTitle>
          <AlertDescription>Try saving this draft again.</AlertDescription>
        </Alert>
      </div>
    </div>
  ),
};

const photo = new URL(
  "../../../../apps/my-dev-studio/public/android_icon_yusuf.png",
  import.meta.url,
).href;
export const Avatars: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-sm">
      {(["sm", "default", "lg"] as const).map((size) => (
        <div className="flex gap-sm" key={size}>
          <Avatar size={size}>
            <AvatarImage alt="Alex Rivera" src={photo} />
            <AvatarFallback>AR</AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarFallback>SL</AvatarFallback>
            <AvatarBadge aria-hidden="true" />
          </Avatar>
        </div>
      ))}
    </div>
  ),
};

export const EmptyProjects: Story = {
  render: () => (
    <div className="flex flex-wrap gap-md">
      {[310, 280].map((width) => (
        <Empty className="flex-none max-w-full p-md md:p-md" key={width} style={{ width }}>
          <EmptyHeader>
            {width === 310 ? (
              <EmptyMedia variant="icon">
                <Folder aria-hidden="true" />
              </EmptyMedia>
            ) : null}
            <EmptyTitle>No projects yet</EmptyTitle>
            <EmptyDescription>Add a project so it appears in this portfolio.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button type="button">Add project</Button>
          </EmptyContent>
        </Empty>
      ))}
    </div>
  ),
};

const statuses = [
  ["green", "Available"],
  ["red", "Unavailable"],
  ["yellow", "In progress"],
  ["gray", "Offline"],
] as const;
export const LoadingAndStatus: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("progressbar", { name: "Upload 0%" })).toHaveAttribute(
      "aria-valuenow",
      "0",
    );
    await expect(canvas.getByRole("progressbar", { name: "Upload 100%" })).toHaveAttribute(
      "aria-valuenow",
      "100",
    );
  },
  render: () => (
    <div className="grid gap-md">
      <div className="grid gap-sm">
        {statuses.map(([color, label]) => (
          <div className="flex flex-wrap items-center gap-md" key={color}>
            <StatusIndicator color={color} label={label} />
            <span className="inline-flex items-center gap-xs text-sm">
              <StatusIndicator color={color} decorative />
              {label}
            </span>
          </div>
        ))}
      </div>
      <div className="grid w-[260px] gap-sm">
        {[0, 25, 50, 75, 100].map((value) => (
          <div className="grid gap-1" key={value}>
            <Progress aria-label={`Upload ${value}%`} className="h-[8px]" value={value} />
            <span className="text-sm">{value}%</span>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="grid w-[260px] gap-sm">
        <Skeleton className="h-[12px] animate-none" />
        <Skeleton className="size-[40px] animate-none rounded-full" />
        <Skeleton className="h-[88px] animate-none" />
      </div>
      <span className="inline-flex items-center gap-xs text-sm" role="status">
        <Spinner aria-hidden="true" className="size-[16px] animate-none" />
        Preparing upload…
      </span>
    </div>
  ),
};

export const Snackbars: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "success" }));
    const body = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(body.getByText("success: draft update")).toBeVisible());
    await userEvent.click(body.getByRole("button", { name: "Close toast" }));
  },
  render: () => (
    <div className="flex flex-wrap gap-sm">
      <Toaster
        closeButton
        id="approved-snackbar"
        style={{ "--width": "240px" } as React.CSSProperties}
      />
      {(["info", "success", "error"] as const).map((tone) => (
        <Button
          key={tone}
          onClick={() =>
            toast[tone](`${tone}: draft update`, {
              duration: Number.POSITIVE_INFINITY,
              toasterId: "approved-snackbar",
            })
          }
        >
          {tone}
        </Button>
      ))}
    </div>
  ),
};
