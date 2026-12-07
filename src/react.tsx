import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";
import { icons, type IconName } from "./icons";
import { flags, type FlagCode } from "./flags";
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
import {
  checkboxStyle,
  type CheckboxPropsBase,
} from "./checkbox";
import {
  avatarStyle,
  getInitials,
  type AvatarPropsBase,
} from "./avatar";
import { flagStyle, type FlagPropsBase } from "./flag";
import {
  pageIndicatorStyle,
  type PageIndicatorPropsBase,
} from "./card-page-indicator";
import {
  emptyStateStyle,
  type EmptyStatePropsBase,
} from "./empty-state";
import {
  errorStateStyle,
  ERROR_STATE_DEFAULTS,
  type ErrorStatePropsBase,
} from "./error-state";
import {
  loadingStateStyle,
  LOADING_STATE_DEFAULTS,
  type LoadingStatePropsBase,
} from "./loading-state";
import {
  contactCardStyle,
  type ContactCardPropsBase,
} from "./contact-card";
import {
  colorFieldStyle,
  type ColorFieldPropsBase,
} from "./color-field";
import {
  bottomSheetStyle,
  type BottomSheetPropsBase,
} from "./bottom-sheet";
import {
  kartyCardStyle,
  type KartyCardPropsBase,
} from "./karty-card";
import {
  qrHealthGaugeStyle,
  type QrHealthGaugePropsBase,
} from "./qr-health";
import type { CompanyHandlePropsBase } from "./company-handle";
import type { ThemeMode } from "./theme";

export type { IconName };
export type { FlagCode };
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

// ---------------------------------------------------------------------------
// CompanyHandle
// ---------------------------------------------------------------------------

export type CompanyHandleProps = CompanyHandlePropsBase & {
  className?: string;
  style?: CSSProperties;
  textStyle?: CSSProperties;
};

/**
 * A company handle ("@name") as two spans, so the "@" stays glued to
 * the name on the correct side in both LTR and RTL. Same as the React
 * Native `<CompanyHandle>` in `./react-native`.
 */
export function CompanyHandle({ company, className, style, textStyle }: CompanyHandleProps) {
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        flexDirection: "row",
        alignItems: "center",
        flexShrink: 1,
        minWidth: 0,
        ...style,
      }}
    >
      <span style={{ flexShrink: 0, ...textStyle }}>@</span>
      <span
        // unicodeBidi: plaintext — React Native text nodes pick their base
        // direction from their content; the web inherits it from the
        // ancestor instead, which misplaces trailing neutrals (e.g. a
        // company name ending in "@") inside an RTL layout. Plaintext makes
        // the web match the app, without changing the element's direction —
        // so alignment still follows the layout (unlike dir="auto", which
        // would left-align Latin text inside an RTL row).
        style={{
          unicodeBidi: "plaintext",
          flexShrink: 1,
          minWidth: 0,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          ...textStyle,
        }}
      >
        {company}
      </span>
    </span>
  );
}

// ---------------------------------------------------------------------------
// Checkbox
// ---------------------------------------------------------------------------

export type CheckboxProps = CheckboxPropsBase & {
  /** Light or dark — the package cannot read the site's theme. */
  mode?: ThemeMode;
  className?: string;
  style?: CSSProperties;
};

/**
 * The app's checkbox, rendered as a real `<button role="checkbox">`
 * when `onToggle` is given, otherwise a plain box. Same spec as the
 * React Native `<Checkbox>` in `./react-native` — one checkbox, two
 * thin wrappers. Pass the current theme `mode`; it defaults to light.
 */
export function Checkbox({
  checked,
  disabled,
  onToggle,
  mode = "light",
  className,
  style,
  ...rest
}: CheckboxProps) {
  const s = checkboxStyle(mode, { checked, disabled });
  const boxStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: s.box.width,
    height: s.box.height,
    borderRadius: s.box.borderRadius,
    border: `${s.box.borderWidth}px solid ${s.box.borderColor}`,
    backgroundColor: s.box.backgroundColor,
    flexShrink: 0,
    boxSizing: "border-box",
    ...style,
  };
  const check = checked ? (
    <Icon name="Check" size={s.checkSize} color={s.checkColor} />
  ) : null;
  if (!onToggle) {
    return (
      <span className={className} style={boxStyle}>
        {check}
      </span>
    );
  }
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      className={className}
      style={{ ...boxStyle, padding: 0, cursor: disabled ? "not-allowed" : "pointer" }}
      {...rest}
    >
      {check}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Avatar
