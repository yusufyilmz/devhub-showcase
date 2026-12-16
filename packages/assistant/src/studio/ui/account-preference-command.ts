/** Route explicit commands to the server for review, never straight to the theme store. */
export function isWorkspaceCommand(message: string) {
  return /^(?:(?:set (?:theme|(?:interface )?language|(?:companion|brand) color)|switch to (?:dark|light|system))|(?:enable|disable|hide|show|move|resize) companion|(?:add|create|rename|update|delete|remove) (?:page|section))\b/i.test(
    message.trim(),
  );
}
