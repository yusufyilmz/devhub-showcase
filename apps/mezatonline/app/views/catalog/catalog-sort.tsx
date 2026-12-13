import { sorts } from "@shared/mezatonline-lib/services/catalog-discovery";

import type { Messages } from "@mezatonline/i18n";

import { Button } from "../../components/button";
import { Label } from "../../components/label";
import { SelectField, SelectOption } from "../../components/select-field";

export function CatalogSort({
  labels,
  selected,
}: {
  labels: Messages["catalog"];
  selected: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Label htmlFor="catalog-sort">{labels.sort}</Label>
      <SelectField
        className="w-fit"
        defaultValue={selected}
        form="catalog-filter-form"
        id="catalog-sort"
        name="sort"
      >
        {sorts.map((sort) => (
          <SelectOption key={sort} value={sort}>
            {labels.sorts[sort]}
          </SelectOption>
        ))}
      </SelectField>
      <Button form="catalog-filter-form" type="submit" variant="outline">
        {labels.sortApply}
      </Button>
    </div>
  );
}
