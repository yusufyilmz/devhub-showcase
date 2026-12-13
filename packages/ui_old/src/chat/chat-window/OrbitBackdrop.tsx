import { OrbitArtwork } from "../../layout/background/OrbitArtwork";
import { chatWindowStyles } from "./styles";

/** Tilted orbit rings and a dot grid behind the chat intro, drawn in the theme's accent. */
export function OrbitBackdrop() {
  return (
    <div aria-hidden="true" className={chatWindowStyles.backdrop} data-chat-backdrop="">
      <OrbitArtwork className={chatWindowStyles.orbits} />
    </div>
  );
}
