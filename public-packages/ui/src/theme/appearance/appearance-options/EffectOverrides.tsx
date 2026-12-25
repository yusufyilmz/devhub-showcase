"use client";

import "./appearance-options.css";

import { animate } from "framer-motion";

import { Button } from "../../../actions/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../collections/accordion";
import { useAppearanceText } from "../../providers/labels/appearance-config-context";
import {
  appearanceLabel,
  type EffectVariable,
  effectOptions,
  isAppearanceValue,
} from "../../variables";
import type { ControlledAppearanceOptionsProps } from "./ControlledAppearanceOptions";
import { matchingEffects } from "./search";

type EffectRecipe = Record<`data-${string}`, string>;

/** The shared recipe attribute each effect override previews, so the chip reads the real theme values. */
export function effectRecipe(key: string): EffectRecipe | undefined {
  if (key.startsWith("effect-glow-")) return { "data-elevation": "glow" };
  if (key.startsWith("effect-ambient-shadow-")) return { "data-elevation": "ambient" };
  if (key === "effect-frosted-opacity" || key === "effect-frosted-blur")
    return { "data-material": "frosted" };
  if (key === "effect-translucent-opacity") return { "data-material": "translucent" };
  if (key.startsWith("effect-glass-")) return { "data-material": "glass" };
  if (key.startsWith("effect-gradient-")) return { "data-fill": "gradient" };
  if (key === "effect-border-width") return { "data-border-effect": "gradient" };
  if (key.startsWith("effect-beam-")) return { "data-border-effect": "beam" };
  if (key === "effect-shine-opacity") return { "data-border-effect": "shine" };
  if (key === "effect-pattern-size") return { "data-background-effect": "grid" };
  if (key.startsWith("effect-mask-")) return { "data-mask": "feathered" };
  return undefined;
}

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

function playSpring(button: HTMLButtonElement) {
  const target = button.querySelector<HTMLElement>('[data-slot="effect-spring-target"]');
  if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const styles = getComputedStyle(target);
  if (Number(styles.getPropertyValue("--effect-allow-motion")) !== 1) return;

  const stiffness = Number(styles.getPropertyValue("--effect-spring-stiffness"));
  const damping = Number(styles.getPropertyValue("--effect-spring-damping"));
  const mass = Number(styles.getPropertyValue("--effect-spring-mass"));
  const distance = Number(styles.getPropertyValue("--effect-distance-multiplier"));
  if (!(stiffness > 0 && damping > 0 && mass > 0 && distance > 0)) return;

  animate(
    target,
    { x: [-target.offsetWidth * distance, 0] },
    { damping, mass, stiffness, type: "spring" },
  );
}

function EffectPreview({ effect, value }: { effect: EffectVariable; value?: string }) {
  return (
    <span
      aria-hidden="true"
      className="v2-effect-preview"
      {...{ [`data-${effect}`]: value }}
      data-kind={effect}
      data-value={value}
      style={value === undefined ? undefined : { [`--${effect}`]: value }}
    >
      {effect === "effect-motion-stagger" ? (
        <span
          className="v2-effect-stagger motion-safe:group-hover/effect:motion-stagger motion-safe:group-focus-visible/effect:motion-stagger"
          data-slot="effect-stagger-preview"
        >
          <i />
          <i />
          <i />
        </span>
      ) : (
        <i
          data-slot={effect.startsWith("effect-spring-") ? "effect-spring-target" : undefined}
          {...effectRecipe(effect)}
        />
      )}
    </span>
  );
}

/**
 * One tile per value, each drawing that value on a small chip. Controls mount only for expanded
 * groups. A missing value follows the surrounding preset (the "Default" tile).
 */
export function EffectOverrides({
  values,
  renderField,
  overrides = values,
  groups = matchingEffects(""),
  searching,
  onValueChange,
}: Pick<ControlledAppearanceOptionsProps, "values" | "onValueChange" | "renderField"> & {
  overrides?: ControlledAppearanceOptionsProps["values"];
  groups?: ReturnType<typeof matchingEffects>;
  searching?: boolean;
}) {
  const text = useAppearanceText();
  const valueName = (key: EffectVariable, value?: string) => {
    if (value === undefined) return text.defaultOption;
    const english = choiceLabel(key, value);
    return text.name(value, key, text.name(english, undefined, english));
  };
  const intensity = values["effect-intensity"];
  const allowMotion = values["effect-allow-motion"];
  return (
    <Accordion
      className="@container"
      data-effect-allow-motion={
        isAppearanceValue("effect-allow-motion", allowMotion) ? allowMotion : undefined
      }
      data-effect-intensity={
        isAppearanceValue("effect-intensity", intensity) ? intensity : undefined
      }
      defaultValue={searching ? groups.map(({ group }) => group) : undefined}
      type="multiple"
    >
      {groups.map(({ group, keys }) => {
        const count = keys.filter((key) => overrides[key] !== undefined).length;
        return (
          <AccordionItem key={group} value={group}>
            <AccordionTrigger>
              <span className="grow">{text.name(group)}</span>
              {count > 0 && (
                <span className="text-muted-foreground text-xs">
                  {text.selected.replace("{count}", `${count}`)}
                </span>
              )}
            </AccordionTrigger>
            <AccordionContent className="grid gap-md">
              {keys.map((key) => {
                const label = text.name(
                  key,
                  undefined,
                  appearanceLabel(key.slice("effect-".length)),
                );
                const tiles: (string | undefined)[] = [undefined, ...effectOptions[key]];
                const control = (
                  <fieldset className="appearance-group" key={key}>
                    <legend>{label}</legend>
                    <div className="v2-effect-tiles">
                      {tiles.map((value) => (
                        <Button
                          aria-label={`${label}: ${valueName(key, value)}`}
                          aria-pressed={values[key] === value}
                          className="group/effect appearance-choice v2-effect-field"
                          key={value ?? "default"}
                          onClick={(event) => {
                            if (key.startsWith("effect-spring-")) playSpring(event.currentTarget);
                            if (value === undefined) onValueChange(key, undefined);
                            else if (isAppearanceValue(key, value)) onValueChange(key, value);
                          }}
                          onFocus={(event) => {
                            if (event.currentTarget.matches(":focus-visible")) {
                              playSpring(event.currentTarget);
                            }
                          }}
                          onPointerEnter={(event) => {
                            if (event.pointerType === "mouse") playSpring(event.currentTarget);
                          }}
                          type="button"
                          variant="unstyled"
                        >
                          <EffectPreview effect={key} value={value} />
                          <span className="appearance-label">{valueName(key, value)}</span>
                        </Button>
                      ))}
                    </div>
                  </fieldset>
                );
                return renderField ? renderField(key, label, control) : control;
              })}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
