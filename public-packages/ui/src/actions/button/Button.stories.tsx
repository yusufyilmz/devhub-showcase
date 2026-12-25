import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight, Plus } from "lucide-react";
import { expect, fn, userEvent, within } from "storybook/test";

import { figmaDesign } from "../../__mocks__/figma-design";
import { GroupedVariantGallery, VariantGallery } from "../../__mocks__/VariantGallery";
import { ThemeScopeProvider } from "../../theme/providers/theme-scope";
import { Button } from "./Button";
import type { ButtonAppearance, ButtonEffect, ButtonMotion } from "./index";

const compactSizes = ["xs", "sm", "default", "lg"] as const;

const compactIconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const;

const compactVariants = [
  "default",
  "primary",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
  "subtle",
] as const;

const buttonStory = {
  args: { children: "Save changes", onClick: fn() },
  argTypes: {
    size: {
      control: "select",
      options: ["default", "md", "lg", "sm", "xl", "xs", "icon", "icon-lg", "icon-sm", "icon-xs"],
    },
    variant: {
      control: "select",
      options: compactVariants,
    },
  },
} satisfies Meta<typeof Button>;

const meta = {
  component: Button,
  parameters: { design: figmaDesign("118:1103"), layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Actions/Button",
} satisfies Meta<typeof Button>;

export default meta;

type ButtonStory = StoryObj<typeof buttonStory & { component: typeof Button }>;

export const Default: ButtonStory = {
  ...buttonStory,
  args: { ...buttonStory.args, children: "Button" },
};

export const Variants: ButtonStory = {
  ...buttonStory,
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {compactVariants.map((variant) => (
        <Button key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: ButtonStory = {
  ...buttonStory,
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {compactSizes.map((size) => (
        <Button key={size} size={size} variant="default">
          {size}
        </Button>
      ))}
      {compactIconSizes.map((size) => (
        <div className="grid justify-items-center gap-xs" key={size}>
          <Button aria-label={`Add project (${size})`} size={size} variant="default">
            <Plus aria-hidden="true" />
          </Button>
          <span className="text-xs text-muted-foreground">{size}</span>
        </div>
      ))}
    </div>
  ),
};

export const Disabled: ButtonStory = {
  ...buttonStory,
  args: { ...buttonStory.args, disabled: true },
};

export const Loading: ButtonStory = {
  ...buttonStory,
  args: { ...buttonStory.args, loading: true, loadingLabel: "Saving changes" },
};

export const IconControl: ButtonStory = {
  ...buttonStory,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab();
    const button = canvas.getByRole("button", { name: "Add project" });
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
  render: ({ onClick }) => (
    <Button aria-label="Add project" onClick={onClick} presentation="icon" variant="outline">
      <Plus aria-hidden="true" />
    </Button>
  ),
};

export const Expressive: ButtonStory = {
  ...buttonStory,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Create project" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
  render: ({ onClick }) => (
    <Button
      appearance="glass"
      effect="spotlight"
      motion="lift"
      onClick={onClick}
      startIcon={<Plus aria-hidden="true" />}
      variant="subtle"
    >
      Create project
    </Button>
  ),
};

export const Keyboard: ButtonStory = {
  ...buttonStory,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    const button = canvas.getByRole("button", { name: "Save changes" });
    await expect(button).toHaveFocus();
    await expect(getComputedStyle(button).outlineStyle).toBe("solid");
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const AllVariants: ButtonStory = {
  ...buttonStory,
  parameters: { layout: "padded" },
  render: () => (
    <GroupedVariantGallery
      groups={[
        [
          "Variants",
          [
            ...compactVariants.map(
              (variant) =>
                [
                  `Variant · ${variant}`,
                  <Button key={`Variant · ${variant}`} variant={variant}>
                    Save changes
                  </Button>,
                ] as const,
            ),
          ],
        ],
        [
          "Text sizes",
          [
            ...compactSizes.map(
              (size) =>
                [
                  `Size · ${size}`,
                  <Button key={`Size · ${size}`} size={size} variant="default">
                    Save changes
                  </Button>,
                ] as const,
            ),
          ],
        ],
        [
          "Icon sizes",
          [
            ...compactIconSizes.map(
              (size) =>
                [
                  `Size · ${size}`,
                  <Button
                    aria-label={`Add project (${size})`}
                    key={`Size · ${size}`}
                    size={size}
                    variant="default"
                  >
                    <Plus aria-hidden="true" />
                  </Button>,
                ] as const,
            ),
          ],
        ],
        [
          "States",
          [
            [
              "Disabled",
              <Button disabled key="Disabled">
                Save changes
              </Button>,
            ],
            [
              "Loading",
              <Button key="Loading" loading loadingLabel="Saving changes">
                Save changes
              </Button>,
            ],
          ],
        ],
        [
          "Icon placement",
          [
            [
              "Start icon",
              <Button key="Start icon" startIcon={<Plus aria-hidden="true" />}>
                Add project
              </Button>,
            ],
            [
              "End icon",
              <Button endIcon={<ArrowUpRight aria-hidden="true" />} key="End icon">
                Open project
              </Button>,
            ],
          ],
        ],
        [
          "Unstyled",
          [
            [
              "Unstyled",
              <Button key="Unstyled" unstyled>
                Save changes
              </Button>,
            ],
          ],
        ],
      ]}
    />
  ),
};

export const VariantStates: ButtonStory = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={compactVariants.flatMap((variant) =>
        [...compactSizes, ...compactIconSizes].flatMap((size) =>
          [false, true].map((disabled) => {
            const label = `${variant} · ${size} · ${disabled ? "Disabled" : "Enabled"}`;
            const iconOnly = size.startsWith("icon");
            return [
              label,
              <Button
                aria-label={iconOnly ? "Add project" : undefined}
                disabled={disabled}
                key={label}
                size={size}
                variant={variant}
              >
                {iconOnly ? <Plus aria-hidden="true" /> : "Save changes"}
              </Button>,
            ] as const;
          }),
        ),
      )}
    />
  ),
};

const iconSizes = ["xs", "sm", "default", "lg"] as const;

const iconVariants = ["default", "outline", "ghost"] as const;

const buttonIconStory = {
  args: {
    "aria-label": "Add project",
    children: <Plus aria-hidden="true" />,
    presentation: "icon",
  },
  argTypes: {
    size: { control: "select", options: iconSizes },
    variant: { control: "select", options: iconVariants },
  },
  render: (args) => <Button {...args} />,
} satisfies Meta<typeof Button>;

type ButtonIconStory = StoryObj<typeof buttonIconStory & { component: typeof Button }>;

export const ButtonIconDefault: ButtonIconStory = {
  ...buttonIconStory,
};

export const ButtonIconVariants: ButtonIconStory = {
  ...buttonIconStory,
  render: () => (
    <div className="flex items-center gap-3">
      {iconVariants.map((variant) => (
        <Button aria-label={`Add (${variant})`} key={variant} presentation="icon" variant={variant}>
          <Plus aria-hidden="true" />
        </Button>
      ))}
    </div>
  ),
};

export const ButtonIconDisabled: ButtonIconStory = {
  ...buttonIconStory,
  args: { ...buttonIconStory.args, disabled: true },
};

export const ButtonIconAllVariants: ButtonIconStory = {
  ...buttonIconStory,
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ...iconVariants.map(
          (variant) =>
            [
              `Variant · ${variant}`,
              <Button {...buttonIconStory.args} key={`Variant · ${variant}`} variant={variant} />,
            ] as const,
        ),
        ...iconSizes.map(
          (size) =>
            [
              `Size · ${size}`,
              <Button {...buttonIconStory.args} key={`Size · ${size}`} size={size} />,
            ] as const,
        ),
        ["Disabled", <Button {...buttonIconStory.args} disabled key="Disabled" />],
        [
          "Loading",
          <Button {...buttonIconStory.args} key="Loading" loading loadingLabel="Adding project" />,
        ],
        ["Unstyled", <Button {...buttonIconStory.args} key="Unstyled" unstyled />],
      ]}
    />
  ),
};

