export const listItemStyles = {
  element1: "w-full text-left",
} as const;

export function listClassName(...values: unknown[]): string {
  return values
    .filter((value): value is string => typeof value === "string" && value.length > 0)
    .join(" ");
}

export function listItemClassName(className: string, onClick: (() => void) | undefined): string {
  return listClassName(
    "p-2 in-data-[list-density=compact]:p-0 marker:text-muted-foreground",
    onClick && "cursor-pointer transition duration-200",
    className,
  );
}
