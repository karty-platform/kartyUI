#!/usr/bin/env python3
"""Extract the app's 22 country flags from the flag-icons pack into src/flags.ts.

The app renders flags from flag-icons (MIT, https://github.com/lipis/flag-icons)
— one static import per country, 4x3 (rectangular) variants, for the Arab
countries its country picker supports. This script reads the same SVGs and
stores them as data (viewBox + inner XML), exactly like extract-icons.py
does for the app's icon set, so the package Flag renders the same art on
both platforms without depending on the flag-icons package at runtime.

Usage: python3 scripts/extract-flags.py [--out src/flags.ts]
"""

import argparse
import json
import re
import sys
from pathlib import Path

# The app's Flag component supports exactly these codes (flag.tsx).
CODES = [
    "DZ", "BH", "KM", "DJ", "EG", "IQ", "JO", "KW", "LB", "LY", "MR",
    "MA", "OM", "PS", "QA", "SA", "SO", "SD", "SY", "TN", "AE", "YE",
]

HEADER = """// Country flags, extracted from the flag-icons pack (MIT,
// https://github.com/lipis/flag-icons) — the same 4x3 SVGs the app's
// `Flag` component renders, for the same 22 country codes. Regenerate
// with `npm run generate:flags`. Do not edit by hand.

export type FlagCode =
%s;

export interface FlagDefinition {
  viewBox: string;
  /** Inner SVG markup (everything inside the outer <svg> tag). */
  body: string;
}

export const flagCodes: FlagCode[] = %s;

export const flags: Record<FlagCode, FlagDefinition> = %s;
"""


def extract_flag(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    m = re.search(r'<svg[^>]*viewBox="([^"]+)"[^>]*>(.*)</svg>', text, re.S)
    if not m:
        raise ValueError(f"{path}: no viewBox/inner content found")
    view_box, body = m.group(1), m.group(2).strip()
    if "{" in body or "}" in body:
        raise ValueError(f"{path}: unexpected braces in flag body")
    return {"viewBox": view_box, "body": body}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--flags-dir", default="node_modules/flag-icons/flags/4x3")
    ap.add_argument("--out", default="src/flags.ts")
    args = ap.parse_args()

    flags_dir = Path(args.flags_dir)
    out = Path(args.out)
    if not flags_dir.is_dir():
        print(f"flag-icons not found at {flags_dir} — run npm install first", file=sys.stderr)
        return 1

    data = {}
    for code in CODES:
        data[code] = extract_flag(flags_dir / f"{code.lower()}.svg")

    codes_union = " |\n".join(f'  "{c}"' for c in CODES)
    out.write_text(
        HEADER
        % (
            codes_union,
            json.dumps(CODES),
            json.dumps(data, indent=2, ensure_ascii=False),
        ),
        encoding="utf-8",
    )
    print(f"wrote {out} ({len(CODES)} flags)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
