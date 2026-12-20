#!/bin/bash

capture_output() {
  local log_dir log_file tmp
  tmp=${TMPDIR:-/tmp}
  [[ $tmp = /* ]] || tmp=/tmp

  if ! log_dir=$(mktemp -d "${tmp%/}/claude-verify.XXXXXXXX"); then
    printf '%s\n' 'Could not create a verification log. Streaming output.' >&2
    cat
    return 0
  fi

  log_file="$log_dir/output.log"
  printf 'Full log %s\n' "$log_file"
  if ! (umask 077; cat > "$log_file"); then
    printf '%s\n' 'Verification log is incomplete. Streaming the remaining output.' >&2
    cat -- "$log_file" 2>/dev/null
    cat
    return 0
  fi

  if (( $(wc -c < "$log_file") <= 4000 )); then
    cat -- "$log_file"
  else
    printf '%s\n' 'Selected diagnostics (up to 8 lines, shortened)'
    LC_ALL=C awk '
      {
        line = tolower($0)
        if (line ~ /(^|[^a-z])(error|fail|failed|warning|warn)([^a-z]|$)/) {
          print substr($0, 1, 200)
          if (++matches >= 8) exit
        }
      }
    ' "$log_file"
    printf '%s\n' 'End of output (last 2,000 bytes)'
    tail -c 2000 "$log_file"
    printf '\n'
  fi
  return 0
}

if [[ ${1:-} == --capture && $# == 1 ]]; then
  capture_output
  exit 0
fi

full=false
if [[ ${1:-} == --full ]]; then
  full=true
  shift
fi

if [[ ${1:-} != -- || $# -lt 2 ]]; then
  printf '%s\n' 'Usage: run-verification.sh [--full] -- command [arguments...]' >&2
  exit 64
fi
shift

if [[ $full == true ]]; then
  exec "$@"
fi

"$@" 2>&1 | capture_output
exit "${PIPESTATUS[0]}"
