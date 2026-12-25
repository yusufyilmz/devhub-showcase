import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { VideoPlayer } from "../../displays/video-player/VideoPlayer";
import { ReviewTimeline } from "../timeline/Timeline.fixtures";
import type { CarouselProps } from "./Carousel";
import {
  Carousel,
  CarouselAutoplayToggle,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselStatus,
} from "./Carousel";
import { ContentCarousel } from "./ContentCarousel";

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

function CarouselExample(args: CarouselProps) {
  return (
    <div className="mx-auto max-w-[1200px]">
      <Carousel {...args}>
        <CarouselContent>
          {slides.map((slide) => (
            <CarouselItem key={slide.title}>
              <article className="flex flex-col gap-sm rounded-xl border border-border bg-card p-lg shadow-lg">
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
        <div className="flex items-center justify-between gap-md">
          <CarouselPrevious />
          <CarouselStatus />
          <div className="flex items-center gap-xs">
            <CarouselAutoplayToggle />
            <CarouselNext />
          </div>
        </div>
      </Carousel>
    </div>
  );
}

const tile = (name: string) => (
  // biome-ignore lint/performance/noImgElement: same-origin Storybook artwork
  <img alt="" className="size-full object-cover" src={`/examples/${name}.svg`} />
);

const items = [
  { content: tile("atlas-interface"), id: "atlas", title: "Atlas interface" },
  { content: tile("orbit-brand"), id: "editorial", title: "Editorial direction" },
  { content: tile("form-study"), id: "public-packages", title: "A shared design language" },
  { content: tile("signal-cover"), id: "quiet", title: "A quieter workspace" },
];

/** Narrow slides, so that there are enough of them to loop. */
function GlideExample(args: CarouselProps) {
  return (
    <div className="mx-auto max-w-[1200px]">
      <Carousel {...args} autoplay="glide">
        <CarouselContent>
          {items.map((item) => (
            <CarouselItem className="basis-2/5" key={item.id}>
              <article className="flex flex-col gap-xs">
                <div className="aspect-video overflow-hidden rounded-md">{item.content}</div>
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="flex items-center justify-between gap-md">
          <CarouselPrevious />
          <CarouselStatus />
          <div className="flex items-center gap-xs">
            <CarouselAutoplayToggle />
            <CarouselNext />
          </div>
        </div>
      </Carousel>
    </div>
  );
}

const carouselStory = {
  args: { "aria-label": "Featured projects" },
  render: (args) => <CarouselExample {...args} />,
} satisfies Meta<typeof Carousel>;

const meta = {
  component: Carousel,
  parameters: { layout: "padded" },
  subcomponents: { ContentCarousel },
  tags: ["autodocs"],
  title: "UI/Collections/Carousel",
} satisfies Meta<typeof Carousel>;

export default meta;

type CarouselStory = StoryObj<typeof carouselStory & { component: typeof Carousel }>;

export const Default: CarouselStory = {
  ...carouselStory,
};

export const Vertical: CarouselStory = {
  ...carouselStory,
  args: { ...carouselStory.args, orientation: "vertical" },
};

/** Slides on its own, pauses on hover or keyboard focus, and can be paused with the toggle. */
export const Autoplay: CarouselStory = {
  ...carouselStory,
  args: { ...carouselStory.args, autoplay: 1500 },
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

/** Scrolls without stopping, in a loop. The same hover, focus and toggle pauses apply. */
export const Glide: CarouselStory = {
  ...carouselStory,
  play: async ({ canvas, userEvent }) => {
    const region = canvas.getByRole("region", { name: "Featured projects" });
    const slide = canvas.getAllByRole("group")[0] as HTMLElement;
    const position = () => slide.getBoundingClientRect().left;
    const pause = () => new Promise((resolve) => setTimeout(resolve, 200));

    await waitFor(() => expect(region).toHaveAttribute("data-autoplay", "playing"));
    const start = position();
    // The glide starts a second after it is told to.
    await waitFor(() => expect(Math.abs(position() - start)).toBeGreaterThan(20), {
      timeout: 4000,
    });

    await userEvent.click(canvas.getByRole("button", { name: "Pause autoplay" }));
    await expect(region).toHaveAttribute("data-autoplay", "paused");
    await waitFor(async () => {
      const stopped = position();
      await pause();
      await expect(position()).toBe(stopped);
    });
  },
  render: (args) => <GlideExample {...args} />,
};

export const AllVariants: CarouselStory = {
  ...carouselStory,
  render: () => (
    <VariantGallery
      variants={[
        ["Horizontal", <CarouselExample aria-label="Horizontal projects" key="horizontal" />],
        [
          "Vertical",
          <CarouselExample aria-label="Vertical projects" key="vertical" orientation="vertical" />,
        ],
        ["Autoplay", <CarouselExample aria-label="Autoplay projects" autoplay key="autoplay" />],
        ["Glide", <GlideExample aria-label="Gliding projects" key="glide" />],
      ]}
    />
  ),
};

const contentCarouselStory = {
  args: {
    items,
    label: "Selected work",
  },
  render: (args) => (
    <div className="max-w-[1080px]">
      <ContentCarousel {...args} />
    </div>
  ),
} satisfies Meta<typeof ContentCarousel>;

type ContentCarouselStory = StoryObj<
  typeof contentCarouselStory & { component: typeof ContentCarousel }
>;

export const ContentCarouselDefault: ContentCarouselStory = {
  ...contentCarouselStory,
};

export const ContentCarouselWithoutControls: ContentCarouselStory = {
  ...contentCarouselStory,
  args: { ...contentCarouselStory.args, showControls: false },
};

export const ContentCarouselNarrow: ContentCarouselStory = {
  ...contentCarouselStory,
  render: (args) => (
    <div className="max-w-[320px]">
      <ContentCarousel {...args} />
    </div>
  ),
};

const reviewItems = items.map((item, index) => ({
  ...item,
  href: `/examples/${["atlas-interface", "orbit-brand", "form-study", "signal-cover"][index]}.svg`,
}));

export const ContentCarouselCompactReview: ContentCarouselStory = {
  ...contentCarouselStory,
  globals: { mode: "light", motion: "reduced", spacing: "compact" },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("link", { name: "Atlas interface" })).toHaveAttribute(
      "href",
      "/examples/atlas-interface.svg",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Next slide" }));
    await expect(canvas.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute(
      "aria-current",
      "true",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Previous slide" }));
  },
  render: () => (
    <div className="grid w-full max-w-[320px] gap-sm">
      <ContentCarousel items={reviewItems} label="Selected work" />
      <VideoPlayer
        caption="A closer look at the work."
        poster={new URL("/examples/signal-cover.svg", document.baseURI).href}
        src={new URL("/walkthrough.mp4", document.baseURI).href}
        title="Studio reel"
        viewport="narrow"
      />
      <ReviewTimeline />
    </div>
  ),
};

export const ContentCarouselCompactDarkReview: ContentCarouselStory = {
  ...contentCarouselStory,
  ...ContentCarouselCompactReview,
  globals: { ...ContentCarouselCompactReview.globals, mode: "dark" },
};

export const ContentCarouselAllVariants: ContentCarouselStory = {
  ...contentCarouselStory,
  render: () => (
    <VariantGallery
      variants={[
        [
          "With controls",
          <ContentCarousel items={items} key="with-controls" label="Selected work with controls" />,
        ],
        [
          "Without controls",
          <ContentCarousel
            items={items}
            key="without-controls"
            label="Selected work without controls"
            showControls={false}
          />,
        ],
        [
          "Linked captions",
          <ContentCarousel items={reviewItems} key="linked-captions" label="Linked work samples" />,
        ],
      ]}
      wide
    />
  ),
};
