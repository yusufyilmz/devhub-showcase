import type { Meta, StoryObj } from "@storybook/react-vite";

import { StudioButton } from "../../actions/studio-button";
import { SectionHeading } from "./SectionHeading";

const meta = {
  args: {
    description: "Fictional case studies in research, identity and publishing.",
    eyebrow: "SELECTED WORK",
    id: "selected-work",
    level: 2,
    title: "Projects that made things clearer",
  },
  component: SectionHeading,
  tags: ["autodocs"],
  title: "UI Old/Typography/Section Heading",
} satisfies Meta<typeof SectionHeading>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Standard: Story = {};
export const DisplaySmall: Story = { args: { variant: "display-sm" } };
export const Display: Story = { args: { variant: "display" } };
export const DisplayLarge: Story = { args: { variant: "display-lg" } };
export const Turkish: Story = {
  args: {
    description: "Araştırma, kimlik ve yayıncılık üzerine örnek projeler.",
    title: "Farklı fikirler. Farklı dünyalar.",
    variant: "display-lg",
  },
};

const variants = [
  "standard",
  "display-sm",
  "display",
  "display-lg",
  "theme-accent",
  "library",
  "library-stat",
] as const;

export const StandaloneVariants: Story = {
  render: (args) => (
    <div className="grid w-full max-w-[343px] gap-xl">
      {variants
        .slice(0, 4)
        .flatMap((variant) =>
          ([1, 2, 3] as const).map((level) => (
            <SectionHeading
              {...args}
              id={`${variant}-${level}`}
              key={`${variant}-${level}`}
              level={level}
              variant={variant}
            />
          )),
        )}
    </div>
  ),
};

export const ResponsiveCompositions: Story = {
  render: (args) => (
    <div className="grid gap-xl">
      {[343, 760, 1120].map((width) => (
        <div className="grid w-full gap-xl" key={width} style={{ maxWidth: width }}>
          {variants.map((variant) => (
            <SectionHeading
              {...args}
              accent={variant === "theme-accent" ? "Make it your own." : undefined}
              id={`${variant}-${width}`}
              key={variant}
              layout="responsive"
              stat={
                variant === "library-stat"
                  ? {
                      caption: "Available in Studio",
                      description: "Start with an editable layout.",
                      label: "Ready sections",
                      value: "42",
                    }
                  : undefined
              }
              variant={variant}
            />
          ))}
        </div>
      ))}
    </div>
  ),
};

export const MobileActions: Story = {
  render: (args) => (
    <div className="grid w-full max-w-[343px] gap-xl">
      {variants.map((variant) => (
        <SectionHeading
          {...args}
          actions={
            <>
              <StudioButton href="#studio">Open Studio</StudioButton>
              <StudioButton href="#examples" variant="text">
                Explore examples
              </StudioButton>
            </>
          }
          id={variant}
          key={variant}
          layout="responsive"
          variant={variant}
        />
      ))}
    </div>
  ),
};
