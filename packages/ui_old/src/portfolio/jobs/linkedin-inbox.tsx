import { Button } from "../../actions/button";
import { StudioButton } from "../../actions/studio-button";
import { Card, CardContent, CardHeader, CardTitle } from "../../cards";
import { Input } from "../../forms/input";
import { Label } from "../../forms/label";
import { Textarea } from "../../forms/textarea";
import type { LinkedInAlerts, RunJobAction } from "./types";

export function LinkedInInbox({
  inbox,
  busy,
  run,
}: {
  inbox: LinkedInAlerts;
  busy: boolean;
  run: RunJobAction;
}) {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Forward LinkedIn job alerts</CardTitle>
        </CardHeader>
        <CardContent className="grid min-w-0 gap-4">
          {inbox.address ? (
            <>
              <Label>
                Private forwarding address
                <Input readOnly value={inbox.address} />
              </Label>
              <p>
                Use the same verified email address you use to sign in. Enable email alerts on
                LinkedIn, then forward an alert. A forwarding rule can be used if your relay
                verifies the forwarding account.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  disabled={busy}
                  onClick={() => run({ action: "refresh" })}
                  variant="outline"
                >
                  Check for alerts
                </Button>
                <Button
                  disabled={busy}
                  onClick={() => run({ action: "disableLinkedInAlerts" })}
                  variant="outline"
                >
                  Disable forwarding
                </Button>
              </div>
            </>
          ) : (
            <Button disabled={busy} onClick={() => run({ action: "enableLinkedInAlerts" })}>
              Create forwarding address
            </Button>
          )}
        </CardContent>
      </Card>
      {!inbox.jobs.length && <p>No LinkedIn jobs are waiting for review.</p>}
      {inbox.jobs.map((job) => (
        <Card key={job.id}>
          <CardHeader>
            <CardTitle>{job.title || "LinkedIn job"}</CardTitle>
          </CardHeader>
          <CardContent className="grid min-w-0 gap-4">
            <StudioButton
              href={job.url}
              rel="noopener noreferrer"
              target="_blank"
              variant="outline"
            >
              View original listing
            </StudioButton>
            <form
              className="grid min-w-0 gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                const fields = new FormData(event.currentTarget);
                return run({
                  action: "reviewLinkedInJob",
                  id: job.id,
                  job: Object.fromEntries(fields),
                });
              }}
            >
              <Label>
                Job title
                <Input defaultValue={job.title} maxLength={180} name="title" required />
              </Label>
              <Label>
                Company
                <Input maxLength={180} name="company" />
              </Label>
              <Label>
                Location
                <Input maxLength={180} name="location" />
              </Label>
              <Label>
                Requirements for CV matching (optional)
                <Textarea maxLength={2000} name="description" rows={3} />
              </Label>
              <div className="flex flex-wrap items-center gap-2">
                <Button disabled={busy} type="submit">
                  Save and match
                </Button>
                <Button
                  disabled={busy}
                  onClick={() => run({ action: "discardLinkedInJob", id: job.id })}
                  variant="outline"
                >
                  Discard
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
