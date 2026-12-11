import type PptxGenJS from 'pptxgenjs';
import JSZip from 'jszip';
import {
  formatDigits,
  LANGUAGE_OPTIONS,
  UI_COPY,
  type BaseLang,
  type LanguageMode,
  type LanguageOption,
  type TriText,
} from '../i18n/LanguageContext';
import type { SlideTheme } from '../components/IslamicOrnaments';

export const SLIDE_W = 13.333;
export const SLIDE_H = 7.5;

export const PALETTE = {
  forest950: '03140F',
  forest900: '041913',
  forest850: '062119',
  emerald900: '082E23',
  emerald800: '0B3D2E',
  emerald700: '10523E',
  gold100: 'FAF0CE',
  gold200: 'EBD69C',
  gold300: 'DEC072',
  gold400: 'C8A24A',
  gold450: 'A9832F',
  gold600: '876319',
  gold700: '6B4E12',
  ivory50: 'FCF9F3',
  ivory100: 'F6F0E4',
  ivory200: 'EDE3CE',
  ivoryCard: 'FFFDF8',
  ivoryTint: 'F2EBDC',
  ivoryHeaderLine: 'D8C9A7',
  inkDark: '0E2920',
  inkBody: '15352A',
  inkMuted: '325548',
  creamText: 'FAF5EA',
  creamSoft: 'EFE6D3',
  obsidian950: '0E0807',
  obsidian900: '1C100D',
  obsidian800: '261511',
  obsidianHead: '2D1814',
  emberText: 'F5DCBA',
  emberSoft: 'EBDAC5',
  emberGold: 'C68B49',
  emberDark: '6B3325',
  emberLabel: '5E382E',
  mintAccent: '8FD1B5',
} as const;

export interface LangCtx {
  mode: LanguageMode;
  option: LanguageOption;
  primary: BaseLang;
  secondary?: BaseLang;
  isMixed: boolean;
  isRtl: boolean;
}

export function getLangCtx(mode: LanguageMode): LangCtx {
  const option = LANGUAGE_OPTIONS.find((o) => o.id === mode) ?? LANGUAGE_OPTIONS[0];
  return {
    mode,
    option,
    primary: option.primary,
    secondary: option.secondary,
    isMixed: Boolean(option.secondary),
    isRtl: option.dir === 'rtl',
  };
}

/** Returns PowerPoint-friendly font typeface with reliable complex script shaping. */
export function pptFont(lang: BaseLang, role: 'display' | 'body' | 'ui' = 'body'): string {
  if (lang === 'ar') {
    if (role === 'display') return 'Amiri';
    if (role === 'ui') return 'Tahoma';
    return 'Traditional Arabic';
  }
  if (lang === 'ml') {
    return 'Nirmala UI';
  }
  if (role === 'display') return 'Georgia';
  return 'Calibri';
}

export function pptLangCode(lang: BaseLang): string {
  if (lang === 'ar') return 'ar-SA';
  if (lang === 'ml') return 'ml-IN';
  return 'en-US';
}

/**
 * Mirrors an LTR box offset `x` (measured from the leading edge) into PowerPoint coordinates
 * measured from the left edge of the 13.333" slide.
 */
export function leadX(isRtl: boolean, insetFromLead: number, width: number): number {
  return isRtl ? Number((SLIDE_W - insetFromLead - width).toFixed(4)) : insetFromLead;
}

