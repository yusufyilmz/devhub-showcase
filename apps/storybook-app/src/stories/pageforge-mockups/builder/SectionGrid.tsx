import styles from "./playground.module.css";

import type { ReactNode } from "react";

import type { PageForgeLayoutAxis, PageForgeLayoutCell } from "@internal/types/page";

export function SectionGrid({
  axis,
  cells,
  flow = false,
  renderCell,
  renderDivider,
  hidden,
  showHidden,
  heightShare = 1,
}: {
  axis: PageForgeLayoutAxis;
  cells: PageForgeLayoutCell[];
  flow?: boolean;
  hidden?: string[];
  showHidden?: (id: string) => void;
  renderCell: (cell: PageForgeLayoutCell) => ReactNode;
  renderDivider?: (
    axis: PageForgeLayoutAxis,
    cell: PageForgeLayoutCell,
    next: PageForgeLayoutCell,
    index: number,
  ) => ReactNode;
  heightShare?: number;
}) {
  const rows = axis === "rows";
  const total = cells.reduce((sum, c) => sum + c.weight, 0);
  const tracks = cells.map((c) => `minmax(0,${(c.weight / total) * 100}fr)`).join(" ");
  return (
    <div
      className={styles.grid}
      data-axis={axis}
      style={
        rows ? { gridTemplateRows: flow ? undefined : tracks } : { gridTemplateColumns: tracks }
      }
    >
      {cells.map((cell, index) => {
        const next = cells[index + 1];
        const height = rows ? (heightShare * cell.weight) / total : heightShare;
        return (
          <div
            className={styles.slot}
            key={cell.id}
            style={
              flow && rows ? { minHeight: `calc(var(--sheet-height) * ${height})` } : undefined
            }
          >
            {hidden?.includes(cell.id) ? (
              <div className={styles.hiddenCell}>
                {showHidden ? (
                  <button className="underline" onClick={() => showHidden(cell.id)} type="button">
                    Show hidden item
                  </button>
                ) : (
                  "Hidden in preview"
                )}
              </div>
            ) : cell.split ? (
              <SectionGrid
                {...cell.split}
                flow={flow}
                heightShare={height}
                hidden={hidden}
                renderCell={renderCell}
                renderDivider={renderDivider}
                showHidden={showHidden}
              />
            ) : (
              renderCell(cell)
            )}
            {next && renderDivider?.(axis, cell, next, index)}
          </div>
        );
      })}
    </div>
  );
}
