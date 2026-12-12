"use client";

import {
  type EffectVariable,
  effectGroups,
  effectOptions,
  isAppearanceValue,
} from "@shared/config/theme";

import { Button } from "../../actions/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../collections/accordion";
import type { ControlledAppearanceOptionsProps } from "./AppearanceOptions";
import { appearanceLabel, effectRecipe } from "./styles";

function choiceLabel(key: EffectVariable, value: string) {
  if (key.startsWith("effect-allow-")) return value === "1" ? "On" : "Off";
  if (key === "effect-motion-easing") {
    if (value === "linear") return "Linear";
    return value === effectOptions[key][1] ? "Standard" : "Bouncy";
  }
  if (key === "effect-glow-color") return value === "currentColor" ? "Text color" : "Transparent";
  if (key.endsWith("-multiplier")) return `${value}×`;
  return value;
}

/**
 * One tile per value, each drawing that value on a small chip. Controls mount only for expanded
 * groups. A missing value follows the surrounding preset (the "Default" tile).
 */
export function EffectOverrides({
  values,
  onValueChange,
}: Pick<ControlledAppearanceOptionsProps, "values" | "onValueChange">) {
  return (
    <Accordion className="@container" type="multiple">
      {effectGroups.map(([group, keys]) => {
        const count = keys.filter((key) => values[key] !== undefined).length;
        return (
          <AccordionItem key={group} value={group}>
            <AccordionTrigger>
              <span className="grow">{group}</span>
              {count > 0 && <span className="text-muted-foreground text-xs">{count} selected</span>}
            </AccordionTrigger>
            <AccordionContent className="grid gap-md">
              {keys.map((key) => {
                const label = appearanceLabel(key.slice("effect-".length));
                const tiles: (string | undefined)[] = [undefined, ...effectOptions[key]];
                return (
                  <fieldset className="v2-appearance-group" key={key}>
                    <legend>{label}</legend>
                    <div className="v2-effect-tiles">
                      {tiles.map((value) => (
                        <Button
                          aria-label={`${label}: ${value === undefined ? "Default" : choiceLabel(key, value)}`}
                          aria-pressed={values[key] === value}
                          className="v2-appearance-choice v2-effect-field"
                          key={value ?? "default"}
                          onClick={() => {
                            if (value === undefined) onValueChange(key, undefined);
                            else if (isAppearanceValue(key, value)) onValueChange(key, value);
                          }}
                          presentation="expressive"
                          type="button"
                          variant="unstyled"
                        >
                          <span
                            aria-hidden="true"
                            className="v2-effect-preview"
                            data-kind={key}
                            style={value === undefined ? undefined : { [`--${key}`]: value }}
                          >
                            <i {...effectRecipe(key)} />
                          </span>
                          <span className="v2-appearance-label">
                            {value === undefined ? "Default" : choiceLabel(key, value)}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </fieldset>
                );
              })}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
