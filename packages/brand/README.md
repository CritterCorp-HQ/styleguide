# @crittercorp/brand

Design tokens, the Mantine theme and the logos of the CritterCorp suite. The [styleguide](https://styleguide.crittercorp.app) explains how to use them and is built from this package.

## Install

```sh
pnpm add --save-exact @crittercorp/brand
```

Peer dependencies: `@mantine/core` 9 and `react` 19. The fonts come with the package.

## Use

```tsx
import "@mantine/core/styles.css";
import "@crittercorp/brand/fonts.css";
import "@crittercorp/brand/styles.css";
import { MantineProvider } from "@mantine/core";
import { cssVariablesResolver, themeFor } from "@crittercorp/brand";

<MantineProvider
  theme={themeFor("cats")}
  cssVariablesResolver={cssVariablesResolver}
  forceColorScheme="light"
>
  …
</MantineProvider>;
```

- `themeFor(slug)` returns the Mantine theme for `leeroy`, `budget`, `cats`, `hampster` or `orly`. Ink is the primary colour and the app's accent marks highlights.
- `cssVariablesResolver` sets the CSS variables a theme object can't: secondary text and placeholders with AA contrast, ink borders, accent hovers, and the `--house-*` variables that `styles.css` uses.
- `styles.css` defines the `--cc-*` custom properties (palette, roles, spacing, type, radius, shadow) and the focus and interaction rules of the theme's `cc-*` classes.
- `fonts.css` loads Inter 400 and 500 and Inter Tight 900 and 900 italic from Fontsource (Latin subset).
- `palette`, `neutral`, `values`, `roles`, `apps`, `cast`, `layout` and `css` hold the raw values; `contrast(a, b)` and `rgb(hex)` help to check them.
- `@crittercorp/brand/logos/ink.svg`, `paper.svg` and `favicon.svg` are the word mark on light and dark backgrounds and the favicon.

The suite is light only. Mascots and illustrations aren't part of the package; each app brings its own art.

## Versions

Pin the version exactly and let Dependabot propose updates. A changed token value or component style is a minor release. A removed or renamed export or token is a major one.

## License

The code is licensed under AGPL-3.0-or-later. The word mark and logos are all rights reserved. See [LICENSE](LICENSE) for both.
