import type { ReactNode } from "react";

const figmaFile = "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio";
export const repository = "https://github.com/yusufyilmz/devhub-showcase";
export const figmaNode = (id: string) => `${figmaFile}?node-id=${id}`;

export const foundations = [
  {
    description: "Primitive ramps and semantic roles.",
    id: "colors",
    label: "Colors",
    node: "2615-1399",
  },
  {
    description: "Spacing, shape, borders, and responsive widths.",
    id: "geometry",
    label: "Geometry",
    node: "2615-1400",
  },
  {
    description: "Elevation, blur, opacity, and gradients.",
    id: "visual-effects",
    label: "Visual effects",
    node: "2615-1401",
  },
  {
    description: "Timing, easing, and reduced motion.",
    id: "motion",
    label: "Motion",
    node: "2615-1402",
  },
  {
    description: "Brand palettes, light and dark modes, and preview scopes.",
    id: "themes",
    label: "Themes",
    node: "2615-1403",
  },
] as const;

export function StoryLink({ id, children }: { id: string; children: ReactNode }) {
  return (
    <a
      className="font-medium text-primary underline underline-offset-4"
      href={`./?path=/story/${id}`}
      target="_parent"
    >
      {children}
    </a>
  );
}

export function GuidePage({
  title,
  description,
  children,
  figma,
}: {
  title: string;
  description: string;
  children: ReactNode;
  figma?: string;
}) {
  return (
    <main className="mx-auto grid max-w-5xl min-w-0 gap-2xl py-lg">
      <header className="grid gap-md border-b pb-lg">
        <h1 className="text-display-sm font-semibold tracking-tight">{title}</h1>
        <p className="max-w-prose text-lg text-muted-foreground">{description}</p>
        {figma && (
          <a
            className="w-fit text-sm font-medium text-primary underline underline-offset-4"
            href={figmaNode(figma)}
          >
            View in Figma
          </a>
        )}
      </header>
      {children}
    </main>
  );
}
