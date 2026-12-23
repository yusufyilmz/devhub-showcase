"use client";
import { Button } from "../../actions/button";
import { TextField } from "../../forms/text-field";
import { ProposalComparison } from "../portfolio-controls/ProposalComparison";
import { publicationStyles } from "./styles";
import type { PublicationControlsProps } from "./types";

export function PublicationControls({
  message,
  publishedHref,
  dirty,
  stale,
  error,
  busy,
  refreshDisabled,
  onRefresh,
  blocked,
  onReview,
  revision,
  comparison,
  requiresPassword,
  password,
  onPasswordChange,
  publishDisabled,
  onPublish,
  onCancel,
  schedule,
  onWithdraw,
}: PublicationControlsProps) {
  return (
    <div className={publicationStyles.root}>
      <h3>Public website and CV</h3>
      <p>{message}</p>
      {publishedHref && (
        <Button href={publishedHref} rel="noopener noreferrer" target="_blank" variant="outline">
          Open published portfolio ↗
        </Button>
      )}
      <p>
        Website and CV field selections are independent. A detail hidden on the website can still
        appear in the public CV if its CV setting allows it.
      </p>
      {dirty && <p>Save your draft before reviewing publication.</p>}
      {stale && <p>The saved revision changed. Reload the editor before publishing.</p>}
      {error && <p role="alert">{error}</p>}
      <Button disabled={refreshDisabled} onClick={onRefresh} type="button" variant="outline">
        Refresh publication status
      </Button>
      {!comparison ? (
        <Button disabled={blocked} onClick={onReview} type="button">
          Review publication
        </Button>
      ) : (
        <div>
          <p>
            Publish saved revision {revision}? Only permitted website and CV fields will be copied
            to public snapshots. Review Field visibility and Preview before confirming. Publishing
            applies the saved access policy to both snapshots.
          </p>
          <details>
            <summary>Review website snapshot changes</summary>
            <ProposalComparison
              after={comparison.website.after}
              before={comparison.website.before}
            />
          </details>
          <details>
            <summary>Review public CV snapshot changes</summary>
            <ProposalComparison after={comparison.cv.after} before={comparison.cv.before} />
          </details>
          {requiresPassword && (
            <TextField
              autoComplete="new-password"
              helperText="Use 12–128 characters. Leave blank to keep the current password if one is set. Republishing ends previous visitor sessions."
              label="Publication password"
              maxLength={128}
              onChange={(event) => onPasswordChange(event.target.value)}
              type="password"
              value={password}
            />
          )}
          <Button disabled={publishDisabled} onClick={onPublish} type="button">
            Confirm publication
          </Button>
          <Button disabled={busy} onClick={onCancel} type="button" variant="outline">
            Cancel publication
          </Button>
        </div>
      )}
      {schedule}
      {publishedHref && (
        <Button disabled={blocked} onClick={onWithdraw} type="button" variant="outline">
          Withdraw public website and CV
        </Button>
      )}
    </div>
  );
}
