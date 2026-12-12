import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import {
  Carousel,
  CarouselAutoplayToggle,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselStatus,
} from "./Carousel";

const slides = [
  {
    description: "A personal portfolio with projects and a CV.",
    image: "atlas-interface",
    title: "Ideas made real.",
  },
  {
    description: "An editorial journal for long reads.",
    image: "blog-cover",
    title: "Ideas worth keeping.",
  },
  {
    description: "Small-batch objects for slow homes.",
    image: "shop-vase",
    title: "Less blah. More ta-da!",
  },
];

const meta = {
  args: { "aria-label": "Featured projects" },
  component: Carousel,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="mx-auto max-w-[1200px]">
      <Carousel {...args}>
        <CarouselContent>
          {slides.map((slide) => (
            <CarouselItem key={slide.title}>
              <article className="flex flex-col gap-(--spacing-sm) rounded-xl border border-border bg-card p-(--spacing-lg)">
                {/* biome-ignore lint/performance/noImgElement: same-origin Storybook artwork */}
                <img
                  alt=""
                  className="aspect-video w-full rounded-md object-cover"
                  src={`/examples/${slide.image}.svg`}
                />
                <h3 className="text-2xl font-semibold text-foreground">{slide.title}</h3>
                <p className="text-base text-muted-foreground">{slide.description}</p>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="flex items-center justify-between gap-(--spacing-md)">
          <CarouselPrevious />
          <CarouselStatus />
          <div className="flex items-center gap-(--spacing-xs)">
            <CarouselAutoplayToggle />
            <CarouselNext />
          </div>
        </div>
      </Carousel>
    </div>
  ),
  tags: ["autodocs"],
  title: "UI V2/Displays/Carousel",
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Vertical: Story = {
  args: { orientation: "vertical" },
};

/** Slides on its own, pauses on hover or keyboard focus, and can be paused with the toggle. */
export const Autoplay: Story = {
  args: { autoplay: 1500 },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("1 / 3");
    await waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent("2 / 3"), {
      timeout: 4000,
    });

    await userEvent.click(canvas.getByRole("button", { name: "Pause autoplay" }));
    await expect(canvas.getByRole("button", { name: "Start autoplay" })).toBeVisible();
    await expect(canvas.getByRole("region", { name: "Featured projects" })).toHaveAttribute(
      "data-autoplay",
      "paused",
    );
  },
};