// ---------------------------------------------------------------------------

export type AvatarProps = AvatarPropsBase & {
  /** Light or dark — the package cannot read the site's theme. */
  mode?: ThemeMode;
  className?: string;
  style?: CSSProperties;
};

/**
 * The app's avatar, rendered as a circle with a covering image, the
 * name's initials, or the Avatar icon. Same spec as the React Native
 * `<Avatar>` in `./react-native` — one avatar, two thin wrappers.
 * Pass the current theme `mode`; it defaults to light.
 */
export function Avatar({
  size,
  name,
  uri,
  color,
  backgroundColor,
  mode = "light",
  className,
  style,
}: AvatarProps) {
  const s = avatarStyle(mode, { size, color, backgroundColor });
  const trimmed = name?.trim() ?? "";
  const initials = trimmed ? getInitials(trimmed) : "";
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        width: s.container.width,
        height: s.container.height,
        borderRadius: s.container.borderRadius,
        backgroundColor: s.container.backgroundColor,
        flexShrink: 0,
        ...style,
      }}
    >
      {uri ? (
        <img
          src={uri}
          alt={name ?? ""}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : initials ? (
        <span
          style={{
            color: s.initials.color,
            fontSize: s.initials.fontSize,
            fontWeight: s.initials.fontWeight,
            lineHeight: 1,
            textAlign: "center",
          }}
        >
          {initials}
        </span>
      ) : (
        <Icon name="Avatar" size={s.iconSize} color={s.iconColor} />
      )}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Flag
// ---------------------------------------------------------------------------

export type FlagProps = FlagPropsBase & {
  className?: string;
  style?: CSSProperties;
};

/**
 * The app's country flag, rendered as inline SVG from the flag-icons
 * data. Same art as the React Native `<Flag>` in `./react-native` —
 * one flag set, two thin wrappers. Falls back to the empty framed
 * placeholder for a missing or unsupported code.
 */
export function Flag({ code, size = 24, className, style }: FlagProps) {
  const s = flagStyle(size);
  const def = code ? flags[code.toUpperCase() as FlagCode] : undefined;
  return (
    <span
      className={className}
      style={{
        display: "inline-block",
        overflow: "hidden",
        width: s.frame.width,
        height: s.frame.height,
        borderRadius: s.frame.borderRadius,
        border: `${s.frame.borderWidth}px solid ${s.frame.borderColor}`,
        backgroundColor: s.frame.backgroundColor,
        flexShrink: 0,
        boxSizing: "border-box",
        ...style,
      }}
    >
      {def ? (
        <svg
          viewBox={def.viewBox}
          width={s.frame.width}
          height={s.frame.height}
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          role="img"
          aria-label={code}
          dangerouslySetInnerHTML={{ __html: def.body }}
        />
      ) : null}
    </span>
  );
}

// ---------------------------------------------------------------------------
// PageIndicator
// ---------------------------------------------------------------------------

export type PageIndicatorProps = PageIndicatorPropsBase & {
  /** Light or dark — the package cannot read the site's theme. */
  mode?: ThemeMode;
  className?: string;
  style?: CSSProperties;
};

/**
 * The app's card page indicator, rendered as tappable dots. Same spec
 * as the React Native `<PageIndicator>` in `./react-native` — one
 * indicator, two thin wrappers. Pass the current theme `mode`; it
 * defaults to light. Returns null when there are no pages.
 */
export function PageIndicator({
  currentIndex,
  total,
  onSelect,
  mode = "light",
  className,
  style,
}: PageIndicatorProps) {
  const s = pageIndicatorStyle(mode);
  if (total <= 0) return null;
  return (
    <div
      role="tablist"
      className={className}
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: s.container.gap,
        paddingLeft: s.container.paddingHorizontal,
        paddingRight: s.container.paddingHorizontal,
        paddingTop: s.container.paddingVertical,
        paddingBottom: s.container.paddingVertical,
        ...style,
      }}
    >
      {Array.from({ length: total }, (_, index) => (
        <button
          key={index}
          type="button"
          role="tab"
          aria-label={`Show card ${index + 1} of ${total}`}
          aria-selected={index === currentIndex}
          onClick={() => onSelect(index)}
          style={{
            width: s.dot.width,
            height: s.dot.height,
            padding: s.hitSlop,
            margin: -s.hitSlop,
            border: 0,
            background: "transparent",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            // A button is a flex item of the row, and its dot is a flex
            // item of the button: without this, both shrink to their
            // min-content (0 — the dot is empty) when the indicator sits
            // in a shrink-to-fit container, and the dots vanish. Found on
            // the karty-web choose phone, where the indicator is centred
            // with a flex wrapper.
            flexShrink: 0,
          }}
        >
          <span
            style={{
              width: s.dot.width,
              height: s.dot.height,
              borderRadius: s.dot.borderRadius,
              backgroundColor: index === currentIndex ? s.activeColor : s.inactiveColor,
              flexShrink: 0,
            }}
          />
        </button>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// EmptyState
// ---------------------------------------------------------------------------

export type EmptyStateProps = EmptyStatePropsBase & {
  /** Light or dark — the package cannot read the site's theme. */
  mode?: ThemeMode;
  className?: string;
  style?: CSSProperties;
};

/**
 * The app's empty state, rendered as a centered icon, title, message
 * and optional action pill. Same spec as the React Native
 * `<EmptyState>` in `./react-native` — one empty state, two thin
 * wrappers. Pass the current theme `mode`; it defaults to light.
 */
export function EmptyState({
  title,
  message,
  icon,
  actionLabel,
  onAction,
  actionIcon = "AddCircle",
  actionIconColor,
  mode = "light",
  className,
  style,
}: EmptyStateProps) {
  const s = emptyStateStyle(mode);
  const a = s.action;
  const [pressed, setPressed] = useState(false);
  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        paddingTop: 8,
        paddingBottom: 8,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: s.iconCircle.padding,
          borderRadius: s.iconCircle.borderRadius,
          backgroundColor: s.iconCircle.backgroundColor,
        }}
      >
        <Icon name={icon} size={s.iconSize} color={s.iconColor} />
      </div>
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
        }}
      >
        <div
          style={{
            color: s.title.color,
            fontSize: s.title.fontSize,
            lineHeight: `${s.title.lineHeight}px`,
            fontWeight: s.title.fontWeight,
            textAlign: "center",
          }}
        >
          {title}
        </div>
        <div
          style={{
            maxWidth: s.message.maxWidth,
            color: s.message.color,
            fontSize: s.message.fontSize,
            lineHeight: `${s.message.lineHeight}px`,
            fontWeight: s.message.fontWeight,
            textAlign: "center",
          }}
        >
          {message}
        </div>
      </div>
      {actionLabel && onAction ? (
        <button
          type="button"
          aria-label={actionLabel}
          onClick={onAction}
          onMouseDown={() => setPressed(true)}
          onMouseUp={() => setPressed(false)}
          onMouseLeave={() => setPressed(false)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: a.gap,
            minWidth: a.minWidth,
            height: a.height,
            paddingLeft: a.paddingHorizontal,
            paddingRight: a.paddingHorizontal,
            borderRadius: a.borderRadius,
            border: 0,
            backgroundColor: a.backgroundColor,
            opacity: pressed ? a.pressedOpacity : 1,
            cursor: "pointer",
            color: a.label.color,
            fontSize: a.label.fontSize,
            lineHeight: `${a.label.lineHeight}px`,
            fontWeight: a.label.fontWeight,
            fontFamily: "inherit",
          }}
        >
          <Icon name={actionIcon} size={a.iconSize} color={actionIconColor ?? a.iconColor} />
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ErrorState
// ---------------------------------------------------------------------------

export type ErrorStateProps = ErrorStatePropsBase & {
  /** Light or dark — the package cannot read the site's theme. */
  mode?: ThemeMode;
  className?: string;
  style?: CSSProperties;
};

/**
 * The app's error state, rendered as a centered badge, title, message
 * and optional retry pill. Same spec as the React Native
 * `<ErrorState>` in `./react-native` — one error state, two thin
 * wrappers. Pass the current theme `mode`; it defaults to light.
 */
export function ErrorState({
  title = ERROR_STATE_DEFAULTS.title,
  message = ERROR_STATE_DEFAULTS.message,
  retryLabel = ERROR_STATE_DEFAULTS.retryLabel,
  onRetry,
  mode = "light",
  className,
  style,
}: ErrorStateProps) {
  const s = errorStateStyle(mode);
  const r = s.retry;
  const [pressed, setPressed] = useState(false);
  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        ...style,
      }}
    >
      <div
        style={{
          padding: s.badge.padding,
          borderRadius: s.badge.borderRadius,
          backgroundColor: s.badge.backgroundColor,
        }}
      >
        <Icon name="RssError" size={s.iconSize} color={s.iconColor} />
      </div>
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div
          style={{
            width: "100%",
            color: s.title.color,
            fontSize: s.title.fontSize,
            lineHeight: `${s.title.lineHeight}px`,
            fontWeight: s.title.fontWeight,
            textAlign: "center",
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: "100%",
            color: s.message.color,
            fontSize: s.message.fontSize,
            lineHeight: `${s.message.lineHeight}px`,
            fontWeight: s.message.fontWeight,
            textAlign: "center",
          }}
        >
          {message}
        </div>
      </div>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          onMouseDown={() => setPressed(true)}
          onMouseUp={() => setPressed(false)}
          onMouseLeave={() => setPressed(false)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: r.gap,
            paddingLeft: r.paddingLeft,
            paddingRight: r.paddingRight,
            paddingTop: r.paddingVertical,
            paddingBottom: r.paddingVertical,
            borderRadius: r.borderRadius,
            border: 0,
            backgroundColor: r.backgroundColor,
            opacity: pressed ? r.pressedOpacity : 1,
            cursor: "pointer",
            color: r.label.color,
            fontSize: r.label.fontSize,
            lineHeight: `${r.label.lineHeight}px`,
            fontWeight: r.label.fontWeight,
            fontFamily: "inherit",
          }}
        >
          {retryLabel}
          <Icon name="Refresh" size={r.iconSize} color={r.iconColor} />
        </button>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// LoadingState