const variants = [
  "primary",
  "subtle",
  "default",
  "outline",
  "secondary",
  "ghost",
  "text",
  "link",
  "destructive",
  "unstyled",
] as const;

const sizes = ["sm", "md", "lg", "xl"] as const;

const appearances: ButtonAppearance[] = ["classic", "signature", "aurora", "glass", "luminous"];

const effects: ButtonEffect[] = ["none", "shimmer", "spotlight"];

const motions: ButtonMotion[] = ["none", "lift", "glow", "sweep"];

const expressiveButtonStory = {
  args: { children: "Continue", onClick: fn() },
  argTypes: {
    appearance: { control: "select", options: appearances },
    effect: { control: "select", options: effects },
    motion: { control: "select", options: motions },
    size: { control: "select", options: sizes },
    variant: { control: "select", options: variants },
  },
  parameters: { design: figmaDesign("118:1103") },
  render: (args) => <Button {...args} />,
} satisfies Meta<typeof Button>;

type ExpressiveButtonStory = StoryObj<typeof expressiveButtonStory & { component: typeof Button }>;

function Label({ children }: { children: string }) {
  return <span className="text-xs text-muted-foreground">{children}</span>;
}

export const ExpressiveButtonDefault: ExpressiveButtonStory = {
  ...expressiveButtonStory,
};

