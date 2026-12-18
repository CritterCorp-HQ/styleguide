# Working on the styleguide

Use Leeroy area CC. Create a branch per change. End the PR title with the work identifier in parentheses and add a `type:` label. Squash merge.

Use Node from .node-version. Set `export COREPACK_ENABLE_DOWNLOAD_PROMPT=0`. Run `corepack pnpm install` and `corepack pnpm dev`. Before handing off, run `corepack pnpm check`, `corepack pnpm typecheck` and `corepack pnpm build`. Use `corepack pnpm fix` for Biome fixes.

Write English except for quoted language specimens. Keep brand values in packages/brand/src/tokens.ts; the site consumes @crittercorp/brand like an app does. Use ordinary CSS without utility frameworks. Ship browser JavaScript only in Mantine islands. Prefix internal page links with import.meta.env.BASE_URL. Use astro:assets for illustrations and keep provenance beside each source. Pin dependencies exactly and actions by SHA. Check desktop and narrow layouts in Chrome.
