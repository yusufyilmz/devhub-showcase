import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight } from "lucide-react";

import { StudioButton } from "../studio-button";
import { CTABlock } from "./CTABlock";

const meta = {
  args: {
    actions: (
      <StudioButton endIcon={<ArrowUpRight />} variant="default">
        Send a project brief
      </StudioButton>
    ),
    description: "Tell me what you’re working on and we’ll find the next step.",
    headingId: "cta-block-heading",
    title: "Have a project in mind?",
  },
  component: CTABlock,
  tags: ["autodocs"],
  title: "UI Old/Actions/CTA Block",
} satisfies Meta<typeof CTABlock>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Standard: Story = {};
export const Landing: Story = { args: { variant: "landing" } };

export const Compact: Story = {
  render: (args) => (
    <div className="grid gap-md">
      {(["standard", "landing"] as const).map((variant) => (
        <div className="w-full max-w-[343px]" key={variant} lang="tr">
          <CTABlock
            {...args}
            actions={
              <>
                <StudioButton>Portfolyonuzu oluşturmaya başlayın</StudioButton>
                <StudioButton variant="outline">
                  Yayımlanmış örnek portfolyoları keşfedin
                </StudioButton>
              </>
            }
            description="Araştırma ve yayıncılık üzerine çalışmalarınızı bir araya getirin."
            headingId={variant}
            layout="compact"
            note="Yayımlamadan önce bütün ayrıntıları değiştirebilirsiniz."
            title="Çalışmalarınız için bir portfolyo oluşturun"
            variant={variant}
          />
        </div>
      ))}
    </div>
  ),
};

export const Desktop: Story = {
  render: (args) => (
    <div className="grid gap-md">
      <div className="w-full max-w-[630px]">
        <CTABlock {...args} />
      </div>
      <div className="w-full max-w-[970px]">
        <CTABlock
          {...args}
          actions={
            <StudioButton endIcon={<ArrowUpRight />} variant="default">
              Create your portfolio
            </StudioButton>
          }
          headingId="landing-cta"
          variant="landing"
        />
      </div>
    </div>
  ),
};