export const ExpressiveLink: ButtonStory = {
  args: {
    appearance: "aurora",
    children: "Open preview",
    href: "#preview",
    motion: "sweep",
    variant: "default",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", { name: "Open preview" })).toHaveAttribute(
      "href",
      "#preview",
    );
  },
};

export const ExpressiveButtonVariantStates: ExpressiveButtonStory = {
  parameters: { design: figmaDesign("118:1103"), layout: "padded" },
  render: () => (
    <VariantGallery
      variants={variants.flatMap((variant) =>
        sizes.flatMap((size) =>
          (["Enabled", "Disabled", "Loading"] as const).map(
            (state) =>
              [
                `${variant} · ${size} · ${state}`,
                <Button
                  disabled={state === "Disabled"}
                  key={`${variant} · ${size} · ${state}`}
                  loading={state === "Loading"}
                  loadingLabel="Working…"
                  size={size}
                  variant={variant}
                >
                  Continue
                </Button>,
              ] as const,
          ),
        ),
      )}
    />
  ),
};

/** Every type with the three states Figma shows: enabled, disabled and loading. */
export const ExpressiveButtonVariants: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid grid-cols-[6rem_repeat(3,max-content)] items-center gap-x-(--spacing-lg) gap-y-3">
      <span />
      <Label>Enabled</Label>
      <Label>Disabled</Label>
      <Label>Loading</Label>
      {variants.map((variant) => (
        <div className="contents" key={variant}>
          <Label>{variant}</Label>
          <Button variant={variant}>Continue</Button>
          <Button disabled variant={variant}>
            Continue
          </Button>
          <Button loading loadingLabel="Working…" variant={variant}>
            Continue
          </Button>
        </div>
      ))}
    </div>
  ),
};

/** Every type at every size. */
export const ExpressiveButtonSizes: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid grid-cols-[6rem_repeat(4,max-content)] items-center gap-x-(--spacing-lg) gap-y-3">
      <span />
      {sizes.map((size) => (
        <Label key={size}>{size}</Label>
      ))}
      {variants.map((variant) => (
        <div className="contents" key={variant}>
          <Label>{variant}</Label>
          {sizes.map((size) => (
            <Button key={size} size={size} variant={variant}>
              Continue
            </Button>
          ))}
        </div>
      ))}
    </div>
  ),
};

/** Start icon, end icon and both, enabled and disabled. */
export const ExpressiveButtonWithIcons: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid gap-3">
      {variants
        .filter((variant) => variant !== "unstyled")
        .map((variant) => (
          <div className="flex flex-wrap items-center gap-3" key={variant}>
            <Button startIcon={<Plus aria-hidden="true" />} variant={variant}>
              Continue
            </Button>
            <Button endIcon={<ArrowUpRight aria-hidden="true" />} variant={variant}>
              Continue
            </Button>
            <Button
              endIcon={<ArrowUpRight aria-hidden="true" />}
              startIcon={<Plus aria-hidden="true" />}
              variant={variant}
            >
              Continue
            </Button>
            <Button
              disabled
              endIcon={<ArrowUpRight aria-hidden="true" />}
              startIcon={<Plus aria-hidden="true" />}
              variant={variant}
            >
              Continue
            </Button>
          </div>
        ))}
    </div>
  ),
};

