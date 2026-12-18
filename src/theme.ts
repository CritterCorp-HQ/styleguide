import {
  Alert,
  Badge,
  type CSSVariablesResolver,
  createTheme,
  Input,
  type MantineColorsTuple,
  Notification,
} from "@mantine/core";
import classes from "./theme.module.css";
import { type apps, neutral, palette, rgb, roles, values as v } from "./tokens";

const { ink, paper } = palette;
function shades(hex: string): MantineColorsTuple {
  return Array.from({ length: 10 }, (_, i) =>
    i === 6
      ? hex
      : `rgb(${rgb(hex)
          .map((n) => Math.round(i < 6 ? 255 - ((255 - n) * (i + 1)) / 7 : (n * (10 - i)) / 4))
          .join(",")})`,
  ) as unknown as MantineColorsTuple;
}
function inkAt(alpha: number) {
  return `rgb(${rgb(ink).join(" ")} / ${alpha})`;
}
const border = v.rule.replace("var(--cc-ink)", ink);
const shadow = v.shadow
  .replaceAll("var(--cc-space-xs)", v["space-xs"])
  .replace("var(--cc-ink)", ink);
const panel = { border, background: paper, color: ink, borderRadius: v["radius-card"] };
const surface = { styles: { root: panel } };
// Popover, Menu, HoverCard and the Combobox behind Select, Autocomplete and TagsInput.
const floating = {
  classNames: { dropdown: classes.floating },
  styles: { dropdown: { ...panel, boxShadow: shadow } },
};
const hover = { classNames: { root: classes.hover } };
const gap = 24;
function statusFill(color?: string) {
  return color && Object.hasOwn(roles, color) ? roles[color as keyof typeof roles] : undefined;
}
const statusScales = Object.fromEntries(
  Object.entries(roles).map(([name, value]) => [name, shades(value)]),
);
export function themeFor(slug: (typeof apps)[number]["slug"]) {
  const accent = palette[slug];
  return createTheme({
    fontFamily: v["font-family-body"],
    headings: { fontFamily: v["font-family-heading"], fontWeight: v["weight-heading"] },
    black: ink,
    white: paper,
    primaryColor: "ink",
    primaryShade: 6,
    respectReducedMotion: true,
    colors: {
      ...statusScales,
      gray: [...neutral] as unknown as MantineColorsTuple,
      ink: shades(ink),
      highlight: shades(accent),
    },
    other: { accent },
    defaultRadius: v["radius-card"],
    variantColorResolver: ({ variant, color }) => {
      const fill = statusFill(color);
      if (fill) return { background: fill, hover: fill, color: ink, border };

      const primary = variant === "filled";
      const flat = variant === "light" || variant === "gradient";
      return {
        background: primary
          ? ink
          : flat
            ? accent
            : ["transparent", "subtle"].includes(variant)
              ? "transparent"
              : paper,
        hover: primary ? ink : accent,
        color: primary ? paper : ink,
        border,
      };
    },
    components: {
      Button: {
        classNames: { root: classes.button },
        defaultProps: { radius: v["radius-pill"] },
        styles: { root: { fontFamily: v["font-family-heading"], fontWeight: 900 } },
      },
      Paper: surface,
      Card: { styles: { root: { ...panel, boxShadow: shadow } } },
      Input: Input.extend({
        classNames: { input: classes.input, wrapper: classes.field },
        styles: (_, { error }) => ({
          input: { border, backgroundColor: error ? roles.danger : paper, color: ink },
        }),
      }),
      InputWrapper: { styles: { error: { color: ink, fontWeight: 500 } } },
      Checkbox: { styles: { input: { border } } },
      Radio: { styles: { radio: { border } } },
      Switch: { classNames: { track: classes.track, thumb: classes.thumb } },
      Chip: { classNames: { label: classes.chip } },
      Pill: {
        styles: {
          root: { ...panel, borderRadius: v["radius-pill"], fontWeight: v["weight-medium"] },
        },
      },
      Badge: Badge.extend({
        defaultProps: { size: "sm" },
        classNames: { root: classes.badge },
        styles: (_, { color }) => ({
          root: { background: statusFill(color) ?? accent, color: ink, border },
        }),
      }),
      Alert: Alert.extend({
        defaultProps: { color: "info" },
        styles: (_, { color }) => ({
          root: { ...panel, background: statusFill(color) ?? roles.info },
          title: { color: ink },
          message: { color: ink },
          icon: { color: ink },
          closeButton: { color: ink },
        }),
      }),
      Notification: Notification.extend({
        defaultProps: { color: "info" },
        styles: (_, { color }) => ({
          root: { ...panel, background: statusFill(color) ?? roles.info },
          title: { color: ink },
          description: { color: ink },
          icon: { background: "transparent", color: ink },
          closeButton: { color: ink },
        }),
      }),
      SegmentedControl: {
        styles: { root: panel, indicator: { background: accent, border }, label: { color: ink } },
      },
      Modal: {
        defaultProps: { yOffset: gap },
        styles: {
          inner: { paddingBlock: gap },
          content: { ...panel, maxHeight: `calc(100dvh - ${2 * gap}px)`, overflowY: "auto" },
          header: { background: paper },
        },
      },
      Popover: floating,
      HoverCard: floating,
      Combobox: floating,
      Menu: { ...floating, classNames: { ...floating.classNames, item: classes.option } },
      Pagination: { styles: { control: { border } } },
      Tabs: {
        defaultProps: { color: ink },
        classNames: { list: classes.tabs, tab: classes.hover },
      },
      ActionIcon: hover,
      CloseButton: hover,
      NavLink: hover,
      Divider: { defaultProps: { color: ink, size: 2 } },
      Code: { styles: { root: { background: neutral[1], color: ink } } },
      Kbd: { styles: { root: { background: paper, color: ink, border } } },
      Table: { styles: { table: { fontVariantNumeric: "tabular-nums" } } },
    },
  });
}
export const theme = themeFor("leeroy");
// Pass with themeFor() to MantineProvider. Light only: the suite has no dark scheme.
export const cssVariablesResolver: CSSVariablesResolver = ({ other: { accent } }) => ({
  variables: {
    "--house-rule": border,
    "--house-accent": accent,
    "--house-disabled": palette.orly,
  },
  light: {
    "--mantine-color-dimmed": inkAt(0.7),
    "--mantine-color-placeholder": inkAt(0.65),
    "--mantine-color-default-border": ink,
    "--mantine-color-default-hover": accent,
  },
  dark: {},
});
