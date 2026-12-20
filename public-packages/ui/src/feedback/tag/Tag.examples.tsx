import { useRef, useState } from "react";

import { Button } from "../../actions/button";
import { Tag } from "./Tag";

export function RemovableTag() {
  const [visible, setVisible] = useState(true);
  const control = useRef<HTMLButtonElement>(null);
  return (
    <div className="grid gap-s">
      <div className="min-h-6">
        {visible && (
          <Tag
            label="Portfolio"
            onRemove={() => {
              setVisible(false);
              control.current?.focus();
            }}
            variant="brand"
          />
        )}
      </div>
      <Button
        className="w-fit"
        onClick={() => setVisible(!visible)}
        ref={control}
        size="sm"
        variant="outline"
      >
        {visible ? "Remove tag" : "Restore tag"}
      </Button>
    </div>
  );
}
