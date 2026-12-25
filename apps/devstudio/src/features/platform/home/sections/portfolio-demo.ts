import type { PortfolioPreviewProps } from "@mystudio/ui/portfolio-preview";

/** The sample profile behind the homepage theme demo. */
export const homePortfolioPreview: Pick<PortfolioPreviewProps, "address" | "projects"> = {
  address: "mydevstudio.vercel.app/yourname",
  projects: [
    {
      alt: "Illustrative interface project",
      image: "/examples/atlas-interface.svg",
      note: "Your craft, in action",
      title: "A project you’re proud of",
    },
    {
      alt: "Illustrative brand identity project",
      image: "/examples/orbit-brand.svg",
      note: "A little room to grow",
      title: "Your next great idea",
    },
  ],
};