function AppearanceBoard() {
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-3">
        {appearances.map((appearance) => (
          <div
            className="grid w-full max-w-[208px] gap-2 rounded-lg border border-border bg-card p-3"
            key={appearance}
          >
            <span className="text-sm font-medium capitalize">{appearance}</span>
            <Button
              appearance={appearance}
              className="w-full font-medium"
              endIcon={<ArrowUpRight aria-hidden="true" />}
              variant={
                appearance === "glass" || appearance === "luminous" ? "secondary" : "primary"
              }
            >
              Get started
            </Button>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        {effects.map((effect) => (
          <div className="grid justify-items-start gap-2" key={effect}>
            <Label>{`effect: ${effect}`}</Label>
            <Button effect={effect} endIcon={<ArrowUpRight aria-hidden="true" />}>
              Get started
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Appearance layers and effects in Light and Dark, as on the Figma review board. */
export const ExpressiveButtonAppearancesAndEffects: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid gap-4">
      <ThemeScopeProvider
        className="grid gap-3 rounded-lg border border-border bg-background p-4"
        mode="light"
      >
        <h3 className="text-sm font-semibold">Light mode</h3>
        <AppearanceBoard />
      </ThemeScopeProvider>
      <ThemeScopeProvider
        className="grid gap-3 rounded-lg border border-border bg-background p-4"
        mode="dark"
      >
        <h3 className="text-sm font-semibold">Dark mode</h3>
        <AppearanceBoard />
      </ThemeScopeProvider>
    </div>
  ),
};

export const ExpressiveButtonGlassAndLuminousOnBackdrop: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid w-fit max-w-full gap-3 rounded-lg bg-[repeating-linear-gradient(115deg,var(--card)_0_20px,color-mix(in_srgb,var(--primary)_22%,var(--card))_20px_40px)] p-6 sm:grid-cols-2">
      <Button appearance="glass" variant="secondary">
        Glass
      </Button>
      <Button appearance="luminous" variant="secondary">
        Luminous
      </Button>
    </div>
  ),
};

/** Each appearance on every decorated type. */
export const ExpressiveButtonAppearances: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid grid-cols-[6rem_repeat(5,max-content)] items-center gap-x-(--spacing-lg) gap-y-3 overflow-x-auto p-s">
      <span />
      {appearances.map((appearance) => (
        <Label key={appearance}>{appearance}</Label>
      ))}
      {(["primary", "subtle", "default", "outline", "secondary"] as const).map((variant) => (
        <div className="contents" key={variant}>
          <Label>{variant}</Label>
          {appearances.map((appearance) => (
            <Button appearance={appearance} key={appearance} variant={variant}>
              Continue
            </Button>
          ))}
        </div>
      ))}
    </div>
  ),
};

/** The Figma motion presets. Hover or tab to each button to see it move. */
export const ExpressiveButtonMotionPresets: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  parameters: { layout: "padded" },
  play: async ({ canvasElement }) => {
    const sweep = canvasElement.querySelector('[data-motion="sweep"]');
    const lift = canvasElement.querySelector('[data-motion="lift"]');
    if (!sweep || !lift) throw new Error("Missing expressive motion presets");
    const after = getComputedStyle(sweep, "::after");
    const reduced = after.getPropertyValue("--motion-scale").trim() === "0";
    await expect(after.transitionDuration).toBe(reduced ? "0s" : "0.4s");
    await expect(getComputedStyle(lift).transitionDuration.split(", ")[0]).toBe(
      reduced ? "0s" : "0.2s",
    );
  },
  render: () => (
    <div className="grid gap-4">
      {(["primary", "subtle", "outline"] as const).map((variant) => (
        <div className="flex flex-wrap gap-4" key={variant}>
          {motions.map((motion) => (
            <div className="grid justify-items-start gap-2" key={motion}>
              <Label>{`${variant} · ${motion}`}</Label>
              <Button
                endIcon={<ArrowUpRight aria-hidden="true" />}
                motion={motion}
                variant={variant}
              >
                Get started
              </Button>
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};

/** Lift moves up and Glow shows its halo when the button has keyboard focus. */
export const ExpressiveButtonMotionOnFocus: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  args: { ...expressiveButtonStory.args, children: "Get started", motion: "glow" },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Get started" });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await expect(button).toHaveAttribute("data-motion", "glow");
  },
};

export const ExpressiveButtonEffects: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button effect="none">None</Button>
      <Button effect="shimmer">Shimmer</Button>
      <Button effect="spotlight">Spotlight</Button>
    </div>
  ),
};

export const ExpressiveButtonSpotlightOnFocus: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  args: { ...expressiveButtonStory.args, children: "Open preview", effect: "spotlight" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Open preview" })).toHaveFocus();
  },
};

/** Keyboard focus shows the visible focus ring. */
export const ExpressiveButtonFocused: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  args: {
    ...expressiveButtonStory.args,
    children: "Get started",
    endIcon: <ArrowUpRight aria-hidden="true" />,
  },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Get started" });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const ExpressiveButtonDisabled: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  args: { ...expressiveButtonStory.args, disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Continue" })).toBeDisabled();
  },
};

