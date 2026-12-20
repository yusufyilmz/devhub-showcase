import type { ComponentProps, ReactNode, RefObject } from "react";

export type ScrollProcessStep = {
  /** Stable identifier, used for keys and to keep the selected step across reorders. */
  id: string;
  /** Short step name, shown in the orbit and as the step heading. */
  title: string;
  /** Optional marker in the sidebar navigator. */
  icon?: ReactNode;
  /** Supporting copy for the step. */
  description?: ReactNode;
  /** Optional media for the step, such as a product preview. The host reserves its frame. */
  media?: ReactNode;
};

export type ScrollProcessProps = Omit<ComponentProps<"div">, "children"> & {
  /** Continuous orbit pins only the wheel. The sidebar lists all titles beside the steps. */
  variant?: "orbit" | "continuous-orbit" | "sidebar";
  /** Override the viewport threshold when the host supplies a compact orbit layout. */
  pinnedQuery?: string;
  steps: ScrollProcessStep[];
  /** Accessible name for the process. Also names the step navigator. */
  label: string;
  /** Controlled selected step, counted from 0. Leave it out to let the component manage it. */
  step?: number;
  /** Initial selected step when uncontrolled, counted from 0. */
  defaultStep?: number;
  /** Called when the selected step changes, from a press or from scrolling. */
  onStepChange?: (index: number) => void;
  /**
   * Scrolling element that contains the process. Defaults to the window. It must be positioned
   * (for example `relative`), or scroll progress is measured from the wrong place.
   */
  container?: RefObject<HTMLElement | null>;
  /** Wording for the step count. `step` is counted from 1. */
  getStepLabel?: (step: number, count: number) => string;
};
