"use client";
import { useId } from "react";

import { Button } from "../../actions/button";
import { Input as LibraryInput } from "../../forms/input";
import { Label as LibraryLabel } from "../../forms/label";
import { SelectField, SelectItem } from "../../forms/select";
import type { CreatePortfolioFormProps } from "./types";

export function CreatePortfolioForm<Id extends string>({
  options,
  name,
  email,
  username,
  layout,
  onLayoutChange,
  onUsernameChange,
  onNameChange,
  onEmailChange,
  onImport,
  onClearImport,
  onSubmit,
  importedName,
  busy,
  error,
}: CreatePortfolioFormProps<Id>) {
  const layoutId = useId();
  return (
    <section className="editor-card mb-[18px] rounded-[14px] border border-border bg-card p-7 max-[767px]:p-[18px]">
      <h2>Create a temporary portfolio</h2>
      <p>
        Create a private portfolio without a separate login. You manage it until it is transferred
        to a confirmed account.
      </p>
      <form onSubmit={onSubmit}>
        <fieldset
          className="mt-6 grid min-w-0 gap-4 border-0 p-0 [&_input]:max-w-full "
          disabled={busy}
        >
          <legend className="sr-only">New managed portfolio</legend>
          <LibraryLabel className="editor-field flex min-w-0 flex-col gap-[9px] text-xs text-muted-foreground [&_small]:text-[10px] [&_small]:leading-normal [&_small]:opacity-80">
            Import portfolio JSON
            <LibraryInput
              accept=".json,application/json"
              onChange={(event) => onImport(event.target.files?.[0])}
              type="file"
            />
          </LibraryLabel>
          {importedName !== undefined && (
            <p role="status">
              Imported {importedName}. Existing project images and links will be preserved.
            </p>
          )}
          <LibraryLabel className="editor-field flex min-w-0 flex-col gap-[9px] text-xs text-muted-foreground [&_small]:text-[10px] [&_small]:leading-normal [&_small]:opacity-80">
            Name
            <LibraryInput
              maxLength={200}
              onChange={(event) => onNameChange(event.target.value)}
              required
              value={name}
            />
          </LibraryLabel>
          <LibraryLabel className="editor-field flex min-w-0 flex-col gap-[9px] text-xs text-muted-foreground [&_small]:text-[10px] [&_small]:leading-normal [&_small]:opacity-80">
            Username
            <LibraryInput
              maxLength={50}
              minLength={3}
              onChange={(event) => onUsernameChange(event.target.value)}
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              required
              value={username}
            />
          </LibraryLabel>
          <LibraryLabel className="editor-field flex min-w-0 flex-col gap-[9px] text-xs text-muted-foreground [&_small]:text-[10px] [&_small]:leading-normal [&_small]:opacity-80">
            Contact email
            <LibraryInput
              onChange={(event) => onEmailChange(event.target.value)}
              type="email"
              value={email}
            />
          </LibraryLabel>
          <div className="editor-field flex min-w-0 flex-col gap-[9px] text-xs text-muted-foreground">
            <LibraryLabel htmlFor={layoutId}>Portfolio layout</LibraryLabel>
            <SelectField
              className="w-full"
              disabled={busy}
              id={layoutId}
              onValueChange={(value) => {
                const option = options.find((item) => item.id === value);
                if (option) onLayoutChange(option.id);
              }}
              value={layout}
            >
              {options.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectField>
          </div>
          <p>
            New portfolios are private. A missing email uses pending@example.com until you replace
            it. Review imported contact details before publishing.
          </p>
          <Button type="submit">{busy ? "Creating…" : "Create private portfolio"}</Button>
          {importedName !== undefined && (
            <Button onClick={onClearImport} type="button" variant="subtle">
              Clear imported content
            </Button>
          )}
        </fieldset>
        {error && (
          <p
            className="editor-alert mb-6 rounded-[10px] border border-border px-5 py-4 text-xs leading-[1.8] whitespace-pre-line text-destructive-text [&_button]:mt-2.5 [&_button]:underline"
            role="alert"
          >
            {error}
          </p>
        )}
      </form>
    </section>
  );
}
