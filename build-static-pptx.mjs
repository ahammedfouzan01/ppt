import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import JSZip from 'jszip';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const imgDir = path.join(root, 'public', 'images');
const outDir = path.join(root, 'public', 'downloads');
const tmpDir = '/tmp/jawahir-ppt-build';

fs.rmSync(tmpDir, { recursive: true, force: true });
fs.mkdirSync(tmpDir, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

function runConvert(args) {
  execFileSync('convert', args, { stdio: 'inherit' });
}

function toDataUri(filePath, mime) {
  const b64 = fs.readFileSync(filePath).toString('base64');
  return `data:${mime};base64,${b64}`;
}

// 1. Render crisp executive keynote backdrops & cropped photography with ImageMagick
const bgLightPath = path.join(tmpDir, 'bg-pro-light.jpg');
runConvert([
  '-size', '1600x900', 'gradient:#FDFCF9-#F1ECE0',
  '-stroke', 'rgba(176,138,52,0.58)', '-strokewidth', '2', '-fill', 'none',
  '-draw', 'polyline 22,40 22,22 40,22',
  '-draw', 'polyline 1560,22 1578,22 1578,40',
  '-draw', 'polyline 22,860 22,878 40,878',
  '-draw', 'polyline 1560,878 1578,878 1578,860',
  '-quality', '90', bgLightPath,
]);

const bgDarkPath = path.join(tmpDir, 'bg-pro-dark.jpg');
runConvert([
  '-size', '1600x900', 'gradient:#062920-#02140F',
  '-quality', '90', bgDarkPath,
]);

const bgHorizonPath = path.join(tmpDir, 'bg-pro-horizon.jpg');
runConvert([
  path.join(imgDir, 'resurrection-horizon.jpg'),
  '-resize', '1600x900^', '-gravity', 'center', '-extent', '1600x900',
  '-fill', '#031611', '-colorize', '52%',
  '-quality', '84', bgHorizonPath,
]);

const domeSidePath = path.join(tmpDir, 'pro-dome-side.jpg');
runConvert([
  path.join(imgDir, 'hero-dome.jpg'),
  '-resize', '680x920^', '-gravity', 'west', '-extent', '680x920+120+0',
  '-fill', '#03140F', '-colorize', '20%',
  '-quality', '86', domeSidePath,
]);

const lanternRailPath = path.join(tmpDir, 'lantern-rail.jpg');
runConvert([
  path.join(imgDir, 'lantern-grave.jpg'),
  '-resize', '540x760^', '-gravity', 'west', '-extent', '540x760+40+0',
  '-fill', '#03140F', '-colorize', '42%',
  '-quality', '84', lanternRailPath,
]);

const balanceMonoPath = path.join(tmpDir, 'pro-balance-mono.jpg');
runConvert([
  path.join(imgDir, 'balance-hall.jpg'),
  '-resize', '620x740^', '-gravity', 'center', '-extent', '620x740',
  '-fill', '#041E17', '-colorize', '74%',
  '-quality', '84', balanceMonoPath,
]);

const siratPanoPath = path.join(tmpDir, 'pro-sirat-pano.jpg');
runConvert([
  path.join(imgDir, 'sirat-pathway.jpg'),
  '-resize', '1400x260^', '-gravity', 'center', '-extent', '1400x260',
  '-fill', '#041E17', '-colorize', '64%',
  '-quality', '84', siratPanoPath,
]);

const kawtharBannerPath = path.join(tmpDir, 'kawthar-banner.jpg');
runConvert([
  path.join(imgDir, 'kawthar-paradise.jpg'),
  '-resize', '720x195^', '-gravity', 'south', '-extent', '720x195',
  '-fill', '#041913', '-colorize', '44%',
  '-quality', '84', kawtharBannerPath,
]);

const manuscriptThumbPath = path.join(tmpDir, 'manuscript-thumb.jpg');
runConvert([
  path.join(imgDir, 'manuscript-intro.jpg'),
  '-resize', '480x200^', '-gravity', 'center', '-extent', '480x200',
  '-fill', '#041913', '-colorize', '26%',
  '-quality', '84', manuscriptThumbPath,
]);

const paradiseDipPath = path.join(tmpDir, 'pro-paradise-dip.jpg');
runConvert([
  path.join(imgDir, 'kawthar-paradise.jpg'),
  '-resize', '760x520^', '-gravity', 'center', '-extent', '760x520',
  '-fill', '#031913', '-colorize', '72%',
  '-quality', '84', paradiseDipPath,
]);

const jahannamDipPath = path.join(tmpDir, 'pro-jahannam-dip.jpg');
runConvert([
  path.join(imgDir, 'jahannam-solemn.jpg'),
  '-resize', '760x520^', '-gravity', 'center', '-extent', '760x520',
  '-fill', '#100807', '-colorize', '74%',
  '-quality', '84', jahannamDipPath,
]);

// Crisp gold geometric balance scale emblem PNG
const balancePath = path.join(tmpDir, 'balance.png');
runConvert([
  '-size', '640x240', 'xc:none',
  '-stroke', '#A9832F', '-strokewidth', '5', '-fill', 'none',
  '-draw', 'line 66,80 574,80',
  '-stroke', '#876319', '-strokewidth', '6',
  '-draw', 'line 320,34 320,196',
  '-fill', '#0B3D2E', '-stroke', '#C8A24A', '-strokewidth', '3.5',
  '-draw', 'polygon 254,198 386,198 362,176 278,176',
  '-draw', 'polygon 320,56 344,80 320,104 296,80',
  '-stroke', '#A9832F', '-strokewidth', '3', '-fill', 'none',
  '-draw', 'line 574,84 526,152', '-draw', 'line 574,84 622,152',
  '-draw', 'line 66,84 18,152', '-draw', 'line 66,84 114,152',
  '-fill', '#0B3D2E', '-stroke', '#C8A24A', '-strokewidth', '3.5',
  '-draw', 'polygon 518,152 630,152 608,180 540,180',
  '-fill', '#271612', '-stroke', '#C68B49', '-strokewidth', '3.5',
  '-draw', 'polygon 10,152 122,152 100,180 32,180',
  '-fill', '#EBD69C', '-stroke', 'none',
  '-draw', 'circle 320,80 328,80',
  balancePath,
]);

// 1px transparent placeholder for assets unused in the Pro model
const tinyPngPath = path.join(tmpDir, 'tiny.png');
runConvert(['-size', '2x2', 'xc:none', tinyPngPath]);
const tiny = toDataUri(tinyPngPath, 'image/png');

const assets = {
  bgIvory: toDataUri(bgLightPath, 'image/jpeg'),
  bgEmerald: toDataUri(bgDarkPath, 'image/jpeg'),
  bgEmber: toDataUri(bgDarkPath, 'image/jpeg'),
  bgCoverRtl: toDataUri(bgDarkPath, 'image/jpeg'),
  bgCoverLtr: toDataUri(bgDarkPath, 'image/jpeg'),
  bgHorizonFull: toDataUri(bgHorizonPath, 'image/jpeg'),
  bgHorizonSoft: toDataUri(bgHorizonPath, 'image/jpeg'),
  bgDestinyEmerald: toDataUri(bgDarkPath, 'image/jpeg'),
  bgParadiseHero: toDataUri(paradiseDipPath, 'image/jpeg'),
  bgJahannamHero: toDataUri(jahannamDipPath, 'image/jpeg'),
  bgMosqueBackdrop: toDataUri(bgDarkPath, 'image/jpeg'),
  bgLanternBackdrop: toDataUri(bgDarkPath, 'image/jpeg'),
  bgBalanceBackdrop: toDataUri(bgDarkPath, 'image/jpeg'),
  bgSiratBackdrop: toDataUri(bgDarkPath, 'image/jpeg'),
  coverDomeArch: toDataUri(domeSidePath, 'image/jpeg'),
  mosqueArch: toDataUri(domeSidePath, 'image/jpeg'),
  lanternSideRail: toDataUri(lanternRailPath, 'image/jpeg'),
  siratSideRail: toDataUri(siratPanoPath, 'image/jpeg'),
  kawtharBanner: toDataUri(kawtharBannerPath, 'image/jpeg'),
  manuscriptThumb: toDataUri(manuscriptThumbPath, 'image/jpeg'),
  rosetteGold: tiny,
  rosetteEmber: tiny,
  dividerGold: tiny,
  dividerAntique: tiny,
  dividerEmber: tiny,
  balanceEmblem: toDataUri(balancePath, 'image/png'),
  bgProLight: toDataUri(bgLightPath, 'image/jpeg'),
  bgProDark: toDataUri(bgDarkPath, 'image/jpeg'),
  bgProHorizon: toDataUri(bgHorizonPath, 'image/jpeg'),
  proDomeSide: toDataUri(domeSidePath, 'image/jpeg'),
  proBalanceMonolith: toDataUri(balanceMonoPath, 'image/jpeg'),
  proSiratPanorama: toDataUri(siratPanoPath, 'image/jpeg'),
  proParadiseDiptych: toDataUri(paradiseDipPath, 'image/jpeg'),
  proJahannamDiptych: toDataUri(jahannamDipPath, 'image/jpeg'),
};

// 2. Bundle pure TS PPTX exporter via esbuild so text & layout are 100% single-sourced
const bundlePath = path.join(root, '.tmp-pptx-bundle.mjs');

await esbuild.build({
  stdin: {
    contents: `
      export { setPptVisualAssets } from './src/utils/pptxTheme.ts';
      export { buildProModelPptxBytes } from './src/utils/exportProPptx.ts';
    `,
    resolveDir: root,
    loader: 'ts',
  },
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: bundlePath,
  packages: 'external',
  plugins: [
    {
      name: 'react-stub',
      setup(build) {
        build.onResolve({ filter: /^react(\/jsx-runtime)?$/ }, () => ({
          path: 'react-stub',
          namespace: 'stub',
        }));
        build.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({
          contents: `
            export const createContext = () => ({});
            export const useContext = () => ({});
            export const useEffect = () => {};
            export const useState = (v) => [typeof v === 'function' ? v() : v, () => {}];
            export const jsx = () => null;
            export const jsxs = () => null;
            export const Fragment = () => null;
            export default { createContext, useContext, useEffect, useState };
          `,
          loader: 'js',
        }));
      },
    },
  ],
});

