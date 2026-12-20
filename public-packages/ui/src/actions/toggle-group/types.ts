import type { ComponentProps } from "react";

import type { ToggleGroup as Primitive } from "radix-ui";

import type { ToggleProps } from "../toggle";

export type ToggleGroupProps = ComponentProps<typeof Primitive.Root> &
  Pick<ToggleProps, "variant" | "size">;

export type ToggleGroupItemProps = ComponentProps<typeof Primitive.Item>;
