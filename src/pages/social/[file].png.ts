import { readFile } from "node:fs/promises";
import { palette } from "@crittercorp/brand";
import type { GetStaticPaths } from "astro";
import sharp from "sharp";
import { covers, profiles, variants } from "../../social";

export const getStaticPaths = (() => [
  ...profiles.map(({ id, art }) => ({
    params: { file: id },
    props: { width: 1024, height: 1024, art, named: true },
  })),
  ...covers.flatMap(({ id, width, height }) =>
    variants.map((variant) => ({
      params: { file: `${id}-${variant}` },
      props: { width, height, art: "cover", named: variant === "named" },
    })),
  ),
]) satisfies GetStaticPaths;

type Props = ReturnType<typeof getStaticPaths>[number]["props"];

export async function GET({ props: { width, height, art, named } }: { props: Props }) {
  const profile = art !== "cover";
  const wide = width > height;
  const manager = art === "manager";
  const background = manager
    ? palette.leeroy
    : profile
      ? palette.paper
      : wide
        ? palette.cats
        : palette.hampster;
  const scene = manager
    ? sharp("src/assets/cast/manager.png").extract({ left: 960, top: 510, width: 519, height: 477 })
    : sharp("src/assets/examples/home-kitchen.png");
  const { data, info } = await scene
    .resize({
      width: Math.round(width * (wide ? 0.48 : 0.94)),
      height: Math.round(height * (profile ? 0.53 : wide ? 0.96 : named ? 0.68 : 0.94)),
      fit: "inside",
    })
    .toBuffer({ resolveWithObject: true });
  const sceneTop = Math.round(
    profile ? height * 0.055 : (height - info.height) / 2 + (named && !wide ? width * 0.12 : 0),
  );
  const layers = [
    {
      input: data,
      left: Math.round(width * (wide && named ? 0.75 : 0.5) - info.width / 2),
      top: sceneTop,
    },
  ];
  if (named) {
    const size = Math.round(width * (wide ? 0.42 : profile ? 0.81 : 0.76));
    const logo = await readFile("packages/brand/logos/ink.svg", "utf8");
    const mark = await sharp(Buffer.from(logo.replace("<svg ", `<svg width="${size}" `)))
      .png()
      .toBuffer({ resolveWithObject: true });
    layers.push({
      input: mark.data,
      left: Math.round(width * (wide ? 0.28 : 0.5) - size / 2),
      top: Math.round(
        profile ? height * 0.62 : wide ? (height - mark.info.height) / 2 : sceneTop - width * 0.24,
      ),
    });
  }
  const png = await sharp({ create: { width, height, channels: 3, background } })
    .composite(layers)
    .png({ palette: true })
    .toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
