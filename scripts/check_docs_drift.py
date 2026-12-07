#!/usr/bin/env python3
"""Fail when AGENTS.md, README.md or docs/ point at local paths that do not exist."""

from __future__ import annotations

import re
import shlex
from pathlib import Path
from urllib.parse import unquote, urlsplit

DOC_FILES = ("AGENTS.md", "README.md")
IGNORED_SCHEMES = {"http", "https", "mailto"}
OPTIONAL_REFERENCES = {
    ".next",
    ".next/",
    "storybook-static",
    "storybook-static/",
    "coverage",
    "coverage/",
    "test-results",
    "test-results/",
    "playwright-report",
    "playwright-report/",
    "dist",
    "dist/",
    "node_modules",
    "node_modules/",
    "public/icons",
    "public/icons/",
    "harness-starter-kit",
    "harness-starter-kit/",
    ".vite",
    ".vite/",
    ".openhands",
    ".openhands/",
    ".github/lever.yml",
}
OPTIONAL_REFERENCE_PREFIXES = (
    ".next/",
    "storybook-static/",
    "coverage/",
    "test-results/",
    "playwright-report/",
    "public/icons/",
    ".openhands/",
    "harness-starter-kit/",
    "dist/",
    "node_modules/",
)
BACKTICK_RE = re.compile(r"`([^`\n]+)`")
MARKDOWN_LINK_RE = re.compile(r"(?<!!)\[[^\]\n]+\]\(([^)\n]+)\)")
PLACEHOLDER_TOKENS = ("*", "...", "<", ">", "{{", "}}", "$")


def iter_docs(root: Path) -> list[Path]:
    docs = [root / name for name in DOC_FILES if (root / name).exists()]
    docs_dir = root / "docs"
    if docs_dir.exists():
        docs.extend(sorted(docs_dir.rglob("*.md")))
    return docs


def clean_link_target(target: str) -> str:
    value = target.strip()
    if value.startswith("<"):
        closing = value.find(">")
        if closing != -1:
            return value[1:closing].strip()
    try:
        parts = shlex.split(value, posix=True)
    except ValueError:
        parts = value.split()
    return parts[0] if parts else ""


def extract_references(text: str) -> set[tuple[str, str]]:
    refs = {(m, "inline-code") for m in BACKTICK_RE.findall(text)}
    refs.update(
        (target, "markdown-link")
        for target in (clean_link_target(m) for m in MARKDOWN_LINK_RE.findall(text))
        if target
    )
    return refs


def normalize(reference: str) -> str:
    value = reference.strip()
    if value.startswith("<") and value.endswith(">"):
        value = value[1:-1].strip()
    path = unquote(urlsplit(value).path).replace("\\", "/")
    while path.startswith("./"):
        path = path[2:]
    return path


def is_external(reference: str) -> bool:
    parts = urlsplit(reference.strip())
    return bool(parts.scheme and (parts.scheme in IGNORED_SCHEMES or "://" in reference))


def is_ignored(reference: str) -> bool:
    if is_external(reference) or reference.strip().startswith("#"):
        return True
    if any(token in reference for token in PLACEHOLDER_TOKENS):
        return True
    normalized = normalize(reference)
    if not normalized or normalized in OPTIONAL_REFERENCES:
        return True
    return normalized.startswith(OPTIONAL_REFERENCE_PREFIXES)


def looks_like_path(root: Path, reference: str, source: str) -> bool:
    normalized = normalize(reference)
    if " " in normalized:
        return False
    if source == "markdown-link":
        return True
    if "/" not in normalized and "\\" not in reference:
        return normalized in DOC_FILES
    first = normalized.split("/", 1)[0]
    has_extension = "." in normalized.rsplit("/", 1)[-1]
    return has_extension or normalized.endswith("/") or (root / first).exists()


def main() -> int:
    root = Path.cwd()
    missing: list[tuple[Path, str]] = []
    for doc in iter_docs(root):
        for reference, source in sorted(extract_references(doc.read_text(encoding="utf-8"))):
            if is_ignored(reference) or not looks_like_path(root, reference, source):
                continue
            path = Path(normalize(reference))
            if not path.is_absolute() and not (root / path).exists() and not (doc.parent / path).exists():
                missing.append((doc, reference))
    for doc, reference in missing:
        print(f"Missing referenced path in {doc.relative_to(root)}: {reference}")
    return 1 if missing else 0


if __name__ == "__main__":
    raise SystemExit(main())
