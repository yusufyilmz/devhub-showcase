"use client";

import "./appearance-options.css";

import { type LucideIcon, RotateCcw } from "lucide-react";

import { Button } from "../../../actions/button";
import { SearchBar } from "../../../navigation/search-bar";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../../overlays/tooltip";
import { useAppearanceText } from "../../providers/labels/appearance-config-context";
import { type CategoryTab, categoryName } from "./categories";

/** Search, reset and, when the panel is tabbed, the category tabs. */
export function AppearanceToolbar({
  search,
  onSearch,
  onReset,
  tabs,
  selected,
  onSelect,
  builder,
  categoryLabel,
}: {
  search: string;
  onSearch: (search: string) => void;
  onReset?: () => void;
  /** Leave out when the categories scroll instead. */
  tabs?: readonly (readonly [CategoryTab, LucideIcon])[];
  selected?: CategoryTab;
  onSelect: (tab: CategoryTab) => void;
  builder: boolean;
  categoryLabel: string;
}) {
  const text = useAppearanceText();
  return (
    <div className="appearance-tools">
      <div className="flex min-w-0 items-center gap-s">
        <SearchBar
          aria-label={text.search}
          clearLabel={text.clearSearch}
          inputClassName="rounded-md bg-transparent shadow-sm"
          onChange={(event) => onSearch(event.currentTarget.value)}
          onClear={() => onSearch("")}
          placeholder={text.searchPlaceholder}
          value={search}
        />
        {onReset && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                aria-label={text.reset}
                onClick={onReset}
                presentation="icon"
                type="button"
                variant="ghost"
              >
                <RotateCcw aria-hidden />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{text.reset}</TooltipContent>
          </Tooltip>
        )}
      </div>
      {tabs && (
        <fieldset
          aria-label={categoryLabel}
          className="appearance-categories"
          data-slot="appearance-categories"
        >
          {tabs.map(([label, Icon]) => (
            <Button
              aria-pressed={selected === label}
              key={label}
              onClick={() => onSelect(label)}
              type="button"
              variant="unstyled"
            >
              <Icon aria-hidden="true" size={15} />
              {categoryName(label, builder, text)}
            </Button>
          ))}
        </fieldset>
      )}
    </div>
  );
}
