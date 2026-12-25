import "./portfolio-preview.css";

import Image from "next/image";

import { Button } from "../../actions/button";
import { previewMonoClass } from "../../theme/preview/preview-styles";
import type { PortfolioPreviewProject } from "./types";

/** The sample portfolio behind the first tab. */
export function DemoSite({
  initials,
  name,
  onOpenCv,
  projects,
}: {
  initials: string;
  name: string;
  onOpenCv: () => void;
  projects: readonly PortfolioPreviewProject[];
}) {
  return (
    <div className="@container/portfolio-demo px-[28px] pt-[20px] pb-[18px] max-[1001px]:px-[21px] max-[761px]:px-[28px] max-[381px]:px-[20px]">
      <div className="flex items-center justify-between">
        <strong className="text-[21px] tracking-[-1px]">
          {initials}
          <span className="text-primary">.</span>
        </strong>
        <span className="text-[8px] text-muted-foreground">
          About&nbsp;&nbsp; Work&nbsp;&nbsp; Contact
        </span>
      </div>
      <div className="portfolio-demo-intro relative pt-[36px] pb-[24px]">
        <div
          aria-hidden="true"
          className="portfolio-demo-avatar absolute top-[55px] right-[6px] grid size-[68px] place-items-center rounded-[50%] border border-[color-mix(in_srgb,var(--primary)_40%,transparent)] bg-[radial-gradient(circle_at_70%_20%,color-mix(in_srgb,var(--primary)_17%,transparent),transparent)] text-[23px] font-light text-primary max-[1001px]:right-0 max-[1001px]:size-[48px] max-[761px]:size-[64px] max-[381px]:size-[45px]"
        >
          {initials}
        </div>
        <p
          className={`mb-[8px] text-[8px] tracking-[0.13em] text-muted-foreground ${previewMonoClass}`}
        >
          HELLO, I’M
        </p>
        <h2 className="themed-frame-title mx-0 mt-0 mb-[10px] text-[39px] leading-[1.2] font-medium tracking-[-2px] max-[1001px]:text-[34px] max-[761px]:text-[39px]">
          {name}
          <span className="text-primary">.</span>
        </h2>
        <p className="my-[7px] text-[10px] max-[1001px]:max-w-[185px] max-[381px]:text-[9px]">
          Developer. Designer. A little of both.
        </p>
        <p className="text-[9px] leading-[1.8] text-muted-foreground">
          A few words about what you do,
          <br />
          and what makes it yours.
        </p>
        <Button
          className="flex items-center gap-[25px] rounded-[6px] border-0 bg-primary px-[12px] py-[8px] text-[9px] font-semibold text-card"
          onClick={onOpenCv}
          type="button"
          unstyled
        >
          Preview your CV <span aria-hidden="true">↗</span>
        </Button>
      </div>
      <div
        className={`flex justify-between border-t border-border py-[13px] text-[7px] tracking-[0.1em] text-muted-foreground ${previewMonoClass}`}
      >
        <span>SELECTED WORK</span>
        <span>01 / 02</span>
      </div>
      <div className="grid grid-cols-[1fr_1fr] gap-[12px]">
        {projects.map((project) => (
          <div key={project.title}>
            <Image
              alt={project.alt}
              className="relative mb-[10px] flex h-[91px] items-center justify-center overflow-hidden rounded-[5px]"
              height={400}
              loading="eager"
              src={project.image}
              width={600}
            />
            <strong className="block text-[9px] font-medium">{project.title}</strong>
            <small className="mt-[4px] block text-[7px] text-muted-foreground">
              {project.note}
            </small>
          </div>
        ))}
      </div>
      <div className="mt-[21px] flex justify-between border-t border-border pt-[12px] text-[7px] text-muted-foreground">
        <span>Built around you.</span>
        <span>GitHub&nbsp; / &nbsp;LinkedIn</span>
      </div>
    </div>
  );
}
