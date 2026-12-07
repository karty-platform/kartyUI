#!/usr/bin/env python3
"""Extract Karty's icon set from the app into src/icons.ts.

Reads every icon component in <app-root>/src/components/icons/ (two
patterns exist there: raw SVG strings rendered with SvgXml, and JSX
<Svg> trees) and emits one framework-agnostic definition per icon:

    { viewBox: "0 0 24 24", attrs: { fill: "none" }, body: "<path .../>" }

- `attrs` are the <svg> root presentation attributes (XML names), minus
  width/height/xmlns/viewBox — the wrappers set size themselves.
- `body` is the inner SVG markup. Icon color is always `currentColor`;
  the app's per-icon default colors (KartyTheme.text.*) are intentionally
  NOT carried over — consumers pass `color` (or inherit it).

The icon keys are the app's PascalCase names (AddCircle, SocialX, ...),
matching KartyIconName in the app, so the app can migrate by swapping
its KartyIcon for @karty/ui's Icon without renaming anything.

Usage:
    python3 scripts/extract-icons.py --app-root ../karty-app
    python3 scripts/extract-icons.py --app-root /path/to/app --out src/icons.ts
"""
import argparse
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT_ATTRS = {
    "fill",
    "stroke",
    "stroke-width",
    "stroke-linecap",
    "stroke-linejoin",
    "fill-rule",
    "clip-rule",
    "preserveAspectRatio",
    "overflow",
}

TAG_MAP = {
    "Path": "path",
    "Circle": "circle",
    "Rect": "rect",
    "G": "g",
    "Ellipse": "ellipse",
    "Line": "line",
    "Polyline": "polyline",
    "Polygon": "polygon",
    "ClipPath": "clipPath",
    "Defs": "defs",
    "Mask": "mask",
    "Stop": "stop",
    "LinearGradient": "linearGradient",
    "RadialGradient": "radialGradient",
    "Use": "use",
    "Text": "text",
    "TSpan": "tspan",
}

ATTR_MAP = {
    "strokeWidth": "stroke-width",
    "strokeLinecap": "stroke-linecap",
    "strokeLinejoin": "stroke-linejoin",
    "fillRule": "fill-rule",
    "clipRule": "clip-rule",
    "clipPath": "clip-path",
    "xlinkHref": "xlink:href",
}


def strip_ns(xml: str) -> str:
    return re.sub(r'\s+xmlns(?::\w+)?="[^"]*"', "", xml)


def parse_svg(xml: str, where: str):
    """Parse an <svg> string; return (viewBox, root attrs, inner XML)."""
    xml = strip_ns(xml)
    try:
        root = ET.fromstring(xml)
    except ET.ParseError as e:
        raise ValueError(f"{where}: unparsable SVG: {e}")
    if root.tag != "svg":
        raise ValueError(f"{where}: root is <{root.tag}>, expected <svg>")
    view_box = root.attrib.get("viewBox")
    if not view_box:
        raise ValueError(f"{where}: no viewBox")
    attrs = {k: v for k, v in root.attrib.items() if k in ROOT_ATTRS}
    body = "".join(ET.tostring(child, encoding="unicode") for child in root)
    if not body.strip():
        raise ValueError(f"{where}: empty body")
    return view_box, attrs, body


def jsx_to_xml(jsx: str, where: str) -> str:
    """Convert a JSX <Svg> children block to plain XML markup."""
    jsx = re.sub(r"\{\/\*.*?\*\/\}", "", jsx, flags=re.S)
    # Tag names: <Path ... /> -> <path ... />
    jsx = re.sub(
        r"</?([A-Z][A-Za-z]+)",
        lambda m: m.group(0).replace(m.group(1), TAG_MAP.get(m.group(1), m.group(1))),
        jsx,
    )
    # Attribute names: strokeWidth -> stroke-width
    for camel, kebab in ATTR_MAP.items():
        jsx = re.sub(rf"\b{camel}=", f"{kebab}=", jsx)
    # Attribute values: {color} / {fill} / {stroke} -> "currentColor",
    # numeric literals -> the number, anything else is an error.
    def repl_value(m: re.Match) -> str:
        expr = m.group(1).strip()
        if expr in ("color", "fill", "stroke"):
            return '="currentColor"'
        if re.fullmatch(r"[0-9.]+", expr):
            return f'="{expr}"'
        raise ValueError(f"{where}: unsupported JSX expression {{{expr}}}")

    jsx = re.sub(r"=\{([^}]+)\}", repl_value, jsx)
    if "{" in jsx or "}" in jsx:
        raise ValueError(f"{where}: leftover JSX braces in: {jsx[:120]}")
    return jsx


def extract_jsx(src: str, where: str):
    m = re.search(r"<Svg\s+([^>]*)>(.*?)</Svg>", src, re.S)
    if not m:
        raise ValueError(f"{where}: no <Svg> block")
    root_props, children = m.group(1), m.group(2)
    vb = re.search(r'viewBox="([^"]+)"', root_props)
    if not vb:
        raise ValueError(f"{where}: no viewBox on <Svg>")
    view_box = vb.group(1)
    attrs: dict[str, str] = {}
    fill = re.search(r'fill="([^"]+)"', root_props)
    if fill:
        attrs["fill"] = fill.group(1)
    for key in ("preserveAspectRatio", "overflow"):
        hit = re.search(rf'{key}="([^"]+)"', root_props)
        if hit:
            attrs[key] = hit.group(1)
    body = jsx_to_xml(children, where)
    # Validate the converted markup parses as XML.
    ET.fromstring(f"<svg>{body}</svg>")
    return view_box, attrs, body


