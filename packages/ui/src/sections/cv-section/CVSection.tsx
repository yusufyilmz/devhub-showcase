import { StudioButton } from "../../buttons/studio-button";
import { cVSectionStyles } from "./styles";

type CVSectionProps = {
  /** Where the CV PDF is served. */
  cvHref?: string;
  /** File name the browser saves the CV as. */
  cvFileName?: string;
};

export function CVSection({ cvHref = "/cv.pdf", cvFileName = "cv.pdf" }: CVSectionProps) {
  return (
    <section className={cVSectionStyles.element1} id="cv">
      <div className={cVSectionStyles.element2}>
        <StudioButton
          className="h-auto min-h-10 w-full px-md py-xs text-center whitespace-normal"
          download={cvFileName}
          href={cvHref}
          kind="download"
          variant="default"
        />
      </div>
    </section>
  );
}
