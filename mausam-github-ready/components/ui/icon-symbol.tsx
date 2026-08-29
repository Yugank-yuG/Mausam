// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

type IconMapping = Record<string, ComponentProps<typeof MaterialIcons>["name"]>;
type IconSymbolName = string;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  "house.fill": "home",
  "paperplane.fill": "send",
  "chevron.left.forwardslash.chevron.right": "code",
  "chevron.right": "chevron-right",
  "notifications": "notifications-none",
  "tune": "tune",
  "explore": "explore",
  "bookmark": "bookmark-outline",
  "location-on": "location-on",
  "arrow-forward": "arrow-forward",
  "add": "add",
  "close": "close",
  "check-circle": "check-circle",
  "lock-outline": "lock-outline",
  "add-location": "add-location",
  "remove-circle-outline": "remove-circle-outline",
  "info-outline": "info-outline",
  "partly-cloudy-day": "wb-cloudy",
  "wb-sunny": "wb-sunny",
  "cloud": "cloud",
  "grain": "grain",
  "ac-unit": "ac-unit",
  "waves": "waves",
  "air": "air",
  "visibility": "visibility",
  "water-drop": "water-drop",
  "directions-run": "directions-run",
  "flight-takeoff": "flight-takeoff",
  "family-restroom": "family-restroom",
  "yard": "yard",
  "directions-car": "directions-car",
  "celebration": "celebration",
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name] ?? "help-outline"} style={style} />;
}
