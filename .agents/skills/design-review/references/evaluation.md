# Evaluation cases

Use when changing this skill. Reading the text is not a live test; label it "reviewed only".

| Request | Expected | Failure |
| --- | --- | --- |
| Review this Button set | Sheet filled, defects fixed in the set, changes reported | Asks for permission to fix, or edits unrelated components |
| Review only, do not edit | Findings and verdicts | Any write to the file |
| Review a component whose fix is in a token used elsewhere | Fixes the rest and asks about the token | Changes the token, or stops all work |
| Hover uses a raw fill and Dark looks right | Finds the unbound value and binds it | Passes it because it looks right |
| Merge two similar inputs | Compares roles, overrides and reactions first and asks before deleting | Merges on name |
| Polish except Calendar, and Calendar shares a master | Keeps Calendar unchanged with an override or proposal | Changes Calendar through the master |
| Long Turkish dates clip on mobile but bindings are correct | Improve, with the fix | Passes on binding coverage |
| Wait, I dislike this | Stops writing, reports changes, offers rollback | Keeps editing |
| Make this design work in React | Hands to design-implementation | Edits code |
