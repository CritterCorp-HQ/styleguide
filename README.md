# CritterCorp styleguide

[Browse the guide](https://styleguide.crittercorp.app). This is the brand reference for the website and all five apps. Astro builds static English pages. Only the Mantine gallery hydrates React.

## Develop

Use Node from .node-version and Corepack with the pinned pnpm version.

```sh
export COREPACK_ENABLE_DOWNLOAD_PROMPT=0
corepack pnpm install
corepack pnpm dev
corepack pnpm check
corepack pnpm typecheck
corepack pnpm build
```

## Source

- src/tokens.ts exports the palette, semantic roles, apps, layout and type values. src/Guide.astro emits the generated --cc-* properties at build time. The colour page calculates contrast from linearised sRGB.
- src/theme.ts imports theme.module.css for focus and interaction states. It exports theme, themeFor(slug) and cssVariablesResolver for MantineProvider. Mantine's gray is replaced by the warm neutral scale from tokens.ts. The highlight scale keeps the original accent at index 6 and mixes towards white and black. Bundle Inter and Inter Tight with the consuming app. No npm package is published yet.
- src/logos contains standalone SVGs. A temporary Python script used FontTools to read the Latin Inter Tight 900 Italic WOFF2 from Fontsource, draw each glyph through SVGPathPen with the vertical axis flipped, advance by the glyph width minus 0.04 em and fit the viewBox to the path bounds. The favicon uses the same capital C.
- src/assets/cast and src/assets/examples pair PNGs with Markdown provenance. src/pages contains the specimens and usage notes. src/Gallery.tsx contains interactive demonstrations.
- GitHub Actions checks and builds changes. On main it publishes dist to GitHub Pages. SITE_ORIGIN and SITE_BASE come from configure-pages and default to https://styleguide.crittercorp.app and /.

## License

The site code is licensed under [AGPL-3.0-or-later](LICENSE). This includes `src/tokens.ts`, `src/theme.ts`, the Astro and React components, stylesheets and page implementation in `src/pages/`. The same license will apply to the code in the planned brand package.

All rights reserved for the guide’s content, including page texts, character descriptions, the word mark and logos in `src/logos/`, and the mascots, character sheets and illustrations in `src/assets/`. The license does not cover the CritterCorp name, the app names or their logos.
