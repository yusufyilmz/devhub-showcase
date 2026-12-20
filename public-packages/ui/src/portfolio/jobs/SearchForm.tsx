"use client";
import { useId, useState } from "react";

import { Button } from "../../actions/button";
import { Checkbox } from "../../forms/checkbox";
import { Input } from "../../forms/input";
import { Label } from "../../forms/label";
import { SelectField, SelectItem } from "../../forms/select";
import type { JobActions, Search } from "./types";

const textFields = {
  country: "Country code",
  currency: "Salary currency",
  excludedCompanies: "Excluded companies (comma separated)",
  excludedKeywords: "Excluded keywords (comma separated)",
  keywords: "Keywords",
  location: "City or region",
  preferredCompanies: "Preferred companies (comma separated)",
  title: "Job title",
} as const;

const options = {
  employment: ["full-time", "contract", "freelance"],
  experience: ["mid", "senior", "staff", "lead", "principal"],
  workplace: ["remote", "hybrid", "onsite"],
} as const;

const salaryFields = { maximum: "Maximum salary", minimum: "Minimum salary" } as const;
type SearchFormProps = { search?: Search; actions: JobActions; busy: boolean };

export function SearchForm({ search, actions, busy }: SearchFormProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const filters = search?.filters;
  return (
    <details onToggle={(event) => setOpen(event.currentTarget.open)} open={open}>
      <summary>
        {search
          ? `${search.name} · ${search.enabled ? "Enabled" : "Paused"}`
          : "Create a saved search"}
      </summary>
      <form
        className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-4"
        onSubmit={async (event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const saved = await actions.onSaveSearch(search?.id, form);
          if (saved) setOpen(false);
        }}
      >
        <Label>
          Search name
          <Input defaultValue={search?.name} maxLength={100} name="name" required />
        </Label>
        {Object.entries(textFields).map(([name, label]) => {
          const key = name as keyof typeof textFields;
          return (
            <Label key={name}>
              {label}
              <Input
                defaultValue={filters?.[key] ?? (name === "country" ? "gb" : "")}
                maxLength={name === "country" ? 2 : name === "currency" ? 3 : 120}
                name={name}
                required={name === "title" || name === "country"}
              />
            </Label>
          );
        })}
        {Object.entries(options).map(([name, values]) => (
          <SelectField
            defaultValue={filters?.[name as keyof typeof options]}
            emptyLabel="Any"
            key={name}
            label={name}
            labelClassName="capitalize"
            name={name}
          >
            {values.map((value) => (
              <SelectItem key={value} value={value}>
                {value}
              </SelectItem>
            ))}
          </SelectField>
        ))}
        {Object.entries(salaryFields).map(([name, label]) => (
          <Label key={name}>
            {label}
            <Input
              defaultValue={filters?.[name as keyof typeof salaryFields] ?? ""}
              max={100_000_000}
              min={0}
              name={name}
              type="number"
            />
          </Label>
        ))}
        <Label>
          Posted within (days, 0 for any date)
          <Input
            defaultValue={filters?.postedDays ?? 0}
            max={30}
            min={0}
            name="postedDays"
            type="number"
          />
        </Label>
        <SelectField defaultValue={String(search?.hours ?? 12)} label="Scan schedule" name="hours">
          {[3, 6, 12, 24].map((hours) => (
            <SelectItem key={hours} value={String(hours)}>
              Every {hours} hours
            </SelectItem>
          ))}
        </SelectField>
        <Label>
          Alert threshold (%)
          <Input
            defaultValue={search?.threshold ?? 85}
            max={100}
            min={0}
            name="threshold"
            required
            type="number"
          />
        </Label>
        <div className="flex flex-wrap items-center gap-2">
          <Checkbox
            defaultChecked={filters?.sponsorship}
            id={`${id}-sponsorship`}
            name="sponsorship"
          />
          <Label htmlFor={`${id}-sponsorship`}>Require visa sponsorship</Label>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Checkbox defaultChecked={search?.enabled} id={`${id}-enabled`} name="enabled" />
          <Label htmlFor={`${id}-enabled`}>
            Enable scheduled discovery and AI matching against my CV
          </Label>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button disabled={busy} type="submit">
            Save search
          </Button>
          {search && (
            <Button
              disabled={busy}
              onClick={() => actions.onDeleteSearch(search.id)}
              variant="outline"
            >
              Delete search
            </Button>
          )}
        </div>
      </form>
    </details>
  );
}
