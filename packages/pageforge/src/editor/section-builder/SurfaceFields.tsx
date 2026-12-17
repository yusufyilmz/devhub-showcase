import { z } from "zod";

import { useMessages } from "@shared/i18n/react";
import {
  pageForgeSectionBackgroundSchema as background,
  pageForgeSectionCardSchema as card,
} from "@shared/types/page";
import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";

import { Choice } from "./ContentControls";

type Values = Record<string, unknown>;
type Options<S extends z.ZodObject> = { value?: z.output<S>; write: (value?: z.output<S>) => void };
type Props =
  | ({ kind: "background" } & Options<typeof background>)
  | ({ kind: "card" } & Options<typeof card>);

function fields(value: unknown): Values {
  return typeof value === "object" && value !== null ? { ...value } : {};
}

type ControlProps = {
  option: unknown;
  current: unknown;
  label: string;
  change: (next: unknown) => void;
  optional: boolean;
};
function Control(props: ControlProps) {
  const { option, current, label, change } = props;
  const t = useMessages().studio.sectionTools;
  if (option instanceof z.ZodBoolean)
    return (
      <Choice
        choices={[t.on, t.off]}
        empty={t.default}
        label={label}
        value={current === undefined ? "" : current ? t.on : t.off}
        write={(v) => change(v ? v === t.on : undefined)}
      />
    );
  if (option instanceof z.ZodNumber)
    return (
      <label className="grid gap-xs text-sm">
        {label}
        <Input
          max={option.maxValue ?? undefined}
          min={option.minValue ?? undefined}
          onChange={(event) =>
            change(event.target.value === "" ? undefined : event.target.valueAsNumber)
          }
          placeholder={t.default}
          step={option.isInt ? 1 : "any"}
          type="number"
          value={typeof current === "number" ? current : ""}
        />
      </label>
    );

  if (option instanceof z.ZodObject) return <Nested {...props} shape={option.shape} />;
  return <Preset {...props} />;
}

function Preset({ option, current, label, change, optional }: ControlProps) {
  const t = useMessages().studio.sectionTools;
  const [preset, tuning] = option instanceof z.ZodUnion ? option.options : [option, undefined];
  if (preset instanceof z.ZodEnum) {
    const custom = typeof current === "object" && tuning instanceof z.ZodObject;
    return (
      <div className="grid gap-xs">
        <Choice
          choices={tuning ? [...preset.options.map(String), t.custom] : preset.options.map(String)}
          empty={optional ? t.default : undefined}
          label={label}
          value={typeof current === "string" ? current : custom ? t.custom : undefined}
          write={(v) => change(v === t.custom ? {} : v || undefined)}
        />
        {custom && (
          <fieldset className="grid min-w-0 rounded-md border p-sm">
            <legend>{label}</legend>
            <Controls shape={tuning.shape} value={fields(current)} write={change} />
          </fieldset>
        )}
      </div>
    );
  }

  return null;
}

function Nested({ shape, label, change, current }: ControlProps & { shape: z.ZodRawShape }) {
  const { sectionProperties: labels, sectionTools: t } = useMessages().studio;
  const { type, ...rest } = shape;
  return (
    <details>
      <summary>{label}</summary>
      {type instanceof z.ZodEnum && (
        <Choice
          choices={type.options.map(String)}
          empty={t.default}
          label={labels.type}
          value={fields(current).type as string | undefined}
          write={(v) => change(v ? { ...fields(current), type: v } : undefined)}
        />
      )}
      {(!type || current !== undefined) && (
        <Controls
          shape={rest}
          value={fields(current)}
          write={(next) => change(Object.keys(next).length ? next : undefined)}
        />
      )}
    </details>
  );
}

// Enumerate only the closed presentation schemas. Each reset removes a local override.
function Controls({
  shape,
  value,
  write,
}: {
  shape: z.ZodRawShape;
  value: Values;
  write: (value: Values) => void;
}) {
  const { sectionProperties: labels } = useMessages().studio;
  return (
    <div className="grid min-w-0 gap-sm">
      {Object.entries(shape).map(([key, field]) => {
        const option = field instanceof z.ZodOptional ? field.unwrap() : field;
        const label = labels[key as keyof typeof labels];
        const current = value[key];
        function change(next: unknown) {
          const updated = { ...value };
          if (next === undefined) Reflect.deleteProperty(updated, key);
          else {
            updated[key] = next;
            if (key === "gradient") Reflect.deleteProperty(updated, "customGradient");
            if (key === "customGradient") Reflect.deleteProperty(updated, "gradient");
          }
          write(updated);
        }
        return (
          <Control
            change={change}
            current={current}
            key={key}
            label={label}
            option={option}
            optional={field instanceof z.ZodOptional}
          />
        );
      })}
    </div>
  );
}

export function SurfaceFields(props: Props) {
  const t = useMessages().studio.sectionTools;
  const schema = props.kind === "card" ? card : background;
  return (
    <details>
      <summary>{t[props.kind]}</summary>
      <Controls
        shape={schema.shape}
        value={fields(props.value)}
        write={(next) => {
          if (!Object.keys(next).length) props.write(undefined);
          else if (props.kind === "card") props.write(next as z.output<typeof card>);
          else props.write(next as z.output<typeof background>);
        }}
      />
      {!schema.safeParse(props.value ?? {}).success && <p role="alert">{t.failed}</p>}
      <Button
        className="mt-sm w-full"
        disabled={!props.value}
        onClick={() => props.write(undefined)}
        variant="outline"
      >
        {t.reset} {t[props.kind]}
      </Button>
    </details>
  );
}