const { setPptVisualAssets, buildProModelPptxBytes } = await import(bundlePath);
setPptVisualAssets(assets);

const modes = ['ar', 'en', 'ml', 'ar-en', 'ar-ml', 'en-ml'];
for (const mode of modes) {
  const { filename, bytes } = await buildProModelPptxBytes({
    langMode: mode,
    includeTransitions: true,
    includeNotes: true,
  });
  const dest = path.join(outDir, filename);
  fs.writeFileSync(dest, bytes);

  // Verify generated OOXML package integrity
  const z = await JSZip.loadAsync(bytes);
  const slideFiles = Object.keys(z.files).filter((f) => /^ppt\/slides\/slide\d+\.xml$/.test(f));
  const noteFiles = Object.keys(z.files).filter((f) =>
    /^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(f)
  );
  const mediaFiles = Object.keys(z.files).filter((f) => f.startsWith('ppt/media/'));
  const s1Xml = await z.file('ppt/slides/slide1.xml').async('string');
  const presXml = await z.file('ppt/presentation.xml').async('string');
  const bad = ['NaN', 'undefined'].filter((t) => s1Xml.includes(t) || presXml.includes(t));
  const hasFade = s1Xml.includes('<p:fade/>');
  const isRtlFlag = presXml.includes('rtl="1"');
  console.log(
    `✓ ${filename} | ${(bytes.byteLength / 1024).toFixed(0)} KB | slides:${slideFiles.length} notes:${noteFiles.length} media:${mediaFiles.length} fade:${hasFade} rtl:${isRtlFlag} bad:${bad.length}`
  );
}

fs.rmSync(tmpDir, { recursive: true, force: true });
