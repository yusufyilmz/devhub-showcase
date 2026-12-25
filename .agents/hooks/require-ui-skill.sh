#!/bin/sh
# PreToolUse(Read|Bash|Edit|Write|MultiEdit|Skill): block UI edits until the matching skill is open.
# A page file needs developing-page. Other UI files need repo-ui, using-mystudio-ui or design-implementation.
# Opening a skill means calling the Skill tool or reading its SKILL.md. Each session and subagent opens its own.
# Shell edits are found by pattern, so an unusual command can pass. Without jq or perl the hook allows everything.
command -v jq >/dev/null 2>&1 && command -v perl >/dev/null 2>&1 || exit 0

input=$(cat)
field() { printf '%s' "$input" | jq -r "$1 // empty"; }
tool=$(field .tool_name)
id=$(field '(.session_id // "none") + "-" + (.agent_id // "main")' | tr -cd 'A-Za-z0-9-')
marker="${TMPDIR:-/tmp}/require-ui-skill-$id"

is_open() {
  for name in "$@"; do [ -f "$marker-$name" ] && return 0; done
  return 1
}

deny() {
  jq -n --arg r "$1" '{hookSpecificOutput: {
    hookEventName: "PreToolUse",
    permissionDecision: "deny",
    permissionDecisionReason: $r
  }}'
  exit 0
}

# Print the .tsx, .css and styles.ts files that a shell command writes, as absolute paths.
shell_targets() {
  field .tool_input.command | HOOK_CWD=$(field .cwd) perl -0777 -ne '
    my $file = qr{[^\s"\x27`<>|;&()=,:]*(?:[^\s"\x27`<>|;&()=,:/.]\.(?:tsx|css)|\bstyles\.ts)(?![\w.])};
    my %vars = /(?:^|[\s;])(\w+)=["\x27]?([^\s"\x27;]+)/g;
    s/\$\{?(\w+)\}?/exists $vars{$1} ? $vars{$1} : "\$$1"/ge;
    my @found;
    my $dir = $ENV{HOOK_CWD};
    my %script_dirs;
    my $add = sub { push @found, map { m{^/} ? $_ : "$dir/$_" } @_ };
    for my $part (split /\n|;\s|&&|\|\||\s\|\s/) {
      if ($part =~ /^[\s(]*cd\s+["\x27]?([^\s"\x27;&)]+)/) { my $to = $1; $dir = $to =~ m{^/} ? $to : "$dir/$to" }
      $script_dirs{$dir} = 1 if $part =~ /\b(?:python3?|node)\s/;
      $add->($part =~ /(?:^|[\s\d&])>>?\|?\s*["\x27]?($file)/g);
      $add->($part =~ /($file)/g) if $part =~ /(?:^|\s)tee\s/;
      next unless $part =~ /(?:^|\s)(?:sed|perl)\s(?:.*\s)?-\w*i/;
      my @own = $part =~ /($file)/g;
      $add->(@own ? @own : $part =~ /\$\w/ ? /($file)/g : ());
    }
    # Inline scripts: only quoted paths count, joined to a quoted base folder when there is one.
    if (/\b(?:python3?|node)\b/ && /write_text|writeFile|\.write\(|open\([^)]*,\s*["\x27][wa]/) {
      my @quoted = grep { !/\*/ } /["\x27`]($file)["\x27`]/g;
      # A script that names a Markdown file may be rewriting links, so count only the paths it assigns or opens.
      if (/["\x27`][^"\x27`\n]*\.mdx?["\x27`]/) {
        @quoted = grep { !/\*/ } /(?:\b\w+\s*=\s*(?:\w+\s*\+\s*)?|\b(?:open|Path|writeFile|writeFileSync)\(\s*(?:\w+\s*\+\s*)?)["\x27`]($file)["\x27`]/g;
      }
      my @bases = m{["\x27`]([^\s"\x27`]*(?:public-packages/ui/src|packages/pageforge/src|apps/[\w-]+/src)/(?:[^\s"\x27`]*/)?)["\x27`]}g;
      for (keys %script_dirs) { $dir = $_; $add->(@quoted) }
      for my $base (@bases) { $add->(map { "$base$_" } grep { !m{(?:^/|packages/|apps/)} } @quoted) }
    }
    for (@found) {
      1 while s{/\./}{/} || s{/(?!\.\./)[^/]+/\.\./}{/};
      print "$_\n";
    }
  '
}

case "$tool" in
  Edit|Write|MultiEdit) targets=$(field .tool_input.file_path) ;;
  Bash) targets=$(shell_targets) ;;
  *) targets= ;;
esac

ui=$(printf '%s\n' "$targets" \
  | grep -E '/(public-packages/ui/src|packages/pageforge/src/(editor|renderer)|apps/[^/]+/src)/' \
  | grep -E '(\.tsx|\.css|/styles\.ts)$' \
  | grep -vE '\.(test|stories)\.tsx$')

page=$(printf '%s\n' "$ui" | grep -E '/src/app/(.*/)?(page|layout|loading|error|not-found)\.tsx$' | head -1)
other=$(printf '%s\n' "$ui" | grep -vE '/src/app/(.*/)?(page|layout|loading|error|not-found)\.tsx$' | head -1)

if [ -n "$page" ] && ! is_open developing-page; then
  deny "Open the developing-page skill before you change $(basename "$page"): call the Skill tool or read .agents/skills/developing-page/SKILL.md. Then repeat this edit."
fi
if [ -n "$other" ] && ! is_open repo-ui using-mystudio-ui design-implementation; then
  deny "Open a UI skill before you change $(basename "$other"): repo-ui to build or restyle UI, using-mystudio-ui to use shared components in an app, design-implementation to build from Figma. Call the Skill tool or read .agents/skills/repo-ui/SKILL.md. Then repeat this edit."
fi

case "$tool" in
  Skill) opened=$(field .tool_input.skill) ;;
  Read) opened=$(field .tool_input.file_path | sed -nE 's#^.*/skills/([a-z-]+)/SKILL\.md$#\1#p') ;;
  Bash)
    opened=$(field .tool_input.command | perl -0777 -ne '
      for (split /\n|;|&&|\|\|/) {
        next unless /^\s*(?:cat|head|sed\s+-n)\s/;
        print "$1\n" while m{skills/([a-z-]+)/SKILL\.md}g;
      }') ;;
  *) opened= ;;
esac

for name in $opened; do
  case "$name" in
    developing-page|repo-ui|using-mystudio-ui|design-implementation) touch "$marker-$name" ;;
  esac
done
exit 0
