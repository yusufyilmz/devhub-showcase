"use client";

type WritingOptions = {
  field: "summary" | "projects" | "experiences";
  itemId?: string;
  tone: "professional" | "friendly" | "direct";
  length: "concise" | "standard" | "detailed";
};

import { SelectField, SelectItem } from "../../forms/select";
export type AssistantToolsProps = {
  disabled?: boolean;
  kind: "edit" | "writing" | "feedback";
  writing: WritingOptions;
  items: readonly { id: string; title: string }[];
  onKindChange: (kind: AssistantToolsProps["kind"]) => void;
  onFieldChange: (field: WritingOptions["field"]) => void;
  onItemChange: (itemId: string) => void;
  onToneChange: (tone: WritingOptions["tone"]) => void;
  onLengthChange: (length: WritingOptions["length"]) => void;
};

export function AssistantTools({
  disabled,
  kind,
  writing,
  items,
  onKindChange,
  onFieldChange,
  onItemChange,
  onToneChange,
  onLengthChange,
}: AssistantToolsProps) {
  return (
    <fieldset
      className="grid min-w-0 gap-s rounded-xl border bg-card p-md text-card-foreground sm:grid-cols-2"
      disabled={disabled}
    >
      <legend className="px-xs text-base font-semibold">Assistant task</legend>
      <SelectField
        label="What do you want help with?"
        onValueChange={(value) => onKindChange(value as AssistantToolsProps["kind"])}
        value={kind}
      >
        <SelectItem value="edit">General editing</SelectItem>
        <SelectItem value="writing">Improve selected writing</SelectItem>
        <SelectItem value="feedback">Review portfolio quality</SelectItem>
      </SelectField>
      {kind === "writing" && (
        <>
          <SelectField
            label="Source field"
            onValueChange={(field) => onFieldChange(field as WritingOptions["field"])}
            value={writing.field}
          >
            <SelectItem value="summary">Summary</SelectItem>
            <SelectItem value="projects">Project description</SelectItem>
            <SelectItem value="experiences">Experience bullets</SelectItem>
          </SelectField>
          {writing.field !== "summary" && (
            <SelectField
              emptyLabel="Select an item"
              label="Source item"
              onValueChange={(itemId) => onItemChange(itemId)}
              value={writing.itemId ?? ""}
            >
              {items.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.title}
                </SelectItem>
              ))}
            </SelectField>
          )}
          <SelectField
            label="Writing tone"
            onValueChange={(tone) => onToneChange(tone as WritingOptions["tone"])}
            value={writing.tone}
          >
            <SelectItem value="professional">Professional</SelectItem>
            <SelectItem value="friendly">Friendly</SelectItem>
            <SelectItem value="direct">Direct</SelectItem>
          </SelectField>
          <SelectField
            label="Writing length"
            onValueChange={(length) => onLengthChange(length as WritingOptions["length"])}
            value={writing.length}
          >
            <SelectItem value="concise">Concise</SelectItem>
            <SelectItem value="standard">Standard</SelectItem>
            <SelectItem value="detailed">Detailed</SelectItem>
          </SelectField>
          <p>
            Only the selected source text is sent for rewriting. Verify that the alternative
            preserves every fact before accepting.
          </p>
        </>
      )}
      {kind === "feedback" && (
        <p>
          Assess supplied content by section. Missing facts become recommendations requiring your
          input, never invented achievements. Analysis does not change your draft.
        </p>
      )}
    </fieldset>
  );
}
