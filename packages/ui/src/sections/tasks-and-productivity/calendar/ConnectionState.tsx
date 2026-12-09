import { Button } from "../../../actions/button";
import { Card } from "../../../cards";
import { Alert, AlertDescription, AlertTitle } from "../../../core/alert";
import { Spinner } from "../../../core/spinner";

export type ConnectionStateProps = {
  state: "disconnected" | "loading" | "connected" | "empty" | "error";
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
};
export function ConnectionState({ state, title, description, action }: ConnectionStateProps) {
  return (
    <Card
      className="grid w-full max-w-[18.75rem] min-w-0 content-start gap-xs p-md"
      interaction="static"
      layout="plain"
    >
      {state === "error" ? (
        <Alert variant="destructive">
          <AlertTitle>{title}</AlertTitle>
          <AlertDescription>{description}</AlertDescription>
        </Alert>
      ) : (
        <div className="grid gap-xs" role={state === "loading" ? "status" : undefined}>
          {state === "loading" && <Spinner aria-hidden="true" className="text-primary" />}
          <p className="m-0 font-semibold">{title}</p>
          <p className="m-0 text-sm text-muted-foreground">{description}</p>
        </div>
      )}
      {state !== "loading" && action && (
        <Button className="justify-self-start" onClick={action.onClick} size="sm" type="button">
          {action.label}
        </Button>
      )}
    </Card>
  );
}
