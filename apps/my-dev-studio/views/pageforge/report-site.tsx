import { Button } from "@shared/ui/button";
import { Label } from "@shared/ui/label";
import { NativeSelect } from "@shared/ui_old/native-select";

export function ReportPageForgeSite({ handle }: { handle: string }) {
  return (
    <details className="mx-auto w-full max-w-6xl px-md py-sm text-sm print:hidden">
      <summary className="cursor-pointer">Report this site</summary>
      <form
        action={`/api/pageforge/report/${handle}`}
        className="flex flex-wrap items-end gap-sm py-sm"
        method="post"
      >
        <Label className="grid gap-xs">
          Report reason
          <NativeSelect defaultValue="" name="reason" required>
            <option disabled value="">
              Choose a reason
            </option>
            <option value="abuse">Abusive content</option>
            <option value="copyright">Copyright concern</option>
            <option value="broken">Broken page</option>
          </NativeSelect>
        </Label>
        <Button type="submit" variant="outline">
          Send report
        </Button>
      </form>
    </details>
  );
}
