#!/usr/bin/env python3
"""Fail when drift-prone temporary files appear outside generated directories."""

from __future__ import annotations

import json
from pathlib import Path

DEFAULT_RULES = {
    "forbidden_patterns": [
        "**/temp_*",
        "**/*_new.*",
        "**/*_old.*",
        "**/*_backup.*",
        "**/*_fix.*",
        "**/*.bak",
    ],
    "ignored_directories": [
        ".git",
        ".openhands",
        ".vite",
        "node_modules",
        "dist",
        "public/icons",
        "harness-starter-kit",
        "__pycache__",
    ],
}


def load_rules(root: Path) -> dict[str, list[str]]:
    rules_path = root / ".harness" / "structure-rules.json"
    if not rules_path.exists():
        return DEFAULT_RULES
    return json.loads(rules_path.read_text(encoding="utf-8"))


def is_ignored(path: Path, ignored: set[str]) -> bool:
    parts = path.parts
    return any(
        "/".join(parts[: i + 1]) in ignored or part in ignored
        for i, part in enumerate(parts)
    )


def main() -> int:
    root = Path.cwd()
    rules = load_rules(root)
    ignored = set(rules.get("ignored_directories", []))
    violations = set()
    for pattern in rules.get("forbidden_patterns", []):
        for path in root.glob(pattern):
            relative = path.relative_to(root)
            if path.is_file() and not is_ignored(relative, ignored):
                violations.add(relative)
    for path in sorted(violations):
        print(f"Forbidden drift-prone file: {path}")
    return 1 if violations else 0


if __name__ == "__main__":
    raise SystemExit(main())
