import { studioHomeGuide, studioPublicGuide } from "./guides";
import { AgentCompanion } from "./index";

export function StudioCompanion({
  signedIn = false,
  onLoginPage = false,
  autoTips,
  defaultSide,
}: {
  signedIn?: boolean;
  onLoginPage?: boolean;
  /** Show feature tips on its own; pages with dense content turn this off. */
  autoTips?: boolean;
  /** Resting side for the floating companion until the visitor moves it. */
  defaultSide?: "left" | "right";
}) {
  return (
    <AgentCompanion
      agent="studio"
      autoTips={autoTips}
      defaultSide={defaultSide}
      guide={signedIn ? studioHomeGuide : studioPublicGuide}
      href={signedIn ? "/studio/chat" : onLoginPage ? "/#features" : "/login"}
      label={
        signedIn
          ? "Open Studio assistant"
          : onLoginPage
            ? "Explore Studio features"
            : "Sign in to use Studio assistant"
      }
    />
  );
}
