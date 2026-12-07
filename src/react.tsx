import {
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type TextareaHTMLAttributes,
} from "react";
import { icons, type IconName } from "./icons";
import {
  buttonStyle,
  type ButtonPropsBase,
  type ButtonIcon,
  type ButtonSize,
  type ButtonColor,
  type ButtonVariant,
  type ButtonShape,
} from "./button";
import {
  inputStyle,
  type InputPropsBase,
  type InputSize,
  type InputVariant,
} from "./input";
import type { ThemeMode } from "./theme";

export type { IconName };
export type { ButtonSize, ButtonColor, ButtonVariant, ButtonShape, ButtonIcon } from "./button";
export type { InputSize, InputVariant } from "./input";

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

export type ButtonProps = ButtonPropsBase &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    /** Light or dark — the package cannot read the site's theme. */
    mode?: ThemeMode;
    type?: "button" | "submit" | "reset";
  };

function isIconName(value: unknown): value is IconName {
  return typeof value === "string" && value in icons;
}

function renderIcon(icon: ButtonIcon | undefined, size: number, color: string) {
  if (icon == null) return null;
  if (isIconName(icon)) {
    return <Icon name={icon} size={size} color={color} />;
  }
  // A raw SVG/element: size the slot and let currentColor carry the color.
  return (
    <span
      style={{
        display: "inline-flex",
        width: size,
        height: size,
        color,
        flexShrink: 0,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {icon}
    </span>
  );
}

/**
 * The app's button, rendered as a real `<button>`. Same spec as the
 * React Native `<Button>` in `./react-native` — one button, two thin
 * wrappers. Pass the current theme `mode`; it defaults to light.
 */
export function Button({
  label,
  size,
  color,
  variant,
  shape,
  dashed,
  startIcon,
  endIcon,
  disabled,
  fullWidth,
  mode = "light",
  type = "button",
  className,
  style,
  ...rest
}: ButtonProps) {
  const [pressed, setPressed] = useState(false);
  const s = buttonStyle(mode, { size, color, variant, shape, dashed, disabled, pressed });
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
      aria-label={typeof label === "string" ? label : undefined}
      className={className}
      style={buttonStyleProp}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      {...rest}
    >
      {renderIcon(startIcon, s.iconSize, s.iconColor)}
      {label}
      {renderIcon(endIcon, s.iconSize, s.iconColor)}
    </button>
  );
}

// The placeholder color comes from a CSS variable, because inline
// styles cannot target ::placeholder.
const PLACEHOLDER_STYLE = ".karty-ui-input::placeholder{color:var(--karty-placeholder)}";

export type InputProps = InputPropsBase &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> & {
    /** Light or dark — the package cannot read the site's theme. */
    mode?: ThemeMode;
    rows?: number;
    className?: string;
    style?: CSSProperties;
    textStyle?: CSSProperties;
    containerStyle?: CSSProperties;
  };

/**
 * The app's input, rendered as a real `<input>` (or `<textarea>` when
 * `multiline`). Same spec as the React Native `<Input>` in
 * `./react-native` — one input, two thin wrappers. Pass the current
 * theme `mode`; it defaults to light.
 */
export function Input({
  label,
  placeholder,
  size,
  variant,
  startIcon,
  endIcon,
  error,
  disabled,
  multiline,
  mode = "light",
  type = "text",
  rows = 4,
  className,
  style,
  textStyle,
  containerStyle,
  onFocus,
  onBlur,
  ...rest
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const s = inputStyle(mode, { size, variant, disabled, focused, multiline });
  const b = s.box;
  const fieldStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    ...containerStyle,
  };
  const boxStyle: CSSProperties = {
    display: "flex",
    alignItems: multiline ? "flex-start" : "center",
    boxSizing: "border-box",
    backgroundColor: b.backgroundColor,
    border: `${b.borderWidth}px solid ${b.borderColor}`,
    borderRadius: b.borderRadius,
    height: b.height,
    minHeight: b.minHeight,
    paddingLeft: b.paddingHorizontal,
    paddingRight: b.paddingHorizontal,
    paddingTop: b.paddingVertical,
    paddingBottom: b.paddingVertical,
    opacity: b.opacity,
    gap: b.gap,
    ...style,
  };
  const textStyleProp: CSSProperties = {
    flex: 1,
    minWidth: 0,
    padding: 0,
    border: 0,
    outline: "none",
    background: "transparent",
    color: s.text.color,
    fontSize: s.text.fontSize,
    lineHeight: `${s.text.lineHeight}px`,
    fontFamily: "inherit",
    ...({ "--karty-placeholder": s.placeholderColor } as CSSProperties),
    ...textStyle,
  };
  const field = (
    <>
      {multiline ? (
        <textarea
          rows={rows}
          disabled={disabled}
          placeholder={placeholder}
          aria-label={typeof label === "string" ? label : undefined}
          className="karty-ui-input"
          style={{ ...textStyleProp, resize: "vertical" }}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e as unknown as React.FocusEvent<HTMLInputElement>);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e as unknown as React.FocusEvent<HTMLInputElement>);
          }}
          {...(rest as unknown as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          type={type}
          disabled={disabled}
          placeholder={placeholder}
          aria-label={typeof label === "string" ? label : undefined}
          className="karty-ui-input"
          style={textStyleProp}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />
      )}
    </>
  );
  return (
    <div className={className} style={fieldStyle}>
      <style>{PLACEHOLDER_STYLE}</style>
      {label != null &&
        (typeof label === "string" ? (
          <label
            style={{
              color: s.label.color,
              fontSize: s.label.fontSize,
              lineHeight: `${s.label.lineHeight}px`,
            }}
          >
            {label}
          </label>
        ) : (
          label
        ))}
      <div style={boxStyle}>
        {renderIcon(startIcon, s.iconSize, s.iconColor)}
        {field}
        {renderIcon(endIcon, s.iconSize, s.iconColor)}
      </div>
      {error ? (
        <span
          style={{
            color: s.error.color,
            fontSize: s.error.fontSize,
            lineHeight: `${s.error.lineHeight}px`,
          }}
        >
          {error}
        </span>
      ) : null}
    </div>
  );
}
