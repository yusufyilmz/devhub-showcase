import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Carousel,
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
          <CarouselNext />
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
