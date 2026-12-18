import { createTheme, type MantineColorsTuple } from "@mantine/core";
import classes from "./theme.module.css";
import { type apps, palette, rgb, values as v } from "./tokens";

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
const border = v.rule.replace("var(--cc-ink)", ink);
const panel = { border, background: paper, color: ink, borderRadius: v["radius-card"] };
const surface = { styles: { root: panel } };
const control = {
  classNames: { input: classes.input },
  styles: { input: { "--house-rule": border, border, backgroundColor: paper, color: ink } },
};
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
    colors: { ink: shades(ink), highlight: shades(accent) },
    other: { accent },
    defaultRadius: v["radius-card"],
    variantColorResolver: ({ variant }) => {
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
        styles: {
          root: {
            "--house-disabled": palette.orly,
            fontFamily: v["font-family-heading"],
            fontWeight: 900,
          },
        },
      },
      Paper: surface,
      Card: {
        styles: {
          root: {
            ...panel,
            boxShadow: v.shadow
              .replaceAll("var(--cc-space-xs)", v["space-xs"])
              .replace("var(--cc-ink)", ink),
          },
        },
      },
      Input: control,
      Checkbox: { styles: { input: { border } } },
      Radio: { styles: { radio: { border } } },
      Switch: { styles: { track: { border } } },
      Badge: { styles: { root: { background: accent, color: ink, border } } },
      Alert: {
        styles: {
          root: { ...panel, background: accent },
          title: { color: ink },
          message: { color: ink },
        },
      },
      Notification: { styles: { root: panel, description: { color: ink } } },
      SegmentedControl: {
        styles: { root: panel, indicator: { background: accent, border }, label: { color: ink } },
      },
      Modal: { styles: { content: panel, header: { background: paper } } },
      Menu: { styles: { dropdown: panel } },
      Pagination: { styles: { control: { border } } },
      Tabs: { defaultProps: { color: ink } },
    },
  });
}
export const theme = themeFor("leeroy");
