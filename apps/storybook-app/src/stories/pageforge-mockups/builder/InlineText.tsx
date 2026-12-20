import styles from "./playground.module.css";

import { useState } from "react";

import type { SectionCommand } from "@internal/pageforge/sections";
import { Button } from "@mydevstudio/ui/button";
import { Check, Pencil, Sparkles, X } from "@mydevstudio/ui/icons";
import { Input } from "@mydevstudio/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@mydevstudio/ui/popover";

import type { CopyField } from "./copyFields";
import type { Photo } from "./fixtures";

export type Picking = {
  active?: string;
  choose: (part: string) => void;
  edit: (command: SectionCommand, image?: { id: string; photo: Photo }) => void;
};

const capitalize = (value: string) => value.replace(/^\p{L}/u, (c) => c.toUpperCase());
const formats = {
  lowercase: (v: string) => v.toLowerCase(),
  "Sentence case": (v: string) => capitalize(v.toLowerCase()),
  "Title case": (v: string) => v.toLowerCase().replace(/(^|\s)\p{L}/gu, (c) => c.toUpperCase()),
  UPPERCASE: (v: string) => v.toUpperCase(),
};

// Storybook suggestions are local examples. The panel never sends the text to a service.
function cleanup(value: string) {
  return value
    .split("\n")
    .map((line) =>
      capitalize(
        line
          .trim()
          .replace(/[ \t]+/g, " ")
          .replace(/ +([,.;!?])/g, "$1")
          .replace(/\bi\b/g, "I")
          .replace(/\b(we|they|you) is\b/gi, "$1 are")
          .replace(/\b(this|it|he|she) are\b/gi, "$1 is")
          .replace(/\b(\w+) \1\b/gi, "$1"),
      ),
    )
    .join("\n");
}

type Panel = "ask" | "format" | "review";
function TextMenu({
  field,
  apply,
  close,
}: {
  field: CopyField;
  apply: (value: string) => void;
  close: () => void;
}) {
  const [value, setValue] = useState(field.value);
  const [panel, setPanel] = useState<Panel>();
  const [suggestion, setSuggestion] = useState("");
  const invalid = (!!field.required && !value.trim()) || value.length > field.max;
  function suggest(next: string) {
    setSuggestion(next);
    setPanel("review");
  }
  function change(text: string) {
    setValue(text);
    setPanel(undefined);
  }
  return (
    <form
      className="grid gap-s"
      onSubmit={(event) => {
        event.preventDefault();
        if (!invalid) apply(value);
      }}
    >
      <Input
        aria-invalid={invalid}
        aria-label={`Edit ${field.label.toLowerCase()}`}
        maxLength={field.max}
        onChange={(event) => change(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
          if (event.shiftKey && field.multiline) return;
          event.preventDefault();
          if (!invalid) apply(value);
        }}
        rows={field.multiline ? 4 : 2}
        textarea
        value={value}
      />
      {invalid && (
        <span className="text-xs text-destructive" role="alert">
          {value.length > field.max ? `Limit to ${field.max} characters.` : "Enter some text."}
        </span>
      )}
      <div className="flex flex-wrap gap-xs">
        <Button
          aria-expanded={panel === "ask"}
          onClick={() => setPanel(panel === "ask" ? undefined : "ask")}
          size="sm"
          type="button"
          variant="ghost"
        >
          <Sparkles />
          Ask AI
        </Button>
        <Button
          aria-expanded={panel === "format"}
          onClick={() => setPanel(panel === "format" ? undefined : "format")}
          size="sm"
          type="button"
          variant="ghost"
        >
          Format
        </Button>
        <Button onClick={() => suggest(cleanup(value))} size="sm" type="button" variant="ghost">
          Fix grammar
        </Button>
      </div>
      {panel === "format" && (
        <div className="grid grid-cols-2 gap-xs">
          {Object.entries(formats).map(([name, format]) => (
            <Button
              key={name}
              onClick={() => change(format(value))}
              size="sm"
              type="button"
              variant="outline"
            >
              {name}
            </Button>
          ))}
        </div>
      )}
      {panel === "ask" && (
        <div className="grid gap-s">
          <p className="text-xs text-muted-foreground">Local examples · No AI service connected</p>
          <div className="flex flex-wrap gap-xs">
            <Button
              onClick={() =>
                suggest(
                  value
                    .split(/[.!?·]/)[0]
                    .split(/\s+/)
                    .slice(0, 7)
                    .join(" ")
                    .trim(),
                )
              }
              size="sm"
              type="button"
              variant="outline"
            >
              Shorten
            </Button>
            <Button
              onClick={() =>
                suggest(`Discover ${value.trim().replace(/^./, (c) => c.toLowerCase())}`)
              }
              size="sm"
              type="button"
              variant="outline"
            >
              Make inviting
            </Button>
          </div>
        </div>
      )}
      {panel === "review" && (
        <div className="grid gap-s rounded-md bg-muted p-sm">
          <p className="text-xs text-muted-foreground">Local suggestion</p>
          {suggestion === value || !suggestion ? (
            <p className="text-sm">No change suggested.</p>
          ) : (
            <>
              <p className="text-sm whitespace-pre-wrap wrap-anywhere">{suggestion}</p>
              <Button onClick={() => change(suggestion)} size="sm" type="button" variant="outline">
                Use suggestion
              </Button>
            </>
          )}
        </div>
      )}
      <div className="flex items-center justify-between gap-xs">
        <span className="text-xs text-muted-foreground">Enter to apply · Esc to cancel</span>
        <div className="flex gap-xs">
          <Button
            aria-label="Cancel text"
            onClick={close}
            presentation="icon"
            size="sm"
            title="Cancel"
            type="button"
            variant="ghost"
          >
            <X />
          </Button>
          <Button
            aria-label="Apply text"
            disabled={invalid}
            presentation="icon"
            size="sm"
            title="Apply"
            type="submit"
          >
            <Check />
          </Button>
        </div>
      </div>
    </form>
  );
}

export function InlineText({
  field,
  picking,
  action,
}: {
  field: CopyField;
  picking?: Picking;
  action?: "primary" | "outline";
}) {
  const [open, setOpen] = useState(false);
  if (!picking) return <span className="whitespace-pre-line">{field.value}</span>;
  const trigger = {
    "aria-label": `Edit text ${field.value}`,
    className: action ? styles.inlineAction : styles.inlineText,
    onContextMenu: (e: React.MouseEvent) => {
      e.preventDefault();
      setOpen(true);
    },
  };
  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger asChild>
        {action ? (
          <Button {...trigger} variant={action}>
            {field.value}
            <Pencil aria-hidden="true" />
          </Button>
        ) : (
          <button type="button" {...trigger}>
            {field.value}
            <Pencil aria-hidden="true" />
          </button>
        )}
      </PopoverTrigger>
      <PopoverContent className={styles.textMenu} collisionPadding={12} title={field.label}>
        <TextMenu
          apply={(value) => {
            if (value !== field.value) picking.edit(field.command(value));
            setOpen(false);
          }}
          close={() => setOpen(false)}
          field={field}
        />
      </PopoverContent>
    </Popover>
  );
}
