import { SegmentedControl } from "@mydevstudio/ui/segmented-control";

export function Choices<T extends string>({
  name,
  options,
  value,
  choose,
}: {
  name: string;
  options: readonly T[];
  value: string;
  choose: (value: T) => void;
}) {
  return (
    <div className="grid gap-xs">
      <span className="text-xs font-medium">{name}</span>
      <SegmentedControl
        aria-label={name}
        onValueChange={(v) => {
          const pick = options.find((option) => option === v);
          if (pick) choose(pick);
        }}
        options={options.map((option) => ({
          label: option[0].toUpperCase() + option.slice(1),
          value: option,
        }))}
        value={value}
      />
    </div>
  );
}
