import { Button } from "@mydevstudio/ui/button";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";

export function ReportPageForgeSite({ action }: { action: string }) {
  return (
    <details className="mx-auto w-full max-w-6xl px-md py-sm text-sm print:hidden">
      <summary className="cursor-pointer">Report this site</summary>
      <form action={action} className="flex flex-wrap items-end gap-sm py-sm" method="post">
        <Label className="grid gap-xs">
          Report reason
          <SelectField defaultValue="" name="reason" placeholder="Choose a reason" required>
            <SelectItem value="abuse">Abusive content</SelectItem>
            <SelectItem value="copyright">Copyright concern</SelectItem>
            <SelectItem value="broken">Broken page</SelectItem>
          </SelectField>
        </Label>
        <Button type="submit" variant="outline">
          Send report
        </Button>
      </form>
    </details>
  );
}