/** Builds clean multi-paragraph bidi TextProps[] for single or mixed bilingual display. */
export function buildBiRuns(
  ctx: LangCtx,
  text: TriText,
  opts: {
    role?: 'display' | 'body' | 'ui';
    align?: 'lead' | 'center';
    primaryColor: string;
    secondaryColor: string;
    primarySize: { ar: number; en: number; ml: number };
    secondarySize?: { ar: number; en: number; ml: number };
    boldPrimary?: boolean;
    boldSecondary?: boolean;
    italicEnSecondary?: boolean;
    italicEnPrimary?: boolean;
    paraSpaceAfter?: number;
    lineSpacingMultiple?: number;
    primaryPrefix?: Partial<Record<BaseLang, string>>;
    secondaryPrefix?: Partial<Record<BaseLang, string>>;
    prefixColor?: string;
    richPrimary?: Partial<Record<BaseLang, PptxGenJS.TextProps[]>>;
  }
): PptxGenJS.TextProps[] {
  const {
    role = 'body',
    align = 'lead',
    primaryColor,
    secondaryColor,
    primarySize,
    secondarySize,
    boldPrimary = false,
    boldSecondary = false,
    italicEnSecondary = role === 'display',
    italicEnPrimary = false,
    paraSpaceAfter = 4,
    lineSpacingMultiple = 1.18,
    primaryPrefix,
    secondaryPrefix,
    prefixColor = PALETTE.gold450,
    richPrimary,
  } = opts;

  const { primary, secondary, isMixed } = ctx;
  const pIsRtl = primary === 'ar';
  const pAlign: 'left' | 'right' | 'center' =
    align === 'center' ? 'center' : pIsRtl ? 'right' : 'left';
  const pFont = pptFont(primary, role);
  const pSz = primarySize[primary];
  const pLang = pptLangCode(primary);
  const pLineMultiple = primary === 'ml' ? Math.max(lineSpacingMultiple, 1.24) : lineSpacingMultiple;

  const runs: PptxGenJS.TextProps[] = [];
  const customRuns = richPrimary?.[primary];

  if (customRuns && customRuns.length > 0) {
    customRuns.forEach((r, idx) => {
      const isLast = idx === customRuns.length - 1;
      runs.push({
        text: r.text,
        options: {
          fontFace: pFont,
          fontSize: pSz,
          color: primaryColor,
          bold: boldPrimary,
          italic: italicEnPrimary && primary === 'en',
          lang: pLang,
          rtlMode: pIsRtl,
          align: pAlign,
          lineSpacingMultiple: pLineMultiple,
          ...r.options,
          breakLine: isLast ? isMixed : r.options?.breakLine,
          paraSpaceAfter: isLast && isMixed ? paraSpaceAfter : r.options?.paraSpaceAfter,
        },
      });
    });
  } else {
    const pPref = primaryPrefix?.[primary];
    if (pPref) {
      runs.push({
        text: `${pPref} `,
        options: {
          fontFace: pFont,
          fontSize: pSz,
          color: prefixColor,
          bold: true,
          lang: pLang,
          rtlMode: pIsRtl,
          align: pAlign,
          lineSpacingMultiple: pLineMultiple,
        },
      });
    }
    runs.push({
      text: text[primary],
      options: {
        fontFace: pFont,
        fontSize: pSz,
        color: primaryColor,
        bold: boldPrimary,
        italic: italicEnPrimary && primary === 'en',
        lang: pLang,
        rtlMode: pIsRtl,
        align: pAlign,
        lineSpacingMultiple: pLineMultiple,
        breakLine: isMixed,
        paraSpaceAfter: isMixed ? paraSpaceAfter : 0,
      },
    });
  }

  if (isMixed && secondary) {
    const sIsRtl = secondary === 'ar';
    const sAlign: 'left' | 'right' | 'center' =
      align === 'center' ? 'center' : sIsRtl ? 'right' : 'left';
    const sFont = pptFont(secondary, role === 'display' && secondary === 'en' ? 'display' : role);
    const sSz = secondarySize
      ? secondarySize[secondary]
      : Math.max(9.5, Math.round(primarySize[secondary] * 0.78));
    const sLang = pptLangCode(secondary);
    const sLineMultiple = secondary === 'ml' ? 1.24 : 1.15;

    const sPref = secondaryPrefix?.[secondary];
    if (sPref) {
      runs.push({
        text: `${sPref} `,
        options: {
          fontFace: sFont,
          fontSize: sSz,
          color: prefixColor,
          bold: true,
          lang: sLang,
          rtlMode: sIsRtl,
          align: sAlign,
          lineSpacingMultiple: sLineMultiple,
          paraSpaceBefore: 1,
        },
      });
    }
    runs.push({
      text: text[secondary],
      options: {
        fontFace: sFont,
        fontSize: sSz,
        color: secondaryColor,
        bold: boldSecondary,
        italic: italicEnSecondary && secondary === 'en',
        lang: sLang,
        rtlMode: sIsRtl,
        align: sAlign,
        lineSpacingMultiple: sLineMultiple,
        paraSpaceBefore: 1,
      },
    });
  }

  return runs;
}

/* ──────────────────────────────────────────────────────────────────────────
   HIGH-DPI HTML5 CANVAS ARTWORK & ORNAMENT COMPOSITOR
   ────────────────────────────────────────────────────────────────────────── */

function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function loadHtmlImage(src: string): Promise<HTMLImageElement | null> {
  const tryLoad = (url: string): Promise<HTMLImageElement | null> =>
    new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });

  return tryLoad(src).then((first) => {
    if (first) return first;
    if (src.startsWith('/')) return tryLoad(`.${src}`);
    return null;
  });
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  fx = 0.5,
  fy = 0.5,
  alpha = 1
) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;
  const scale = Math.max(dw / iw, dh / ih);
  const sw = dw / scale;
  const sh = dh / scale;
  const sx = Math.max(0, Math.min(iw - sw, (iw - sw) * fx));
  const sy = Math.max(0, Math.min(ih - sh, (ih - sh) * fy));
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  ctx.restore();
}

function drawIslamicPattern(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  strokeStyle: string,
  tileSize = 96
) {
  const [tile, tctx] = createCanvas(tileSize, tileSize);
  const s = tileSize / 96;
  tctx.scale(s, s);
  tctx.strokeStyle = strokeStyle;
  tctx.lineWidth = 0.7;

  tctx.beginPath();
  tctx.moveTo(48, 0);
  tctx.lineTo(60, 36);
  tctx.lineTo(96, 48);
  tctx.lineTo(60, 60);
  tctx.lineTo(48, 96);
  tctx.lineTo(36, 60);
  tctx.lineTo(0, 48);
  tctx.lineTo(36, 36);
  tctx.closePath();
  tctx.stroke();

  tctx.beginPath();
  tctx.moveTo(14.06, 14.06);
  tctx.lineTo(48, 26);
  tctx.lineTo(81.94, 14.06);
  tctx.lineTo(70, 48);
  tctx.lineTo(81.94, 81.94);
  tctx.lineTo(48, 70);
  tctx.lineTo(14.06, 81.94);
  tctx.lineTo(26, 48);
  tctx.closePath();
  tctx.stroke();

  for (const [cx, cy] of [
    [48, 48],
    [0, 0],
    [96, 0],
    [0, 96],
    [96, 96],
  ]) {
    tctx.beginPath();
    tctx.arc(cx, cy, 12, 0, Math.PI * 2);
    tctx.stroke();
  }

  const pattern = ctx.createPattern(tile, 'repeat');
  if (pattern) {
    ctx.save();
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  rTop: number,
  rBot = rTop
) {
  ctx.beginPath();
  ctx.moveTo(x + rTop, y);
  ctx.lineTo(x + w - rTop, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rTop);
  ctx.lineTo(x + w, y + h - rBot);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rBot, y + h);
  ctx.lineTo(x + rBot, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rBot);
  ctx.lineTo(x, y + rTop);
  ctx.quadraticCurveTo(x, y, x + rTop, y);
  ctx.closePath();
}

function drawArchitecturalFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rgb: string
) {
  const m1 = Math.round(w * 0.0135);
  const m2 = Math.round(w * 0.0185);
  ctx.save();
  ctx.strokeStyle = `rgba(${rgb}, 0.42)`;
  ctx.lineWidth = 1.5;
  drawRoundedRectPath(ctx, m1, m1, w - m1 * 2, h - m1 * 2, 7);
  ctx.stroke();

  ctx.strokeStyle = `rgba(${rgb}, 0.2)`;
  ctx.lineWidth = 1;
  drawRoundedRectPath(ctx, m2, m2, w - m2 * 2, h - m2 * 2, 5);
  ctx.stroke();

  // Four corner Islamic filigrees
  const sz = Math.round(w * 0.032);
  const corners: [number, number, number, number][] = [
    [m1, m1, 1, 1],
    [w - m1, m1, -1, 1],
    [m1, h - m1, 1, -1],
    [w - m1, h - m1, -1, -1],
  ];
  for (const [cx, cy, sx, sy] of corners) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sx, sy);
    ctx.strokeStyle = `rgba(${rgb}, 0.82)`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, sz);
    ctx.lineTo(0, sz * 0.25);
    ctx.quadraticCurveTo(0, 0, sz * 0.25, 0);
    ctx.lineTo(sz, 0);
    ctx.stroke();

    ctx.fillStyle = `rgba(${rgb}, 0.65)`;
    ctx.beginPath();
    ctx.moveTo(7, 7);
    ctx.lineTo(15, 7);
    ctx.lineTo(11.5, 11.5);
    ctx.lineTo(7, 15);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

export function drawRosette(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string,
  filledCore = false,
  lineWidth = 2.2
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;

  const side = r * 1.18;
  ctx.strokeRect(-side / 2, -side / 2, side, side);
  ctx.save();
  ctx.rotate(Math.PI / 4);
  ctx.strokeRect(-side / 2, -side / 2, side, side);
  ctx.restore();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.17, 0, Math.PI * 2);
  if (filledCore) {
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.35;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.stroke();
  ctx.restore();
}

export interface PptVisualAssets {
  bgIvory: string;
  bgEmerald: string;
  bgEmber: string;
  bgCoverRtl: string;
  bgCoverLtr: string;
  bgHorizonFull: string;
  bgHorizonSoft: string;
  bgDestinyEmerald: string;
  bgParadiseHero: string;
  bgJahannamHero: string;
  bgMosqueBackdrop: string;
  bgLanternBackdrop: string;
  bgBalanceBackdrop: string;
  bgSiratBackdrop: string;
  coverDomeArch: string;
  mosqueArch: string;
  lanternSideRail: string;
  siratSideRail: string;
  kawtharBanner: string;
  manuscriptThumb: string;
  rosetteGold: string;
  rosetteEmber: string;
  dividerGold: string;
  dividerAntique: string;
  dividerEmber: string;
  balanceEmblem: string;
  bgProLight: string;
  bgProDark: string;
  bgProHorizon: string;
  proDomeSide: string;
  proBalanceMonolith: string;
  proSiratPanorama: string;
  proParadiseDiptych: string;
  proJahannamDiptych: string;
}

let cachedAssetsPromise: Promise<PptVisualAssets> | null = null;

function makeRosetteDataUrl(color: string, filledCore: boolean): string {
  const [c, ctx] = createCanvas(180, 180);
  drawRosette(ctx, 90, 90, 74, color, filledCore, 4.2);
  return c.toDataURL('image/png');
}

function makeDividerDataUrl(colorHex: string): string {
  const [c, ctx] = createCanvas(640, 40);
  const g1 = ctx.createLinearGradient(0, 20, 294, 20);
  g1.addColorStop(0, 'rgba(200,162,74,0)');
  g1.addColorStop(1, colorHex);
  ctx.strokeStyle = g1;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.lineTo(294, 20);
  ctx.stroke();

  const g2 = ctx.createLinearGradient(346, 20, 640, 20);
  g2.addColorStop(0, colorHex);
  g2.addColorStop(1, 'rgba(200,162,74,0)');
  ctx.strokeStyle = g2;
  ctx.beginPath();
  ctx.moveTo(346, 20);
  ctx.lineTo(640, 20);
  ctx.stroke();

  ctx.save();
  ctx.translate(320, 20);
  ctx.strokeStyle = colorHex;
  ctx.lineWidth = 2.2;
  ctx.strokeRect(-8, -8, 16, 16);
  ctx.rotate(Math.PI / 4);
  ctx.strokeRect(-8, -8, 16, 16);
  ctx.fillStyle = colorHex;
  ctx.beginPath();
  ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  return c.toDataURL('image/png');
}