export const ExpressiveButtonLoading: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  args: {
    ...expressiveButtonStory.args,
    loading: true,
    loadingLabel: "Working…",
    startIcon: <span aria-hidden="true">+</span>,
  },
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button");
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const ExpressiveButtonAllVariants: ExpressiveButtonStory = {
  ...expressiveButtonStory,
  parameters: { layout: "padded" },
  render: () => (
    <GroupedVariantGallery
      groups={[
        [
          "Variants",
          [
            ...variants.map(
              (variant) =>
                [
                  `Variant · ${variant}`,
                  <Button key={`Variant · ${variant}`} variant={variant}>
                    Continue
                  </Button>,
                ] as const,
            ),
          ],
        ],
        [
          "Sizes",
          [
            ...sizes.map(
              (size) =>
                [
                  `Size · ${size}`,
                  <Button key={`Size · ${size}`} size={size} variant="default">
                    Continue
                  </Button>,
                ] as const,
            ),
          ],
        ],
        [
          "Appearances",
          [
            ...appearances.map(
              (appearance) =>
                [
                  `Appearance · ${appearance}`,
                  <Button
                    appearance={appearance}
                    key={`Appearance · ${appearance}`}
                    variant={
                      appearance === "glass" || appearance === "luminous" ? "secondary" : "primary"
                    }
                  >
                    Continue
                  </Button>,
                ] as const,
            ),
          ],
        ],
        [
          "Effects",
          [
            ...effects.map(
              (effect) =>
                [
                  `Effect · ${effect}`,
                  <Button effect={effect} key={`Effect · ${effect}`}>
                    Continue
                  </Button>,
                ] as const,
            ),
          ],
        ],
        [
          "Motion",
          [
            ...motions.map(
              (motion) =>
                [
                  `Motion · ${motion}`,
                  <Button key={`Motion · ${motion}`} motion={motion}>
                    Continue
                  </Button>,
                ] as const,
            ),
          ],
        ],
        [
          "States",
          [
            [
              "Disabled",
              <Button disabled key="Disabled">
                Continue
              </Button>,
            ],
            [
              "Loading",
              <Button key="Loading" loading loadingLabel="Working…">
                Continue
              </Button>,
            ],
          ],
        ],
        [
          "Icon placement",
          [
            [
              "Start icon",
              <Button key="Start icon" startIcon={<Plus aria-hidden="true" />}>
                Add project
              </Button>,
            ],
            [
              "End icon",
              <Button endIcon={<ArrowUpRight aria-hidden="true" />} key="End icon">
                Open project
              </Button>,
            ],
            [
              "Both icons",
              <Button
                endIcon={<ArrowUpRight aria-hidden="true" />}
                key="Both icons"
                startIcon={<Plus aria-hidden="true" />}
              >
                Add project
              </Button>,
            ],
          ],
        ],
      ]}
    />
  ),
};

export const Landing: ButtonStory = {
  render: () => (
    <div className="flex flex-wrap items-center gap-md">
      <Button href="#start" size="landing">
        Primary
      </Button>
      <Button href="#start" size="landing" variant="outline">
        Outline
      </Button>
      <Button href="#start" size="landing" variant="link">
        Link
      </Button>
    </div>
  ),
};
