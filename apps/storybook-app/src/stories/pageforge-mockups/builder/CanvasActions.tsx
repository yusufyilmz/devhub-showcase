import styles from "./playground.module.css";

import { Button } from "@mydevstudio/ui/button";
import { EyeOff, Plus, Trash2 } from "@mydevstudio/ui/icons";

export const edges = {
  above: { axis: "rows", label: "Add row above", position: "before" },
  below: { axis: "rows", label: "Add row below", position: "after" },
  left: { axis: "columns", label: "Add column left", position: "before" },
  right: { axis: "columns", label: "Add column right", position: "after" },
} as const;

type Props = {
  add: (edge: keyof typeof edges) => void;
  rows: boolean;
  columns: boolean;
  hide?: () => void;
  remove?: () => void;
  page?: boolean;
};

export function CanvasActions({ add, rows, columns, hide, remove, page }: Props) {
  return (
    <fieldset
      aria-label="Selected item actions"
      className={styles.selectionActions}
      data-page={page}
      data-selection-actions=""
    >
      {(Object.keys(edges) as (keyof typeof edges)[]).map((edge) => {
        const { axis, label } = edges[edge];
        if (!(axis === "rows" ? rows : columns)) return null;
        return (
          <Button
            aria-label={label}
            className={styles.edgeAdd}
            data-edge={edge}
            key={edge}
            onClick={() => add(edge)}
            presentation="icon"
            size="sm"
            title={label}
          >
            <Plus aria-hidden="true" />
          </Button>
        );
      })}
      {(hide || remove) && (
        <div className={styles.itemTools}>
          {hide && (
            <Button
              aria-label="Hide selected item"
              onClick={hide}
              presentation="icon"
              size="sm"
              title="Hide in preview"
              variant="ghost"
            >
              <EyeOff aria-hidden="true" />
            </Button>
          )}
          {remove && (
            <Button
              aria-label="Delete selected item"
              onClick={remove}
              presentation="icon"
              size="sm"
              title="Delete selected item"
              variant="ghost"
            >
              <Trash2 aria-hidden="true" />
            </Button>
          )}
        </div>
      )}
    </fieldset>
  );
}