function makeBalanceDataUrl(): string {
  const [c, ctx] = createCanvas(640, 240);
  ctx.scale(2.22, 2.22);
  ctx.translate(4, 8);

  // Beam
  ctx.strokeStyle = '#A9832F';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(26, 30);
  ctx.lineTo(254, 30);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(200,162,74,0.65)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(60, 25);
  ctx.lineTo(220, 25);
  ctx.stroke();

  // Pillar
  ctx.strokeStyle = '#876319';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(140, 11);
  ctx.lineTo(140, 82);
  ctx.stroke();

  // Base
  ctx.fillStyle = '#0B3D2E';
  ctx.strokeStyle = '#C8A24A';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(110, 83);
  ctx.lineTo(170, 83);
  ctx.lineTo(159, 73);
  ctx.lineTo(121, 73);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Fulcrum diamond
  ctx.save();
  ctx.translate(140, 30);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#0B3D2E';
  ctx.strokeStyle = '#C8A24A';
  ctx.lineWidth = 1.8;
  ctx.fillRect(-9.5, -9.5, 19, 19);
  ctx.strokeRect(-9.5, -9.5, 19, 19);
  ctx.restore();

  ctx.fillStyle = '#EBD69C';
  ctx.beginPath();
  ctx.arc(140, 30, 3.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#C8A24A';
  ctx.beginPath();
  ctx.arc(140, 9.5, 3.4, 0, Math.PI * 2);
  ctx.fill();

  // Right pan (Emerald)
  const drawPan = (px: number, fillHex: string, strokeHex: string) => {
    ctx.fillStyle = '#A9832F';
    ctx.beginPath();
    ctx.arc(px, 30, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#A9832F';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(px, 33);
    ctx.lineTo(px - 21, 62);
    ctx.moveTo(px, 33);
    ctx.lineTo(px + 21, 62);
    ctx.stroke();

    ctx.fillStyle = fillHex;
    ctx.strokeStyle = strokeHex;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(px - 25, 62);
    ctx.lineTo(px + 25, 62);
    ctx.quadraticCurveTo(px + 18, 77, px, 77);
    ctx.quadraticCurveTo(px - 18, 77, px - 25, 62);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  drawPan(254, '#0B3D2E', '#C8A24A');
  drawPan(26, '#271612', '#C68B49');

  return c.toDataURL('image/png');
}

function makeMasterBg(theme: SlideTheme): string {
  const W = 1600;
  const H = 900;
  const [c, ctx] = createCanvas(W, H);

  const grad = ctx.createLinearGradient(0, 0, W, H);
  if (theme === 'ivory') {
    grad.addColorStop(0, '#FCF9F3');
    grad.addColorStop(0.55, '#F6F0E4');
    grad.addColorStop(1, '#EDE3CE');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    drawIslamicPattern(ctx, W, H, 'rgba(169, 131, 47, 0.08)', 110);
    drawArchitecturalFrame(ctx, W, H, '169, 131, 47');
  } else if (theme === 'ember') {
    grad.addColorStop(0, '#1C100D');
    grad.addColorStop(0.5, '#120A08');
    grad.addColorStop(1, '#0B0605');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    drawIslamicPattern(ctx, W, H, 'rgba(198, 139, 73, 0.09)', 110);
    drawArchitecturalFrame(ctx, W, H, '198, 139, 73');
  } else {
    grad.addColorStop(0, '#0A3A2C');
    grad.addColorStop(0.52, '#06241B');
    grad.addColorStop(1, '#03140F');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    drawIslamicPattern(ctx, W, H, 'rgba(200, 162, 74, 0.1)', 110);
    drawArchitecturalFrame(ctx, W, H, '200, 162, 74');
  }

  return c.toDataURL('image/jpeg', 0.9);
}

function makePhotoBackdrop(
  img: HTMLImageElement | null,
  baseTheme: SlideTheme,
  imgAlpha: number,
  fy: number,
  scrim: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  patternAlpha = 0.075
): string {
  const W = 1600;
  const H = 900;
  const [c, ctx] = createCanvas(W, H);
  ctx.fillStyle =
    baseTheme === 'ember' ? '#0E0807' : baseTheme === 'ivory' ? '#F6F0E4' : '#03140F';
  ctx.fillRect(0, 0, W, H);
  if (img) drawImageCover(ctx, img, 0, 0, W, H, 0.5, fy, imgAlpha);
  scrim(ctx, W, H);
  const rgb = baseTheme === 'ember' ? '198, 139, 73' : '200, 162, 74';
  drawIslamicPattern(ctx, W, H, `rgba(${rgb}, ${patternAlpha})`, 110);
  drawArchitecturalFrame(ctx, W, H, rgb);
  return c.toDataURL('image/jpeg', 0.88);
}

function makeArchedImage(img: HTMLImageElement | null, fx: number): string {
  const W = 640;
  const H = 880;
  const [c, ctx] = createCanvas(W, H);
  const pad = 6;
  const archR = (W - pad * 2) / 2;

  const traceArch = (inset: number, rBot: number) => {
    const x = inset;
    const y = inset;
    const w = W - inset * 2;
    const h = H - inset * 2;
    const rTop = archR - (inset - pad);
    ctx.beginPath();
    ctx.moveTo(x, y + rTop);
    ctx.arc(x + w / 2, y + rTop, rTop, Math.PI, 0, false);
    ctx.lineTo(x + w, y + h - rBot);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rBot, y + h);
    ctx.lineTo(x + rBot, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rBot);
    ctx.closePath();
  };

  ctx.save();
  traceArch(pad, 26);
  ctx.clip();
  ctx.fillStyle = '#06241B';
  ctx.fillRect(0, 0, W, H);
  if (img) drawImageCover(ctx, img, pad, pad, W - pad * 2, H - pad * 2, fx, 0.5, 1);

  const vg = ctx.createLinearGradient(0, 0, 0, H);
  vg.addColorStop(0, 'rgba(3,20,15,0.22)');
  vg.addColorStop(0.58, 'rgba(3,20,15,0.08)');
  vg.addColorStop(1, 'rgba(3,20,15,0.92)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  traceArch(pad, 26);
  ctx.strokeStyle = 'rgba(200,162,74,0.75)';
  ctx.lineWidth = 4;
  ctx.stroke();

  traceArch(pad + 14, 18);
  ctx.strokeStyle = 'rgba(235,214,156,0.34)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  return c.toDataURL('image/png');
}

function makeSideRailImage(
  img: HTMLImageElement | null,
  fx: number,
  imgAlpha: number
): string {
  const W = 540;
  const H = 760;
  const [c, ctx] = createCanvas(W, H);

  ctx.save();
  drawRoundedRectPath(ctx, 2, 2, W - 4, H - 4, 24);
  ctx.clip();
  const base = ctx.createLinearGradient(0, 0, 0, H);
  base.addColorStop(0, '#0A392B');
  base.addColorStop(1, '#041913');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);
  if (img) drawImageCover(ctx, img, 0, 0, W, H, fx, 0.5, imgAlpha);

  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(3,20,15,0.84)');
  g.addColorStop(0.48, 'rgba(4,25,19,0.52)');
  g.addColorStop(1, 'rgba(3,20,15,0.92)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  drawRoundedRectPath(ctx, 2, 2, W - 4, H - 4, 24);
  ctx.strokeStyle = 'rgba(200,162,74,0.62)';
  ctx.lineWidth = 2.6;
  ctx.stroke();

  return c.toDataURL('image/png');
}

function makeBannerImage(img: HTMLImageElement | null, W: number, H: number, fy: number): string {
  const [c, ctx] = createCanvas(W, H);
  ctx.fillStyle = '#072C24';
  ctx.fillRect(0, 0, W, H);
  if (img) drawImageCover(ctx, img, 0, 0, W, H, 0.5, fy, 1);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(4,25,19,0.12)');
  g.addColorStop(0.55, 'rgba(4,25,19,0.42)');
  g.addColorStop(1, 'rgba(4,25,19,0.9)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  return c.toDataURL('image/jpeg', 0.88);
}

export function setPptVisualAssets(assets: PptVisualAssets) {
  cachedAssetsPromise = Promise.resolve(assets);
}

export function loadPptVisualAssets(): Promise<PptVisualAssets> {
  if (cachedAssetsPromise) return cachedAssetsPromise;

  cachedAssetsPromise = (async () => {
    const [
      heroDome,
      mosqueDusk,
      lanternGrave,
      manuscript,
      horizon,
      balanceHall,
      sirat,
      kawthar,
      jahannam,
    ] = await Promise.all([
      loadHtmlImage('/images/hero-dome.jpg'),
      loadHtmlImage('/images/mosque-dusk.jpg'),
      loadHtmlImage('/images/lantern-grave.jpg'),
      loadHtmlImage('/images/manuscript-intro.jpg'),
      loadHtmlImage('/images/resurrection-horizon.jpg'),
      loadHtmlImage('/images/balance-hall.jpg'),
      loadHtmlImage('/images/sirat-pathway.jpg'),
      loadHtmlImage('/images/kawthar-paradise.jpg'),
      loadHtmlImage('/images/jahannam-solemn.jpg'),
    ]);

    const makeDirScrim =
      (fromRight: boolean) => (ctx: CanvasRenderingContext2D, w: number) => {
        const g = ctx.createLinearGradient(fromRight ? w : 0, 0, fromRight ? 0 : w, 0);
        g.addColorStop(0, 'rgba(3,20,15,0.94)');
        g.addColorStop(0.55, 'rgba(5,33,25,0.84)');
        g.addColorStop(1, 'rgba(3,20,15,0.68)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, 900);
      };

    return {
      bgIvory: makeMasterBg('ivory'),
      bgEmerald: makeMasterBg('emerald'),
      bgEmber: makeMasterBg('ember'),
      bgCoverRtl: makePhotoBackdrop(heroDome, 'emerald', 0.42, 0.5, makeDirScrim(true), 0.08),
      bgCoverLtr: makePhotoBackdrop(heroDome, 'emerald', 0.42, 0.5, makeDirScrim(false), 0.08),
      bgHorizonFull: makePhotoBackdrop(
        horizon,
        'emerald',
        0.86,
        0.52,
        (ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, 'rgba(3,20,15,0.78)');
          g.addColorStop(0.44, 'rgba(4,25,19,0.16)');
          g.addColorStop(1, 'rgba(2,14,11,0.82)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        },
        0.04
      ),
      bgHorizonSoft: makePhotoBackdrop(
        horizon,
        'emerald',
        0.48,
        0.56,
        (ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, 'rgba(3,20,15,0.88)');
          g.addColorStop(0.5, 'rgba(5,33,25,0.64)');
          g.addColorStop(1, 'rgba(3,20,15,0.92)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        },
        0.06
      ),
      bgDestinyEmerald: makePhotoBackdrop(
        kawthar,
        'emerald',
        0.24,
        0.5,
        (ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, 'rgba(4,26,20,0.93)');
          g.addColorStop(0.5, 'rgba(5,33,25,0.86)');
          g.addColorStop(1, 'rgba(3,18,14,0.95)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        },
        0.075
      ),
      bgParadiseHero: makePhotoBackdrop(
        kawthar,
        'emerald',
        0.58,
        0.5,
        (ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, 'rgba(4,29,23,0.78)');
          g.addColorStop(0.5, 'rgba(6,42,34,0.52)');
          g.addColorStop(1, 'rgba(3,22,18,0.86)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        },
        0.05
      ),
      bgJahannamHero: makePhotoBackdrop(
        jahannam,
        'ember',
        0.56,
        0.58,
        (ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, 'rgba(14,8,7,0.8)');
          g.addColorStop(0.5, 'rgba(23,13,11,0.56)');
          g.addColorStop(1, 'rgba(11,6,5,0.9)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        },
        0.05
      ),
      bgMosqueBackdrop: makePhotoBackdrop(
        mosqueDusk,
        'emerald',
        0.24,
        0.5,
        (ctx, w, h) => {
          ctx.fillStyle = 'rgba(4,25,19,0.82)';
          ctx.fillRect(0, 0, w, h);
        },
        0.075
      ),
      bgLanternBackdrop: makePhotoBackdrop(
        lanternGrave,
        'emerald',
        0.2,
        0.5,
        (ctx, w, h) => {
          ctx.fillStyle = 'rgba(4,25,19,0.85)';
          ctx.fillRect(0, 0, w, h);
        },
        0.075
      ),
      bgBalanceBackdrop: makePhotoBackdrop(
        balanceHall,
        'emerald',
        0.34,
        0.5,
        (ctx, w, h) => {
          ctx.fillStyle = 'rgba(4,25,19,0.78)';
          ctx.fillRect(0, 0, w, h);
        },
        0.07
      ),
      bgSiratBackdrop: makePhotoBackdrop(
        sirat,
        'emerald',
        0.44,
        0.46,
        (ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, 'rgba(3,20,15,0.84)');
          g.addColorStop(0.5, 'rgba(5,31,23,0.56)');
          g.addColorStop(1, 'rgba(3,20,15,0.9)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        },
        0.05
      ),
      coverDomeArch: makeArchedImage(heroDome, 0.35),
      mosqueArch: makeArchedImage(mosqueDusk, 0.66),
      lanternSideRail: makeSideRailImage(lanternGrave, 0.28, 0.38),
      siratSideRail: makeSideRailImage(sirat, 0.5, 0.58),
      kawtharBanner: makeBannerImage(kawthar, 720, 195, 0.7),
      manuscriptThumb: makeBannerImage(manuscript, 340, 170, 0.5),
      rosetteGold: makeRosetteDataUrl('#EBD69C', true),
      rosetteEmber: makeRosetteDataUrl('#C68B49', false),
      dividerGold: makeDividerDataUrl('#DEC072'),
      dividerAntique: makeDividerDataUrl('#A9832F'),
      dividerEmber: makeDividerDataUrl('#C68B49'),
      balanceEmblem: makeBalanceDataUrl(),
      bgProLight: (() => {
        const [c, ctx] = createCanvas(1600, 900);
        const g = ctx.createLinearGradient(0, 0, 1600, 900);
        g.addColorStop(0, '#FDFCF9');
        g.addColorStop(0.58, '#F8F5ED');
        g.addColorStop(1, '#F1ECE0');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 1600, 900);
        drawIslamicPattern(ctx, 1600, 900, 'rgba(176, 138, 52, 0.038)', 118);
        // Clean corner registration L-ticks
        ctx.strokeStyle = 'rgba(176, 138, 52, 0.56)';
        ctx.lineWidth = 2;
        const m = 22;
        const t = 18;
        ctx.beginPath();
        ctx.moveTo(m, m + t); ctx.lineTo(m, m); ctx.lineTo(m + t, m);
        ctx.moveTo(1600 - m - t, m); ctx.lineTo(1600 - m, m); ctx.lineTo(1600 - m, m + t);
        ctx.moveTo(m, 900 - m - t); ctx.lineTo(m, 900 - m); ctx.lineTo(m + t, 900 - m);
        ctx.moveTo(1600 - m - t, 900 - m); ctx.lineTo(1600 - m, 900 - m); ctx.lineTo(1600 - m, 900 - m - t);
        ctx.stroke();
        return c.toDataURL('image/jpeg', 0.92);
      })(),
      bgProDark: (() => {
        const [c, ctx] = createCanvas(1600, 900);
        const g = ctx.createLinearGradient(0, 0, 1600, 900);
        g.addColorStop(0, '#062920');
        g.addColorStop(0.55, '#041E17');
        g.addColorStop(1, '#02140F');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 1600, 900);
        drawIslamicPattern(ctx, 1600, 900, 'rgba(212, 179, 99, 0.052)', 118);
        return c.toDataURL('image/jpeg', 0.92);
      })(),
      bgProHorizon: makePhotoBackdrop(
        horizon,
        'emerald',
        0.65,
        0.52,
        (ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, 'rgba(3,22,17,0.9)');
          g.addColorStop(0.45, 'rgba(4,30,23,0.34)');
          g.addColorStop(1, 'rgba(2,17,13,0.95)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        },
        0.03
      ),
      proDomeSide: (() => {
        const [c, ctx] = createCanvas(680, 920);
        ctx.fillStyle = '#041E17';
        ctx.fillRect(0, 0, 680, 920);
        if (heroDome) drawImageCover(ctx, heroDome, 0, 0, 680, 920, 0.38, 0.5, 1);
        const g = ctx.createLinearGradient(0, 0, 0, 920);
        g.addColorStop(0, 'rgba(3,20,15,0.28)');
        g.addColorStop(0.6, 'rgba(3,20,15,0.12)');
        g.addColorStop(1, 'rgba(3,20,15,0.88)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 680, 920);
        return c.toDataURL('image/jpeg', 0.9);
      })(),
      proBalanceMonolith: (() => {
        const [c, ctx] = createCanvas(620, 740);
        ctx.fillStyle = '#041E17';
        ctx.fillRect(0, 0, 620, 740);
        if (balanceHall) drawImageCover(ctx, balanceHall, 0, 0, 620, 740, 0.5, 0.5, 0.36);
        const g = ctx.createLinearGradient(0, 0, 0, 740);
        g.addColorStop(0, 'rgba(4,30,23,0.86)');
        g.addColorStop(0.5, 'rgba(5,37,28,0.68)');
        g.addColorStop(1, 'rgba(3,22,17,0.94)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 620, 740);
        return c.toDataURL('image/jpeg', 0.88);
      })(),
      proSiratPanorama: (() => {
        const [c, ctx] = createCanvas(1400, 260);
        ctx.fillStyle = '#041E17';
        ctx.fillRect(0, 0, 1400, 260);
        if (sirat) drawImageCover(ctx, sirat, 0, 0, 1400, 260, 0.5, 0.45, 0.82);
        ctx.fillStyle = 'rgba(4,30,23,0.64)';
        ctx.fillRect(0, 0, 1400, 260);
        return c.toDataURL('image/jpeg', 0.88);
      })(),
      proParadiseDiptych: (() => {
        const [c, ctx] = createCanvas(760, 520);
        ctx.fillStyle = '#041E17';
        ctx.fillRect(0, 0, 760, 520);
        if (kawthar) drawImageCover(ctx, kawthar, 0, 0, 760, 520, 0.5, 0.5, 0.85);
        const g = ctx.createLinearGradient(0, 0, 0, 520);
        g.addColorStop(0, 'rgba(4,30,23,0.66)');
        g.addColorStop(0.5, 'rgba(5,36,27,0.72)');
        g.addColorStop(1, 'rgba(3,24,18,0.96)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 760, 520);
        return c.toDataURL('image/jpeg', 0.88);
      })(),
      proJahannamDiptych: (() => {
        const [c, ctx] = createCanvas(760, 520);
        ctx.fillStyle = '#120A08';
        ctx.fillRect(0, 0, 760, 520);
        if (jahannam) drawImageCover(ctx, jahannam, 0, 0, 760, 520, 0.5, 0.58, 0.86);
        const g = ctx.createLinearGradient(0, 0, 0, 520);
        g.addColorStop(0, 'rgba(18,10,8,0.7)');
        g.addColorStop(0.5, 'rgba(23,13,11,0.74)');
        g.addColorStop(1, 'rgba(14,8,7,0.97)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 760, 520);
        return c.toDataURL('image/jpeg', 0.88);
      })(),
    };
  })();

  return cachedAssetsPromise;
}

/* ──────────────────────────────────────────────────────────────────────────
   SHARED RUNNING HEADER & FOOTER CHROME
   ────────────────────────────────────────────────────────────────────────── */
export function addSlideChrome(
  slide: PptxGenJS.Slide,
  assets: PptVisualAssets,
  ctx: LangCtx,
  opts: {
    slideNum: number;
    totalSlides: number;
    theme: SlideTheme;
    section: TriText;
    questionBadge: TriText;
  }
) {
  const { slideNum, totalSlides, theme, section, questionBadge } = opts;
  const { primary, secondary, isMixed, isRtl } = ctx;
  const isIvory = theme === 'ivory';
  const isEmber = theme === 'ember';

  const headerColor = isIvory ? PALETTE.emerald800 : isEmber ? PALETTE.emberText : PALETTE.gold200;
  const subColor = isIvory ? PALETTE.gold700 : PALETTE.creamSoft;
  const lineColor = isIvory ? 'DDD0B4' : isEmber ? '3F251E' : '1B4A3B';

  // Rosette icon at header start
  slide.addImage({
    data: isEmber ? assets.rosetteEmber : assets.rosetteGold,
    x: leadX(isRtl, 0.54, 0.25),
    y: 0.36,
    w: 0.25,
    h: 0.25,
  });

  // Section label
  const secStr =
    isMixed && secondary
      ? `${section[primary]}  ·  ${section[secondary]}`
      : primary === 'ar'
        ? `${section.ar}  —  ${section.en}`
        : section[primary];

  slide.addText(secStr, {
    x: leadX(isRtl, 0.87, 8.6),
    y: 0.33,
    w: 8.6,
    h: 0.32,
    fontFace: pptFont(primary, 'ui'),
    fontSize: 10.5,
    bold: true,
    color: headerColor,
    align: isRtl ? 'right' : 'left',
    rtlMode: isRtl,
    lang: pptLangCode(primary),
    valign: 'middle',
    margin: 0,
  });

  // Question range pill badge at header end
  const pillW = 2.05;
  const pillX = leadX(isRtl, SLIDE_W - 0.54 - pillW, pillW);
  slide.addShape('roundRect', {
    x: pillX,
    y: 0.34,
    w: pillW,
    h: 0.3,
    rectRadius: 0.5,
    fill: { color: isIvory ? 'EBE3D0' : isEmber ? '2E1B16' : '0F3F30' },
    line: { color: isEmber ? PALETTE.emberGold : PALETTE.gold450, width: 0.9 },
  });
  slide.addText(questionBadge[primary], {
    x: pillX + 0.08,
    y: 0.34,
    w: pillW - 0.16,
    h: 0.3,
    fontFace: pptFont(primary, 'ui'),
    fontSize: 9.5,
    bold: true,
    color: isIvory ? PALETTE.emerald900 : isEmber ? PALETTE.emberText : PALETTE.gold100,
    align: 'center',
    valign: 'middle',
    rtlMode: isRtl,
    lang: pptLangCode(primary),
    margin: 0,
  });

  // Hairline header rule
  slide.addShape('rect', {
    x: 0.54,
    y: 0.74,
    w: SLIDE_W - 1.08,
    h: 0.012,
    fill: { color: lineColor },
    line: { type: 'none' },
  });

  // Footer running title
  slide.addText(UI_COPY.brandFooter[primary], {
    x: leadX(isRtl, 0.54, 8.8),
    y: 6.97,
    w: 8.8,
    h: 0.24,
    fontFace: pptFont(primary, 'ui'),
    fontSize: 8.5,
    color: subColor,
    transparency: isIvory ? 25 : 38,
    align: isRtl ? 'right' : 'left',
    rtlMode: isRtl,
    lang: pptLangCode(primary),
    valign: 'middle',
    margin: 0,
  });

  // Progress bar + slide counter at footer end
  const numStr = `${formatDigits(slideNum, primary, true)} / ${formatDigits(totalSlides, primary, true)}`;
  const counterW = 1.0;
  const counterX = leadX(isRtl, SLIDE_W - 0.54 - counterW, counterW);
  slide.addText(numStr, {
    x: counterX,
    y: 6.96,
    w: counterW,
    h: 0.26,
    fontFace: pptFont(primary, primary === 'ar' ? 'display' : 'ui'),
    fontSize: 10.5,
    bold: true,
    color: isIvory ? PALETTE.gold700 : isEmber ? PALETTE.emberText : PALETTE.gold200,
    align: isRtl ? 'left' : 'right',
    valign: 'middle',
    margin: 0,
  });

  const barW = 1.25;
  const barX = isRtl ? counterX + counterW + 0.12 : counterX - barW - 0.12;
  const fillW = Math.max(0.08, (barW * slideNum) / totalSlides);
  slide.addShape('roundRect', {
    x: barX,
    y: 7.07,
    w: barW,
    h: 0.045,
    rectRadius: 0.5,
    fill: { color: lineColor },
    line: { type: 'none' },
  });
  slide.addShape('roundRect', {
    x: isRtl ? barX + (barW - fillW) : barX,
    y: 7.07,
    w: fillW,
    h: 0.045,
    rectRadius: 0.5,
    fill: { color: isEmber ? PALETTE.emberGold : PALETTE.gold450 },
    line: { type: 'none' },
  });
}

/* ──────────────────────────────────────────────────────────────────────────
   ECMA-376 OOXML POST-PROCESSOR (Slide Fade Transitions + RTL Flag) & DOWNLOAD
   ────────────────────────────────────────────────────────────────────────── */
export async function applyOoxmlPolish(
  pptx: PptxGenJS,
  options: { isRtl: boolean; includeTransitions: boolean }
): Promise<Uint8Array> {
  const raw = (await pptx.write({ outputType: 'arraybuffer' })) as ArrayBuffer;
  const zip = await JSZip.loadAsync(raw);

  if (options.includeTransitions) {
    const slideFiles = Object.keys(zip.files).filter((f) =>
      /^ppt\/slides\/slide\d+\.xml$/.test(f)
    );
    const fadeXml = '<p:transition spd="med"><p:fade/></p:transition>';
    for (const file of slideFiles) {
      const xml = await zip.file(file)!.async('string');
      if (xml.includes('<p:transition')) continue;
      let updated: string;
      if (xml.includes('<p:timing')) {
        updated = xml.replace('<p:timing', `${fadeXml}<p:timing`);
      } else if (xml.includes('<p:extLst')) {
        updated = xml.replace('<p:extLst', `${fadeXml}<p:extLst`);
      } else {
        updated = xml.replace('</p:sld>', `${fadeXml}</p:sld>`);
      }
      zip.file(file, updated);
    }
  }

  if (options.isRtl && zip.file('ppt/presentation.xml')) {
    const presXml = await zip.file('ppt/presentation.xml')!.async('string');
    if (!/\brtl=/.test(presXml)) {
      const updated = presXml.replace('<p:presentation ', '<p:presentation rtl="1" ');
      zip.file('ppt/presentation.xml', updated);
    }
  }

  return zip.generateAsync({
    type: 'uint8array',
    mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    compression: 'DEFLATE',
  });
}

export interface PptxExportResult {
  filename: string;
  blobUrl: string;
  sizeBytes: number;
}

export function triggerPptxDownload(
  bytes: Uint8Array,
  filename: string,
  autoRevokeMs?: number
): PptxExportResult {
  const safeCopy = new Uint8Array(bytes.byteLength);
  safeCopy.set(bytes);
  const blob = new Blob([safeCopy.buffer], {
    type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  });
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = filename;
  a.rel = 'noopener';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  if (autoRevokeMs && autoRevokeMs > 0) {
    setTimeout(() => URL.revokeObjectURL(blobUrl), autoRevokeMs);
  }
  return { filename, blobUrl, sizeBytes: safeCopy.byteLength };
}

export function buildExportFilename(
  model: 'pro' | 'synclo' | 'full',
  langMode: LanguageMode
): string {
  const modelSlug =
    model === 'pro'
      ? '15-slides-professional'
      : model === 'synclo'
        ? '10-slides-editorial'
        : '22-slides-full-Q60-78';
  return `Al-Jawahir-The-Hereafter-${modelSlug}-${langMode}.pptx`;
}
