import { previewMonoClass } from "../../theme/preview/preview-styles";

const heading =
  "mt-[18px] mb-[7px] border-b border-border pb-[4px] text-[9px] font-[650] text-primary";

/** The sample CV behind the second tab. */
export function DemoCv({ name }: { name: string }) {
  return (
    <div className="p-[22px]">
      <div className="min-h-[440px] rounded-[min(var(--portfolio-radius,2px),16px)] bg-card px-[31px] py-[27px] text-[8px] text-foreground [box-shadow:var(--shadow-lg)] max-[381px]:p-[23px] [&_li]:leading-[1.6] [&_p]:leading-[1.6]">
        <p
          className={`mb-[14px] text-[6px] tracking-[0.15em] text-muted-foreground ${previewMonoClass}`}
        >
          YOUR DOWNLOADABLE CV
        </p>
        <h2 className="themed-frame-title mb-[4px] text-[25px] font-semibold tracking-[-1px]">
          {name}
        </h2>
        <p>Software engineer</p>
        <div className="mt-[10px] border-b border-border pb-[15px] text-[7px] text-muted-foreground">
          Your email · Your location · Your website
        </div>
        <h3 className={heading}>Profile</h3>
        <p>Your professional summary, in your own words.</p>
        <h3 className={heading}>Experience</h3>
        <div className="flex justify-between">
          <strong>Your latest role</strong>
          <span className="text-muted-foreground">Present</span>
        </div>
        <p>Your company</p>
        <ul className="mt-[6px] pl-[12px]">
          <li>A contribution that made a difference.</li>
          <li>A challenge you helped solve.</li>
          <li>What you built, and why it mattered.</li>
        </ul>
        <h3 className={heading}>Selected projects</h3>
        <strong>A project you’re proud of</strong>
        <p>Your work, the tools you used, and its impact.</p>
        <h3 className={heading}>Skills & education</h3>
        <p>Your expertise and the path that brought you here.</p>
        <div className="mt-[24px] border-t border-border pt-[10px] text-[6px] text-muted-foreground">
          One story. Ready for the next opportunity.
        </div>
      </div>
    </div>
  );
}
