import { useState } from "react";

import { Button } from "../../actions/button";
import { Progress } from "./Progress";

export function ProgressValueChange() {
  const [value, setValue] = useState(25);
  return (
    <div className="grid gap-s">
      <Progress label="Uploading draft" value={value} />
      <p className="text-sm text-muted-foreground">{value}% · uploading</p>
      <Button
        className="w-fit"
        onClick={() => setValue(value === 25 ? 75 : 25)}
        size="sm"
        variant="outline"
      >
        {value === 25 ? "Advance to 75%" : "Reset to 25%"}
      </Button>
    </div>
  );
}
