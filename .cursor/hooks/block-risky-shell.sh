#!/usr/bin/env python3
"""Block destructive or sensitive shell commands before execution."""

import json
import re
import sys

ALLOW = {"permission": "allow"}


def deny(reason: str) -> dict:
    return {
        "permission": "deny",
        "user_message": f"Blocked risky command: {reason}. Run manually if you really need this.",
        "agent_message": f"Hook blocked shell command ({reason}). Do not retry without explicit user approval.",
    }


def ask(reason: str) -> dict:
    return {
        "permission": "ask",
        "user_message": f"Sensitive command flagged ({reason}). Review before allowing.",
        "agent_message": f"Hook flagged command for review: {reason}.",
    }


DENY_PATTERNS = [
    (r"\brm\s+(-[^\s]*f[^\s]*\s+-[^\s]*r|-[^\s]*r[^\s]*\s+-[^\s]*f|-rf\b|-fr\b|-[^\s]*rf\b|-[^\s]*fr\b)", "recursive force delete (rm -rf)"),
    (r"\brm\s+-[^\s]*f[^\s]+(/|\*|~|\$HOME|\.\.)", "force delete on broad path"),
    (r"git\s+push\b[^\n]*(--force|-f)\b[^\n]*(main|master)\b|git\s+push\b[^\n]*(main|master)[^\n]*(--force|-f)\b", "force push to main/master"),
    (r"\bgit\s+config\b", "git config modification"),
    (r"\bgit\s+reset\s+--hard\b", "hard git reset"),
    (r"\bgit\s+clean\s+-[^\s]*f", "force git clean"),
    (r"\bdd\s+if=", "direct disk write (dd)"),
    (r"\bmkfs\b", "filesystem format"),
    (r">\s*/dev/[sh]d[a-z]", "write to block device"),
    (r"\bchmod\s+-R\s+777\b", "overly permissive chmod"),
    (r"(curl|wget)[^\n]*\|\s*(ba)?sh", "pipe remote script to shell"),
    (r"\bDROP\s+(DATABASE|TABLE|SCHEMA)\b", "destructive SQL"),
    (r"\bTRUNCATE\s+TABLE\b", "truncate table"),
    (r"\bsudo\s+rm\b", "sudo rm"),
    (r"\bcat\s+[^\n]*\.env\b", "reading .env via shell"),
    (r"\b(head|tail|less|more|cat|type)\s+[^\n]*(auth\.json|credentials|\.pem|id_rsa)\b", "reading secret file via shell"),
]

ASK_PATTERNS = [
    (r"\b(curl|wget|nc)\s", "network request"),
    (r"\bgit\s+push\b", "git push"),
    (r"--no-verify|--no-gpg-sign", "git hook bypass"),
    (r"\bgit\s+push\b[^\n]*--force|\bforce-with-lease\b", "force push"),
]

def main() -> int:
    try:
        data = json.load(sys.stdin)
    except json.JSONDecodeError:
        print(json.dumps(ALLOW))
        return 0

    command = data.get("command") or ""

    for pattern, reason in DENY_PATTERNS:
        if re.search(pattern, command, re.IGNORECASE):
            print(json.dumps(deny(reason)))
            return 0

    for pattern, reason in ASK_PATTERNS:
        if re.search(pattern, command, re.IGNORECASE):
            print(json.dumps(ask(reason)))
            return 0

    print(json.dumps(ALLOW))
    return 0


if __name__ == "__main__":
    sys.exit(main())
