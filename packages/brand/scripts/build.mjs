// Compiles src to ESM with declarations, writes styles.css from the tokens and the rules, copies
// fonts.css, and imports the result in plain Node, as a consumer without a bundler would.
import { execFileSync } from "node:child_process";
import { copyFileSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const dir = new URL("../", import.meta.url);
const dist = new URL("dist/", dir);
rmSync(dist, { recursive: true, force: true });
execFileSync("tsc", ["-p", "."], { cwd: dir, stdio: "inherit" });

const brand = await import(new URL("index.js", dist).href);
const rules = readFileSync(new URL("src/rules.css", dir), "utf8");
writeFileSync(new URL("styles.css", dist), `${brand.css}\n${rules}`);
copyFileSync(new URL("src/fonts.css", dir), new URL("fonts.css", dist));

for (const { slug } of brand.apps) {
  const theme = brand.themeFor(slug);
  const { light } = brand.cssVariablesResolver(theme);
  if (theme.other.accent !== brand.palette[slug] || !light["--mantine-color-dimmed"]) {
    throw new Error(`themeFor("${slug}") is incomplete`);
  }
}
