import type { CSSProperties } from "react";

import { icons, type IconName } from "./icons";

export type { IconName };

export type IconProps = {
  /** PascalCase name, as in the app (e.g. "AddCircle", "SocialX"). */
  name: IconName;
  size?: number;
  width?: number;
  height?: number;
  /** Defaults to currentColor — the icon inherits its text color. */
  color?: string;
  className?: string;
  style?: CSSProperties;
  /** Accessible label; defaults to the icon name. */
  title?: string;
};

// Icon data stores root attributes with XML names (stroke-width);
// React's SVG props use camelCase, so translate on the way in.
const REACT_ATTR: Record<string, string> = {
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "fill-rule": "fillRule",
  "clip-rule": "clipRule",
};

function reactAttrs(attrs: Record<string, string>) {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(attrs)) out[REACT_ATTR[k] ?? k] = v;
  return out;
}

/**
 * A Karty icon as inline SVG. Same data as the React Native `<Icon>`
 * in `./react-native` — one icon set, two thin wrappers.
 */
export function Icon({
  name,
  size = 24,
  width,
  height,
  color,
  className,
  style,
  title,
}: IconProps) {
  const def = icons[name];
  return (
    <svg
      viewBox={def.viewBox}
      width={width ?? size}
      height={height ?? size}
      className={className}
      style={{ color, ...style }}
      role="img"
      aria-label={title ?? name}
      {...reactAttrs(def.attrs)}
      dangerouslySetInnerHTML={{ __html: def.body }}
    />
  );
}
