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

- packages/brand is the npm package [@crittercorp/brand](packages/brand/README.md). The site depends on it through `workspace:*`, so the guide shows what is published. `pnpm dev`, `pnpm typecheck` and `pnpm build` build the package first.
- packages/brand/src/tokens.ts exports the palette, the warm neutral scale, semantic roles, apps, layout and type values. The package build writes the generated --cc-* properties and rules.css into dist/styles.css. The colour page calculates contrast from linearised sRGB.
- packages/brand/src/theme.ts exports themeFor(slug) and cssVariablesResolver for MantineProvider. Its cc-* classes are styled in rules.css. Mantine's gray is replaced by the warm neutral scale. The highlight scale keeps the original accent at index 6 and mixes towards white and black.
- packages/brand/logos contains standalone SVGs. A temporary Python script used FontTools to read the Latin Inter Tight 900 Italic WOFF2 from Fontsource, draw each glyph through SVGPathPen with the vertical axis flipped, advance by the glyph width minus 0.04 em and fit the viewBox to the path bounds. The favicon uses the same capital C.
- src/assets/cast and src/assets/examples pair PNGs with Markdown provenance. src/pages contains the specimens and usage notes. src/Gallery.tsx contains interactive demonstrations.
- src/pigments.ts holds the paint colours of the cast illustrations. They stay on the site.
- GitHub Actions checks and builds changes. On main it publishes dist to GitHub Pages. SITE_ORIGIN and SITE_BASE come from configure-pages and default to https://styleguide.crittercorp.app and /.

## Release the brand package

1. Raise `version` in packages/brand/package.json. A changed token value or component style is a minor release. A removed or renamed export or token is a major one.
2. Merge, then tag the merge commit with `brand-v<version>` and push the tag.
3. The release workflow checks that the tag matches the version, builds and publishes to npmjs.com with provenance. It uses npm trusted publishing, so no npm token is stored. On npmjs.com, the package's trusted publisher is CritterCorp-HQ/styleguide, workflow `release-brand.yml`, environment `npm`.

Apps pin the version exactly and Dependabot proposes updates.

## License

The site code is licensed under [AGPL-3.0-or-later](LICENSE). This includes the tokens and theme in `packages/brand/src/`, the Astro and React components, stylesheets and page implementation in `src/pages/`. The same license applies to the code in `packages/brand`.

All rights reserved for the guide’s content, including page texts, character descriptions, the word mark and logos in `packages/brand/logos/`, and the mascots, character sheets and illustrations in `src/assets/`. The license does not cover the CritterCorp name, the app names or their logos.
