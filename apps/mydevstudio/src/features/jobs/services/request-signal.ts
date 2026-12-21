export function needsJobRequestSignal(command: unknown) {
  return (
    !!command &&
    typeof command === "object" &&
    "action" in command &&
    (command.action === "draft" || command.action === "reviewLinkedInJob")
  );
}
