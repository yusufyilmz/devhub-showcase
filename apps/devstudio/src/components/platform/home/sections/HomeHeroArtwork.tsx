import Image from "next/image";

/* Back to front. The studio board rests at the back. The portfolio stands behind the shop board,
   which hides most of its lower half. */
const boards = [
  {
    floor: false,
    grade: "dark:brightness-95",
    height: 815,
    position:
      "top-[2.7%] left-[4.6%] w-[91.1%] [--fade:30%] [--haze-near:50%] [--haze-far:12%] [--enter:0ms]",
    src: "/home/hero-studio.webp",
    width: 1142,
  },
  {
    floor: true,
    grade: "dark:brightness-90 dark:saturate-90",
    height: 932,
    position:
      "top-[12%] left-[75.5%] w-[30%] [--fade:30%] [--haze-near:30%] [--haze-far:14%] [--enter:80ms]",
    src: "/home/hero-portfolio.webp",
    width: 400,
  },
  {
    floor: true,
    grade: "dark:brightness-90 dark:saturate-90",
    height: 592,
    position:
      "top-[48.2%] left-[2.5%] w-[30.5%] [--fade:55%] [--haze-near:38%] [--haze-far:26%] [--enter:120ms]",
    src: "/home/hero-olive.webp",
    width: 383,
  },
  {
    floor: true,
    grade: "dark:brightness-90 dark:saturate-95",
    height: 556,
    position:
      "top-[53%] left-[34%] w-[65%] [--fade:40%] [--haze-near:18%] [--haze-far:0%] [--enter:240ms]",
    src: "/home/hero-forma.webp",
    width: 794,
  },
];

const settle = "ease-out [transition-duration:calc(300ms*var(--motion-scale,1))]";

/** Decorative site boards that stand still on their shadows and lift only under the pointer. */
export function HomeHeroArtwork() {
  return (
    // Beside the copy the artwork outgrows its column on both sides; haze keeps it behind the title.
    <div
      aria-hidden="true"
      className="pointer-events-none relative isolate mx-auto aspect-square w-[94%] max-w-[34rem] max-sm:ms-0 [--haze:0.5] dark:[--haze:1] @min-[67rem]:mx-0 @min-[67rem]:-ms-[25%] @min-[67rem]:w-[119%] @min-[67rem]:max-w-none"
    >
      <span className="absolute -inset-[20%] -z-10 rounded-full bg-radial from-primary/35 to-transparent to-70%" />
      {/* The artwork is drawn rising to the right. This shear turns the slope to fall away instead. */}
      <div className="absolute inset-0 skew-y-[10.7deg]">
        {boards.map(({ src, width, height, position, grade, floor }) => (
          // The hover target stays put while the board lifts, so its edge cannot flicker.
          <div
            className={`group pointer-events-auto absolute isolate motion-reveal [--motion-reveal-duration:600ms] [animation-delay:calc(var(--enter)*var(--motion-scale,1))] ${position}`}
            key={src}
          >
            {floor && (
              // A wide soft shadow and a tight dark one, both along the board's slanted lower edge.
              <span
                className={`absolute inset-x-0 bottom-0 -z-10 h-[9%] origin-center translate-y-[45%] -rotate-[4.5deg] transition-opacity group-hover:opacity-60 ${settle}`}
              >
                <span className="absolute -inset-x-[5%] top-0 h-[190%] rounded-[50%] bg-black/25 blur-xl dark:bg-black/80" />
                <span className="absolute inset-x-[1%] top-[5%] h-[60%] rounded-[50%] bg-black/40 blur-[6px] dark:bg-black" />
              </span>
            )}
            <div
              className={`relative drop-shadow-[0_12px_18px_rgb(0_0_0/0.16)] transition-transform group-hover:[transform:translateY(calc(-10px*var(--motion-decor,1)))] dark:drop-shadow-[0_14px_20px_rgb(0_0_0/0.45)] ${settle}`}
            >
              {/* Unoptimized: each file is already a sized WebP, so skip the optimizer's first-request delay. */}
              <Image
                alt=""
                className={`h-auto w-full ${grade}`}
                fetchPriority="high"
                height={height}
                loading="eager"
                src={src}
                unoptimized
                width={width}
              />
              {/* Page-colored haze, thickest beside the title and at the floor, sets the board back. */}
              <span
                className={`absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--background)_calc(var(--haze-near)*var(--haze)),transparent),color-mix(in_srgb,var(--background)_calc(var(--haze-far)*var(--haze)),transparent)_70%),linear-gradient(to_bottom,color-mix(in_srgb,var(--primary)_12%,transparent),transparent_45%,color-mix(in_srgb,var(--background)_calc(var(--fade)*var(--haze)),transparent))] transition-opacity group-hover:opacity-25 ${settle}`}
                style={{ mask: `url(${src}) 0 0 / 100% 100%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
