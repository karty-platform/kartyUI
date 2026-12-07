import { useState, type ButtonHTMLAttributes, type CSSProperties } from "react";

import { icons, type IconName } from "./icons";
import {
  buttonStyle,
  type ButtonPropsBase,
  type ButtonVariant,
  type ButtonSize,
  type ButtonShape,
} from "./button";
import type { ThemeMode } from "./theme";

export type { IconName };
export type { ButtonVariant, ButtonSize, ButtonShape } from "./button";

export type ButtonProps = ButtonPropsBase &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    /** Light or dark — the package cannot read the site's theme. */
    mode?: ThemeMode;
    type?: "button" | "submit" | "reset";
  };

/**
 * The app's button, rendered as a real `<button>`. Same spec as the
 * React Native `<Button>` in `./react-native` — one button, two thin
 * wrappers. Pass the current theme `mode`; it defaults to light.
 */
export function Button({
  label,
  variant,
  size,
  shape,
  icon,
  disabled,
  fullWidth,
  mode = "light",
  type = "button",
  className,
  style,
  ...rest
}: ButtonProps) {
  const [pressed, setPressed] = useState(false);
  const s = buttonStyle(mode, { variant, size, shape, disabled, pressed });
  const c = s.container;
  const buttonStyleProp: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: c.gap,
    backgroundColor: c.backgroundColor,
    border: `${c.borderWidth}px ${c.borderStyle} ${c.borderColor}`,
    borderRadius: c.borderRadius,
    height: c.height,
    minHeight: c.minHeight,
    paddingLeft: c.paddingHorizontal,
    paddingRight: c.paddingHorizontal,
    opacity: c.opacity,
    color: s.label.color,
    fontSize: s.label.fontSize,
    lineHeight: `${s.label.lineHeight}px`,
    fontWeight: s.label.fontWeight,
    fontFamily: "inherit",
    cursor: disabled ? "not-allowed" : "pointer",
    ...(fullWidth ? { width: "100%" } : null),
    ...style,
  };
  return (
    <button
      type={type}
      disabled={disabled}
      className={className}
      style={buttonStyleProp}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      {...rest}
    >
      {icon ? <Icon name={icon} size={s.iconSize} color={s.iconColor} /> : null}
      {label}
    </button>
  );
}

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
