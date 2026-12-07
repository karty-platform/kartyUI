import type { StyleProp, ViewStyle } from "react-native";
import { SvgXml } from "react-native-svg";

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
  style?: StyleProp<ViewStyle>;
};

/**
 * A Karty icon, rendered with react-native-svg. Same data as the web
 * `<Icon>` in `./react` — one icon set, two thin wrappers.
 */
export function Icon({ name, size = 24, width, height, color, style }: IconProps) {
  const def = icons[name];
  const attrs = Object.entries(def.attrs)
    .map(([k, v]) => `${k}="${v}"`)
    .join(" ");
  const xml =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${def.viewBox}"` +
    (attrs ? ` ${attrs}` : "") +
    `>${def.body}</svg>`;
  return (
    <SvgXml
      xml={xml}
      width={width ?? size}
      height={height ?? size}
      color={color}
      style={style}
    />
  );
}
