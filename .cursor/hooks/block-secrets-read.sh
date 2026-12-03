#!/usr/bin/env python3
"""Block agent reads of secret and credential files."""

import json
import re
import sys
from typing import Optional

ALLOW = {"permission": "allow"}


def deny(reason: str) -> dict:
    return {
        "permission": "deny",
        "user_message": f"Blocked read of sensitive file: {reason}. Use .env.example or config docs instead.",
    }


# Paths that must not be read by the agent (.env.example is explicitly allowed).
SECRET_PATH_PATTERNS = [
    (r"(?:^|/)\.env(?!\.example)(?:$|\.)", ".env file"),
    (r"(?:^|/)credentials(?:\.json|\.ya?ml)?$", "credentials file"),
    (r"\.pem$", "PEM certificate/key"),
    (r"(?:^|/)id_rsa(?:\.pub)?$", "SSH private key"),
    (r"(?:^|/)\.aws/credentials$", "AWS credentials"),
    (r"(?:^|/)secrets?(?:/|$)", "secrets directory"),
    (r"(?:^|/)private[_-]?key", "private key file"),
    (r"(?:^|/)\.env\.(local|backup|production)$", "environment backup/production file"),
]


def is_secret_path(path: str) -> Optional[str]:
    normalized = path.replace("\\", "/")
    for pattern, reason in SECRET_PATH_PATTERNS:
        if re.search(pattern, normalized, re.IGNORECASE):
            return reason
    return None


def main() -> int:
    try:
        data = json.load(sys.stdin)
    except json.JSONDecodeError:
        print(json.dumps(ALLOW))
        return 0

    paths = [data.get("file_path") or ""]
    for attachment in data.get("attachments") or []:
        if isinstance(attachment, dict):
            paths.append(attachment.get("file_path") or "")

    for path in paths:
        reason = is_secret_path(path)
        if reason:
            print(json.dumps(deny(reason)))
            return 0

    print(json.dumps(ALLOW))
    return 0


if __name__ == "__main__":
    sys.exit(main())
