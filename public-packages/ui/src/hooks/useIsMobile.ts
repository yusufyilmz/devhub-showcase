import { useMediaMatch } from "./useMediaMatch";

/** Whether the viewport is narrower than 768px. `false` on the server. */
export function useIsMobile() {
  return useMediaMatch("(max-width: 767px)");
}
