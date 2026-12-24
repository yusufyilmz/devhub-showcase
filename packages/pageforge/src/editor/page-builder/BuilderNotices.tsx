import { Button } from "@mystudio/ui/button";

/** Warnings above the workspace and the save status. */
export function BuilderNotices({
  firstSave,
  originalHref,
  keep,
  status,
}: {
  firstSave: boolean;
  originalHref: string;
  /** Present when the original page changed under this design. */
  keep?: () => void;
  status: string;
}) {
  return (
    <>
      {firstSave && (
        <p>
          Saving opens this page in Page design from now on. Check the new row layout before saving.{" "}
          <Button href={originalHref} variant="link">
            Return to original editor
          </Button>
        </p>
      )}
      {keep && (
        <p role="alert">
          The original page changed. Review both versions before replacing your design.{" "}
          <Button onClick={keep}>Keep this design over the changed source</Button>
        </p>
      )}
      <p role="status">{status}</p>
    </>
  );
}
