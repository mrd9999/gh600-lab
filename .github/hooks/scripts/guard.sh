#!/bin/bash
INPUT=$(cat)   # JSON từ stdin: toolName, toolArgs, cwd, ...
if printf '%s' "$INPUT" | grep -Eq 'rm -rf|sudo|curl[^|]*\|[[:space:]]*(ba)?sh'; then
  echo '{"permissionDecision":"deny","permissionDecisionReason":"Lệnh nguy hiểm bị chặn bởi policy"}'
fi
exit 0