// ---------------------------------------------------------------------------

const SPINNER_STYLE =
  "@keyframes karty-ui-spin{to{transform:rotate(360deg)}}.karty-ui-spin{animation:karty-ui-spin linear infinite}";

export type LoadingStateProps = LoadingStatePropsBase & {
  /** Light or dark — the package cannot read the site's theme. */
  mode?: ThemeMode;
  className?: string;
  style?: CSSProperties;
};

/**
 * The app's loading state, rendered as a spinning arc, title and
 * message. Same spec as the React Native `<LoadingState>` in
 * `./react-native` — one loading state, two thin wrappers. Pass the
 * current theme `mode`; it defaults to light.
 */
export function LoadingState({
  title = LOADING_STATE_DEFAULTS.title,
  message = LOADING_STATE_DEFAULTS.message,
  mode = "light",
  className,
  style,
}: LoadingStateProps) {
  const s = loadingStateStyle(mode);
  const sp = s.spinner;
  const circumference = 2 * Math.PI * sp.radius;
  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        ...style,
      }}
    >
      <style>{SPINNER_STYLE}</style>
      <svg
        className="karty-ui-spin"
        width={sp.size}
        height={sp.size}
        viewBox={`0 0 ${sp.size} ${sp.size}`}
        style={{ animationDuration: `${sp.durationMs}ms` }}
      >
        <circle
          cx={sp.size / 2}
          cy={sp.size / 2}
          r={sp.radius}
          fill="none"
          stroke={sp.stroke}
          strokeWidth={sp.strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${circumference * sp.dashRatio} ${circumference}`}
        />
      </svg>
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div
          style={{
            width: "100%",
            color: s.title.color,
            fontSize: s.title.fontSize,
            lineHeight: `${s.title.lineHeight}px`,
            fontWeight: s.title.fontWeight,
            textAlign: "center",
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: "100%",
            color: s.message.color,
            fontSize: s.message.fontSize,
            lineHeight: `${s.message.lineHeight}px`,
            fontWeight: s.message.fontWeight,
            textAlign: "center",
          }}
        >
          {message}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// QrHealthGauge
// ---------------------------------------------------------------------------

export type QrHealthGaugeProps = QrHealthGaugePropsBase & {
  /** Light or dark — the package cannot read the site's theme. */
  mode?: ThemeMode;
  className?: string;
  style?: CSSProperties;
};

/**
 * The app's QR health gauge, rendered as a 40px ring with the score
 * in the middle. Same spec as the React Native `<QrHealthGauge>` in
 * `./react-native` — one gauge, two thin wrappers. Pass the current
 * theme `mode`; it defaults to light. Compute the `health` value with
 * `qrScanHealth(payload)` from the core.
 */
export function QrHealthGauge({ health, mode = "light", className, style }: QrHealthGaugeProps) {
  const s = qrHealthGaugeStyle(mode);
  const center = s.size / 2;
  const progress = (s.circumference * health.score) / 100;
  return (
    <span
      className={className}
      style={{
        position: "relative",
        display: "inline-flex",
        width: s.size,
        height: s.size,
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        ...style,
      }}
    >
      <svg width={s.size} height={s.size} viewBox={`0 0 ${s.size} ${s.size}`}>
        <circle
          cx={center}
          cy={center}
          r={s.radius}
          fill="none"
          stroke={s.trackColor}
          strokeWidth={s.stroke}
        />
        <circle
          cx={center}
          cy={center}
          r={s.radius}
          fill="none"
          stroke={health.color}
          strokeWidth={s.stroke}
          strokeLinecap="round"
          strokeDasharray={`${progress} ${s.circumference}`}
          transform={`rotate(-90 ${center} ${center})`}
        />
      </svg>
      <span
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: s.percent.color,
          fontSize: s.percent.fontSize,
          fontWeight: s.percent.fontWeight,
        }}
      >
        {health.score}
      </span>
    </span>
  );
}

// ---------------------------------------------------------------------------
// ContactCard
// ---------------------------------------------------------------------------

export type ContactCardProps = ContactCardPropsBase & {
  /** Light or dark — the package cannot read the site's theme. */
  mode?: ThemeMode;
  className?: string;
  style?: CSSProperties;
};

/**
 * The app's contact row, rendered as an avatar, name, job title and
 * company, with an optional flag badge, corner badge, trailing action
 * and footer. Same spec as the React Native `<ContactCard>` in
 * `./react-native` — one row, two thin wrappers. Pass the current
 * theme `mode`; it defaults to light.
 */
export function ContactCard({
  name,
  jobTitle,
  company,
  countryCode,
  avatarUri,
  badgeLabel,
  onPress,
  trailing,
  footer,
  mode = "light",
  className,
  style,
}: ContactCardProps) {
  const s = contactCardStyle(mode);
  const hasMeta = Boolean(jobTitle || company || footer);
  const body = (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: hasMeta ? "flex-start" : "center",
          gap: 10,
          ...(badgeLabel ? { paddingInlineEnd: s.badgedPaddingEnd } : null),
        }}
      >
        <div
          style={{
            position: "relative",
            width: s.avatarSize,
            height: s.avatarSize,
            flexShrink: 0,
          }}
        >
          <Avatar size={s.avatarSize} name={name} uri={avatarUri} mode={mode} />
          {countryCode ? (
            <span
              style={{
                position: "absolute",
                top: 0,
                insetInlineStart: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 4,
              }}
            >
              <Flag code={countryCode} size={s.flagSize} />
            </span>
          ) : null}
        </div>
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            // The outer div keeps the layout's direction, so the name aligns
            // with the row (right in RTL, left in LTR). The inner span picks
            // the bidi base from the content (see CompanyHandle) — putting
            // plaintext on the div itself would also flip its alignment.
            style={{
              color: s.name.color,
              fontSize: s.name.fontSize,
              lineHeight: `${s.name.lineHeight}px`,
              fontWeight: s.name.fontWeight,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ unicodeBidi: "plaintext" }}>{name}</span>
          </div>
          {jobTitle || company ? (
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                minWidth: 0,
              }}
            >
              {jobTitle ? (
                <span
                  style={{
                    unicodeBidi: "plaintext",
                    color: s.job.color,
                    fontSize: s.job.fontSize,
                    lineHeight: `${s.job.lineHeight}px`,
                    fontWeight: s.job.fontWeight,
                    flexShrink: 1,
                    minWidth: 0,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {jobTitle}
                </span>
              ) : null}
              {company ? (
                <CompanyHandle
                  company={company}
                  textStyle={{
                    color: s.company.color,
                    fontSize: s.company.fontSize,
                    lineHeight: `${s.company.lineHeight}px`,
                    fontWeight: s.company.fontWeight,
                  }}
                />
              ) : null}
            </div>
          ) : null}
          {footer}
        </div>
      </div>
    </div>
  );
  const badge = badgeLabel ? (
    <span
      role="img"
      aria-label={badgeLabel}
      style={{
        position: "absolute",
        top: 10,
        insetInlineEnd: 10,
        width: s.badge.width,
        height: s.badge.height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: s.badge.borderRadius,
        backgroundColor: s.badge.backgroundColor,
        pointerEvents: "none",
      }}
    >
      <Icon name="PhoneContact" size={s.badge.iconSize} color={s.badge.iconColor} />
    </span>
  ) : null;
  const cardStyle: CSSProperties = {
    position: "relative",
    width: "100%",
    minHeight: s.card.minHeight,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: s.card.gap,
    padding: s.card.padding,
    borderRadius: s.card.borderRadius,
    backgroundColor: s.card.backgroundColor,
    border: `${s.card.borderWidth}px solid ${s.card.borderColor}`,
    boxSizing: "border-box",
    ...style,
  };
  if (onPress) {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onPress}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onPress();
          }
        }}
        className={className}
        style={{ ...cardStyle, cursor: "pointer" }}
      >
        {body}
        {trailing}
        {badge}
      </div>
    );
  }
  return (
    <div className={className} style={cardStyle}>
      {body}
      {trailing}
      {badge}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ColorField
// ---------------------------------------------------------------------------

export type ColorFieldProps = ColorFieldPropsBase & {
  /** Light or dark — the package cannot read the site's theme. */
  mode?: ThemeMode;
  className?: string;
  style?: CSSProperties;
};

/**
 * The app's color field, rendered as a hex input with a live swatch.
 * Same spec as the React Native `<ColorField>` in `./react-native` —
 * one field, two thin wrappers. Pass the current theme `mode`; it
 * defaults to light. The swatch tap calls `onSwatchPress` — the app
 * opens its color-picker sheet there; the picker itself is an app
 * flow and is not in the package.
 */
export function ColorField({
  label,
  hint,
  value,
  placeholder,
  onChangeText,
  onSwatchPress,
  mode = "light",
  className,
  style,
}: ColorFieldProps) {
  const s = colorFieldStyle(mode, { value });
  return (
    <div
      className={className}
      style={{ display: "flex", flexDirection: "column", gap: 8, ...style }}
    >
      <style>{PLACEHOLDER_STYLE}</style>
      <label
        style={{
          color: s.label.color,
          fontSize: s.label.fontSize,
          lineHeight: `${s.label.lineHeight}px`,
          fontWeight: s.label.fontWeight,
        }}
      >
        {label}
      </label>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          minHeight: s.row.minHeight,
          paddingLeft: s.row.paddingHorizontal,
          paddingRight: s.row.paddingHorizontal,
          borderRadius: s.row.borderRadius,
          border: `${s.row.borderWidth}px solid ${s.row.borderColor}`,
          backgroundColor: s.row.backgroundColor,
          boxSizing: "border-box",
        }}
      >
        <button
          type="button"
          aria-label={label}
          onClick={onSwatchPress}
          style={{
            width: s.swatch.width,
            height: s.swatch.height,
            borderRadius: s.swatch.borderRadius,
            border: `${s.swatch.borderWidth}px solid ${s.swatch.borderColor}`,
            backgroundColor: s.swatch.backgroundColor,
            padding: 0,
            cursor: onSwatchPress ? "pointer" : "default",
            flexShrink: 0,
          }}
        />
        <input
          value={value}
          onChange={(e) => onChangeText(e.target.value.toUpperCase())}
          placeholder={placeholder}
          aria-label={label}
          className="karty-ui-input"
          style={{
            flex: 1,
            minWidth: 0,
            padding: 0,
            border: 0,
            outline: "none",
            background: "transparent",
            color: s.input.color,
            fontSize: s.input.fontSize,
            lineHeight: `${s.input.lineHeight}px`,
            fontWeight: s.input.fontWeight,
            fontFamily: "inherit",
            textTransform: "uppercase",
            ...({ "--karty-placeholder": s.placeholderColor } as CSSProperties),
          }}
        />
      </div>
      <div
        style={{
          color: s.hint.color,
          fontSize: s.hint.fontSize,
          lineHeight: `${s.hint.lineHeight}px`,
          fontWeight: s.hint.fontWeight,
        }}
      >
        {hint}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// BottomSheet
// ---------------------------------------------------------------------------

export type BottomSheetProps = BottomSheetPropsBase & {
  /** Light or dark — the package cannot read the site's theme. */
  mode?: ThemeMode;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  sheetStyle?: CSSProperties;
};

/**
 * The app's bottom sheet, rendered as a fixed overlay with a fading
 * backdrop and a sheet that springs up, slides down on close, and can
 * be dragged down from the grabber to dismiss. Same spec as the React
 * Native `<BottomSheet>` in `./react-native` — one sheet, two thin
 * wrappers. Pass the current theme `mode`; it defaults to light.
 * Escape closes it; the sheet stays mounted through the close
 * animation, then unmounts.
 */
export function BottomSheet({
  visible,
  onClose,
  safeAreaBottom = 0,
  mode = "light",
  children,
  className,
  style,
  sheetStyle,
}: BottomSheetProps) {
  const s = bottomSheetStyle(mode);
  const [mounted, setMounted] = useState(visible);
  const [open, setOpen] = useState(false);
  const [dragY, setDragY] = useState(0);
  const dragRef = useRef<{
    startY: number;
    lastY: number;
    lastT: number;
    velocity: number;
  } | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (visible) {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      setMounted(true);
      setDragY(0);
      requestAnimationFrame(() => setOpen(true));
    } else if (mounted) {
      setOpen(false);
      setDragY(0);
      closeTimer.current = setTimeout(() => setMounted(false), s.closeSlideMs);
    }
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, [visible, mounted, s.closeSlideMs]);

  useEffect(() => {
    if (!mounted) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [mounted, onClose]);

  if (!mounted) return null;

  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = {
      startY: e.clientY,
      lastY: e.clientY,
      lastT: performance.now(),
      velocity: 0,
    };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    const dy = e.clientY - d.startY;
    const now = performance.now();
    const dt = Math.max(1, now - d.lastT);
    d.velocity = (e.clientY - d.lastY) / dt;
    d.lastY = e.clientY;
    d.lastT = now;
    if (dy > 0) setDragY(dy);
  };
  const onPointerUp = () => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d) return;
    if (dragY > s.closeDistance || d.velocity > s.closeVelocity) onClose();
    else setDragY(0);
  };

  return (
    <div
      className={className}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        ...style,
      }}
    >
      <div
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: s.backdropColor,
          opacity: open ? 1 : 0,
          transition: `opacity ${open ? s.openBackdropMs : s.closeBackdropMs}ms ease`,
        }}
      />
      <div
        style={{
          position: "relative",
          width: "100%",
          maxHeight: s.sheet.maxHeight,
          display: "flex",
          flexDirection: "column",
          gap: s.sheet.gap,
          paddingTop: s.sheet.paddingTop,
          paddingLeft: s.sheet.paddingHorizontal,
          paddingRight: s.sheet.paddingHorizontal,
          paddingBottom: s.sheet.paddingBottomBase + safeAreaBottom,
          borderTopLeftRadius: s.sheet.borderTopLeftRadius,
          borderTopRightRadius: s.sheet.borderTopRightRadius,
          backgroundColor: s.sheet.backgroundColor,
          boxSizing: "border-box",
          transform:
            dragY > 0 ? `translateY(${dragY}px)` : open ? "translateY(0)" : "translateY(100%)",
          transition:
            dragY > 0
              ? "none"
              : `transform ${open ? 300 : s.closeSlideMs}ms cubic-bezier(0.2, 0.9, 0.3, 1)`,
          overflowY: "auto",
          ...sheetStyle,
        }}
      >
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          style={{
            alignSelf: "stretch",
            display: "flex",
            justifyContent: "center",
            paddingTop: s.grabberAreaPaddingVertical,
            paddingBottom: s.grabberAreaPaddingVertical,
            cursor: "grab",
            touchAction: "none",
          }}
        >
          <div
            style={{
              width: s.grabber.width,
              height: s.grabber.height,
              borderRadius: s.grabber.borderRadius,
              backgroundColor: s.grabber.backgroundColor,
            }}
          />
        </div>
        {children}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// KartyCard
// ---------------------------------------------------------------------------

export type KartyCardProps = KartyCardPropsBase & {
  /** Light or dark — the package cannot read the site's theme. */
  mode?: ThemeMode;
  className?: string;
  style?: CSSProperties;
};

/**
 * The app's card, rendered as a brand-colored panel with the name,
 * job, company, bio and QR button. Same spec as the React Native
 * `<KartyCard>` in `./react-native` — one card, two thin wrappers.
 * Pass the current theme `mode`; it defaults to light. The QR button
 * calls `onQrPress` — the app opens its branded-QR sheet there.
 */
export function KartyCard({
  name,
  jobTitle,
  company,
  notes,
  brandColor,
  foreground,
  borderColor,
  profileImage,
  badgeLabel,
  onPress,
  onQrPress,
  borderless,
  mode = "light",
  className,
  style,
}: KartyCardProps) {
  const [cardPressed, setCardPressed] = useState(false);
  const [qrPressed, setQrPressed] = useState(false);
  const s = kartyCardStyle(mode, {
    brandColor,
    foreground,
    borderColor,
    borderless,
    pressed: cardPressed,
  });
  const c = s.card;
  const onBrand = s.name.color;
  const cardStyle: CSSProperties = {
    position: "relative",
    width: "100%",
    height: c.height,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: c.padding,
    borderRadius: c.borderRadius,
    border: `${c.borderWidth}px solid ${c.borderColor}`,
    backgroundColor: c.backgroundColor,
    opacity: c.opacity,
    boxSizing: "border-box",
    overflow: "hidden",
    ...style,
  };
  const topRow = (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
      }}
    >
      <div
        style={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          gap: 4,
          ...(badgeLabel ? { paddingInlineEnd: s.badgedPaddingEnd } : null),
        }}
      >
        <div
          // The outer div keeps the layout's direction, so the name aligns
          // with the card (right in RTL, left in LTR). The inner span picks
          // the bidi base from the content (see CompanyHandle).
          style={{
            color: s.name.color,
            fontSize: s.name.fontSize,
            lineHeight: `${s.name.lineHeight}px`,
            fontWeight: s.name.fontWeight,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ unicodeBidi: "plaintext" }}>{name}</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
            minWidth: 0,
          }}
        >
          {jobTitle ? (
            <span
              style={{
                unicodeBidi: "plaintext",
                color: s.meta.color,
                fontSize: s.meta.fontSize,
                lineHeight: `${s.meta.lineHeight}px`,
                fontWeight: s.meta.fontWeight,
                flexShrink: 1,
                minWidth: 0,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {jobTitle}
            </span>
          ) : null}
          {company ? (
            <CompanyHandle
              company={company}
              textStyle={{
                color: s.meta.color,
                fontSize: s.meta.fontSize,
                lineHeight: `${s.meta.lineHeight}px`,
                fontWeight: s.meta.fontWeight,
              }}
            />
          ) : null}
        </div>
      </div>
      {!badgeLabel && profileImage ? (
        <Avatar
          size={s.avatarSize}
          name={name}
          uri={profileImage}
          color={onBrand}
          backgroundColor="transparent"
          mode={mode}
        />
      ) : null}
    </div>
  );
  const bottomRow = (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-end",
        gap: 16,
      }}
    >
      <div
        // The outer div keeps the layout's direction (see the name div
        // above); the inner span picks the bidi base from the content.
        style={{
          flex: 1,
          minWidth: 0,
          color: s.bio.color,
          fontSize: s.bio.fontSize,
          lineHeight: `${s.bio.lineHeight}px`,
          fontWeight: s.bio.fontWeight,
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        <span style={{ unicodeBidi: "plaintext" }}>{notes}</span>
      </div>
      {onQrPress ? (
        <button
          type="button"
          aria-label="Share card"
          onClick={(e) => {
            e.stopPropagation();
            onQrPress();
          }}
          onMouseDown={() => setQrPressed(true)}
          onMouseUp={() => setQrPressed(false)}
          onMouseLeave={() => setQrPressed(false)}
          style={{
            width: s.qrButton.width,
            height: s.qrButton.height,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 0,
            border: 0,
            background: "transparent",
            opacity: qrPressed ? s.qrButton.pressedOpacity : 1,
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          <Icon name="QrShare" size={s.qrButton.iconSize} color={onBrand} />
        </button>
      ) : (
        <div
          style={{
            width: s.qrButton.width,
            height: s.qrButton.height,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Icon name="QrShare" size={s.qrButton.iconSize} color={onBrand} />
        </div>
      )}
    </div>
  );
  const badge = badgeLabel ? (
    <span
      role="img"
      aria-label={badgeLabel}
      style={{
        position: "absolute",
        top: 10,
        insetInlineEnd: 10,
        width: s.badge.width,
        height: s.badge.height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: s.badge.borderRadius,
        backgroundColor: s.badge.backgroundColor,
        pointerEvents: "none",
      }}
    >
      <Icon name="PhoneContact" size={s.badge.iconSize} color={s.badge.iconColor} />
    </span>
  ) : null;
  if (onPress) {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onPress}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onPress();
          }
        }}
        onMouseDown={() => setCardPressed(true)}
        onMouseUp={() => setCardPressed(false)}
        onMouseLeave={() => setCardPressed(false)}
        className={className}
        style={{ ...cardStyle, cursor: "pointer" }}
      >
        {topRow}
        {bottomRow}
        {badge}
      </div>
    );
  }
  return (
    <div className={className} style={cardStyle}>
      {topRow}
      {bottomRow}
      {badge}
    </div>
  );
}
