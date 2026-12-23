#!/usr/bin/env python3
"""Design/Storybook is an internal surface: no Clarity/GA4 init anywhere.

Dec 22, 2026: Clarity showed 193 LIVE USERS, all Storybook story iframes +
Playwright runs. Tracking in manager-head/preview-head made every iframe a
visitor session in the shared project. This gate keeps it out.
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PATTERNS = [r"clarity\.ms", r"zuqmo5l6h9", r"googletagmanager\.com", r"\bgtag\s*\(", r"G-Z7LRV8BTZJ"]
SCAN = [".storybook", "app", "src", "public"]
SKIP = {"node_modules", ".next", "storybook-static"}
bad = []
for d in SCAN:
    base = ROOT / d
    if not base.exists():
        continue
    for f in base.rglob("*"):
        if not f.is_file() or SKIP & set(f.parts) or f.suffix not in {".html", ".ts", ".tsx", ".js", ".jsx", ".mjs"}:
            continue
        text = f.read_text(errors="ignore")
        for p in PATTERNS:
            if re.search(p, text):
                bad.append(f"{f.relative_to(ROOT)}: matches /{p}/")
if bad:
    print("FAIL check_no_tracking: analytics init on internal design surface")
    print("\n".join(bad))
    sys.exit(1)
print("OK check_no_tracking: no Clarity/GA4 init in design")
