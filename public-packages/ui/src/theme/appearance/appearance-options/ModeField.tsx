"use client";

import "./appearance-options.css";

import { Button } from "../../../actions/button";
import { useAppearanceText } from "../../providers/labels/appearance-config-context";
import { type AppearanceMode, appearanceOptions } from "../../variables";

/** Light, dark or follow the device. */
export function ModeField({
  mode = "system",
  onModeChange,
  systemModeLabel,
}: {
  mode?: AppearanceMode;
  onModeChange: (mode: AppearanceMode) => void;
  systemModeLabel?: string;
}) {
  const text = useAppearanceText();
  const nameOf = (value: AppearanceMode) =>
    (value === "system" && systemModeLabel) || text.name(value, "mode", value);
  return (
    <fieldset className="appearance-group">
      <legend>{text.colorMode}</legend>
      <div className="appearance-options">
        {appearanceOptions.mode.map((value) => (
          <Button
            aria-label={`${text.mode}: ${nameOf(value)}`}
            aria-pressed={mode === value}
            className="appearance-choice"
            key={value}
            onClick={() => onModeChange(value)}
            type="button"
            variant="unstyled"
          >
            <span
              aria-hidden="true"
              className="appearance-sample"
              data-kind="mode"
              data-value={value}
            >
              <i />
              <i />
              <i />
            </span>
            <span>{nameOf(value)}</span>
          </Button>
        ))}
      </div>
    </fieldset>
  );
}