def load_tokens(app_root: Path):
    """Load the app's tokens.ts as a plain dict (via node, stripping types).

    Only needed to resolve ${...} interpolations in icon XML strings
    (e.g. LogoMark's fill="${COLOR}" where COLOR is a token path).
    """
    tokens_ts = app_root / "src" / "constants" / "tokens.ts"
    js = tokens_ts.read_text()
    js = re.sub(r"export type Tokens.*", "", js)
    js = js.replace("export const tokens =", "module.exports =")
    js = js.replace("export const ", "const ")
    js = js.replace(" as const", "")
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False) as f:
        f.write(js)
        tmp = f.name
    try:
        out = subprocess.run(
            ["node", "-e", f"console.log(JSON.stringify(require({tmp!r})))"],
            capture_output=True, text=True, check=True,
        )
        return json.loads(out.stdout)
    finally:
        Path(tmp).unlink(missing_ok=True)


def resolve_interpolations(src: str, xml: str, tokens: dict, where: str) -> str:
    """Replace ${NAME} in an icon XML string with its literal value."""
    def lookup(path: str):
        cur = tokens
        for part in path.split("."):
            if not isinstance(cur, dict) or part not in cur:
                raise ValueError(f"{where}: cannot resolve token path {path}")
            cur = cur[part]
        if not isinstance(cur, str):
            raise ValueError(f"{where}: token path {path} is not a string")
        return cur

    consts: dict[str, str] = {}
    for m in re.finditer(r"const (\w+) = ([^;]+);", src):
        name, expr = m.group(1), m.group(2).strip()
        lit = re.fullmatch(r"""["']([^"']*)["']""", expr)
        if lit:
            consts[name] = lit.group(1)
        elif expr.startswith("tokens."):
            consts[name] = lookup(expr[len("tokens."):])

    def repl(m: re.Match) -> str:
        name = m.group(1)
        if name not in consts:
            raise ValueError(f"{where}: unresolvable interpolation ${{{name}}}")
        return consts[name]

    return re.sub(r"\$\{(\w+)\}", repl, xml)


def extract_xml_string(src: str, where: str, tokens: dict):
    m = re.search(r"const XML = `(.*?)`;", src, re.S)
    if not m:
        raise ValueError(f"{where}: no XML const")
    xml = resolve_interpolations(
        src, m.group(1).replace('\\"', '"'), tokens, where
    )
    return parse_svg(xml, where)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--app-root", default="../karty-app")
    ap.add_argument("--out", default="src/icons.ts")
    args = ap.parse_args()

    icons_dir = Path(args.app_root) / "src" / "components" / "icons"
    if not icons_dir.is_dir():
        print(f"icons dir not found: {icons_dir}", file=sys.stderr)
        return 1

    skip = {"index.ts", "svg-icon.tsx", "types.ts"}
    files = sorted(p for p in icons_dir.glob("*.tsx") if p.name not in skip)
    tokens = load_tokens(Path(args.app_root))
    icons: dict[str, dict] = {}
    for path in files:
        name = path.stem  # PascalCase, matches KartyIconName in the app
        src = path.read_text()
        if "const XML = `" in src:
            view_box, attrs, body = extract_xml_string(src, path.name, tokens)
        else:
            view_box, attrs, body = extract_jsx(src, path.name)
        icons[name] = {"viewBox": view_box, "attrs": attrs, "body": body}

    out_path = Path(args.out)
    lines = [
        "/**",
        " * Karty icons — GENERATED, do not edit by hand.",
        " *",
        " * Source: karty-app/src/components/icons (one definition per icon).",
        " * Re-run `npm run generate:icons` to re-extract after the app's",
        " * icon set changes. Icon color is always `currentColor`; pass",
        " * `color` to the Icon component (or inherit it) — the app's",
        " * per-icon default colors are intentionally not carried over.",
        " */",
        "",
        "export type IconDefinition = {",
        '  /** e.g. "0 0 24 24". */',
        "  viewBox: string;",
        "  /** Presentation attributes for the <svg> root (XML names). */",
        "  attrs: Record<string, string>;",
        "  /** Inner SVG markup; colors use currentColor. */",
        "  body: string;",
        "};",
        "",
        "export const icons = {",
    ]
    for name in sorted(icons):
        d = icons[name]
        lines.append(
            f"  {json.dumps(name)}: {{ "
            f"viewBox: {json.dumps(d['viewBox'])}, "
            f"attrs: {json.dumps(d['attrs'])}, "
            f"body: {json.dumps(d['body'])} }},"
        )
    lines += [
        "} as const satisfies Record<string, IconDefinition>;",
        "",
        "export type IconName = keyof typeof icons;",
        "",
        "export const iconNames = Object.keys(icons) as IconName[];",
        "",
    ]
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text("\n".join(lines))
    print(f"wrote {out_path}: {len(icons)} icons")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
