import "./panel.css";

type PanelEdge = "top" | "right" | "bottom" | "left";

/** Shared framing for the exposed edge. Drawer and Sheet keep their own sizing and controllers. */
export const panelEdgeClasses: Record<PanelEdge, string> = {
  bottom:
    "inset-x-0 bottom-0 rounded-t-xl border-t [--panel-edge-angle:90deg] [--panel-wash-angle:0deg] [--panel-shadow:0_-8px_16px] [--panel-shadow-near:0_-5px_10px] [--panel-offset:0_100%]",
  left: "inset-y-0 left-0 rounded-r-xl border-r [--panel-edge-angle:0deg] [--panel-wash-angle:90deg] [--panel-shadow:8px_0_16px] [--panel-shadow-near:5px_0_10px] [--panel-offset:-100%_0]",
  right:
    "inset-y-0 right-0 rounded-l-xl border-l [--panel-edge-angle:0deg] [--panel-wash-angle:270deg] [--panel-shadow:-8px_0_16px] [--panel-shadow-near:-5px_0_10px] [--panel-offset:100%_0]",
  top: "inset-x-0 top-0 rounded-b-xl border-b [--panel-edge-angle:90deg] [--panel-wash-angle:180deg] [--panel-shadow:0_8px_16px] [--panel-shadow-near:0_5px_10px] [--panel-offset:0_-100%]",
};
