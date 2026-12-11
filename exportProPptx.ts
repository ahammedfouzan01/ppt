import PptxGenJS from 'pptxgenjs';
import {
  AUDIENCE_LABEL,
  BOOK_TITLE,
  BOOK_TOPIC,
  PRO_CHAPTERS,
  PRO_META,
  Q_CONTENT,
  REF_RANGE,
} from '../data/content';
import {
  aPrefix,
  formatDigits,
  qPrefix,
  qTagShort,
  UI_COPY,
  type TriText,
} from '../i18n/LanguageContext';
import {
  applyOoxmlPolish,
  buildBiRuns,
  buildExportFilename,
  getLangCtx,
  leadX,
  loadPptVisualAssets,
  PALETTE,
  pptFont,
  pptLangCode,
  SLIDE_H,
  SLIDE_W,
  triggerPptxDownload,
  type LangCtx,
  type PptVisualAssets,
  type PptxExportResult,
} from './pptxTheme';
import type { ExportPptxOptions } from './exportSyncloPptx';

const TOTAL = 15;
const M = 0.5;
const W = SLIDE_W - M * 2; // 12.333"
const NO_LINE: PptxGenJS.ShapeLineProps = { type: 'none' };
const PINE_DARK = '041E17';
const PINE_CARD = '06281F';
const BRASS = 'B8923A';
const BRASS_LT = 'D4B363';

function addNotes(s: PptxGenJS.Slide, ctx: LangCtx, note: TriText, enabled: boolean) {
  if (!enabled) return;
  s.addNotes(
    ctx.isMixed && ctx.secondary
      ? `${note[ctx.primary]}\n\n---\n${note[ctx.secondary]}`
      : note[ctx.primary]
  );
}

function addProChrome(
  s: PptxGenJS.Slide,
  ctx: LangCtx,
  opts: { slideNum: number; dark: boolean; chapterIndex?: number; badge: TriText }
) {
  const { slideNum, dark, chapterIndex, badge } = opts;
  const { primary, isRtl } = ctx;
  const ruleClr = dark ? '1E4438' : 'DFD9CB';

  // Top edge progress bar
  s.addShape('rect', {
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: 0.045,
    fill: { color: dark ? '12352A' : 'E8E1D1' },
    line: NO_LINE,
  });
  const progW = (SLIDE_W * slideNum) / TOTAL;
  s.addShape('rect', {
    x: isRtl ? SLIDE_W - progW : 0,
    y: 0,
    w: progW,
    h: 0.045,
    fill: { color: BRASS_LT },
    line: NO_LINE,
  });

  // Start diamond + short brand title
  s.addShape('diamond', {
    x: leadX(isRtl, M, 0.13),
    y: 0.34,
    w: 0.13,
    h: 0.13,
    fill: { color: BRASS },
    line: NO_LINE,
  });
  s.addText(UI_COPY.brandShort[primary], {
    x: leadX(isRtl, M + 0.22, 3.0),
    y: 0.26,
    w: 3.0,
    h: 0.28,
    fontFace: pptFont(primary, primary === 'ar' ? 'display' : 'ui'),
    fontSize: 10,
    bold: true,
    color: dark ? PALETTE.gold100 : PINE_CARD,
    align: isRtl ? 'right' : 'left',
    rtlMode: isRtl,
    lang: pptLangCode(primary),
    valign: 'middle',
    margin: 0,
  });

  // Centered 5-chapter breadcrumb strip
  const pillW = 1.18;
  const pillGap = 0.08;
  const groupW = PRO_CHAPTERS.length * pillW + (PRO_CHAPTERS.length - 1) * pillGap;
  const startX = SLIDE_W / 2 - groupW / 2;
  PRO_CHAPTERS.forEach((ch, idx) => {
    const pos = isRtl ? PRO_CHAPTERS.length - 1 - idx : idx;
    const px = startX + pos * (pillW + pillGap);
    const active = chapterIndex === ch.index;
    if (active) {
      s.addShape('roundRect', {
        x: px,
        y: 0.26,
        w: pillW,
        h: 0.27,
        rectRadius: 0.06,
        fill: { color: dark ? BRASS_LT : PINE_CARD },
        line: NO_LINE,
      });
    }
    s.addText(`${ch.roman}  ${ch.short[primary]}`, {
      x: px + 0.04,
      y: 0.26,
      w: pillW - 0.08,
      h: 0.27,
      fontFace: pptFont(primary, 'ui'),
      fontSize: primary === 'ml' ? 7.2 : 8.2,
      bold: true,
      color: active
        ? dark
          ? PINE_DARK
          : PALETTE.gold100
        : dark
          ? '9EB2AA'
          : '6F8079',
      align: 'center',
      valign: 'middle',
      rtlMode: isRtl,
      margin: 0,
      fit: 'shrink',
    });
  });

  // Trailing badge
  const bw = 1.68;
  const bx = leadX(isRtl, SLIDE_W - M - bw, bw);
  s.addShape('roundRect', {
    x: bx,
    y: 0.26,
    w: bw,
    h: 0.27,
    rectRadius: 0.06,
    fill: { color: dark ? '0B3629' : 'F1EAD9' },
    line: { color: dark ? BRASS_LT : BRASS, width: 0.75 },
  });
  s.addText(badge[primary], {
    x: bx + 0.05,
    y: 0.26,
    w: bw - 0.1,
    h: 0.27,
    fontFace: pptFont(primary, 'ui'),
    fontSize: 8.5,
    bold: true,
    color: dark ? PALETTE.gold200 : PALETTE.gold700,
    align: 'center',
    valign: 'middle',
    rtlMode: isRtl,
    margin: 0,
  });

  // Header divider hairline
  s.addShape('rect', { x: M, y: 0.65, w: W, h: 0.01, fill: { color: ruleClr }, line: NO_LINE });

  // Footer divider & monograph metadata
  s.addShape('rect', { x: M, y: 7.04, w: W, h: 0.01, fill: { color: ruleClr }, line: NO_LINE });
  s.addText(UI_COPY.brandFooter[primary], {
    x: leadX(isRtl, M, 9.6),
    y: 7.1,
    w: 9.6,
    h: 0.22,
    fontFace: pptFont(primary, 'ui'),
    fontSize: 8,
    color: dark ? '8FA39B' : '64766F',
    align: isRtl ? 'right' : 'left',
    rtlMode: isRtl,
    margin: 0,
  });
  const counterW = 1.2;
  s.addText(
    `${formatDigits(slideNum, primary, true)} / ${formatDigits(TOTAL, primary, true)}`,
    {
      x: leadX(isRtl, SLIDE_W - M - counterW, counterW),
      y: 7.09,
      w: counterW,
      h: 0.24,
      fontFace: 'Georgia',
      fontSize: 9.5,
      bold: true,
      color: dark ? BRASS_LT : PALETTE.gold600,
      align: isRtl ? 'left' : 'right',
      margin: 0,
    }
  );
}

function addProTitle(
  s: PptxGenJS.Slide,
  ctx: LangCtx,
  opts: { index: number; eyebrow: TriText; title: TriText; dark: boolean; x?: number; y?: number; w?: number }
) {
  const { index, eyebrow, title, dark, x = M, y = 0.82, w = W } = opts;
  const { primary, isMixed, isRtl } = ctx;

  // Gold bar + eyebrow
  s.addShape('rect', {
    x: isRtl ? x + w - 0.55 : x,
    y: y + 0.1,
    w: 0.55,
    h: 0.032,
    fill: { color: BRASS },
    line: NO_LINE,
  });
  s.addText(eyebrow[primary], {
    x: isRtl ? x + 1.0 : x + 0.68,
    y,
    w: w - 1.68,
    h: 0.22,
    fontFace: pptFont(primary, 'ui'),
    fontSize: 8.8,
    bold: true,
    color: dark ? BRASS_LT : PALETTE.gold600,
    align: isRtl ? 'right' : 'left',
    rtlMode: isRtl,
    margin: 0,
  });

  // Main heading
  s.addText(
    buildBiRuns(ctx, title, {
      role: 'display',
      primaryColor: dark ? PALETTE.creamText : PINE_CARD,
      secondaryColor: dark ? PALETTE.gold200 : PALETTE.gold700,
      primarySize: isMixed ? { ar: 22.5, en: 18.5, ml: 14 } : { ar: 27, en: 22, ml: 16.5 },
      secondarySize: { ar: 14.8, en: 12, ml: 10 },
      boldPrimary: true,
      paraSpaceAfter: 1,
    }),
    {
      x: isRtl ? x + 0.9 : x,
      y: y + 0.22,
      w: w - 0.9,
      h: 0.68,
      valign: 'top',
      margin: 0,
      fit: 'shrink',
    }
  );

  // Subtle watermark index
  s.addText(String(index).padStart(2, '0'), {
    x: isRtl ? x : x + w - 0.9,
    y: y - 0.04,
    w: 0.9,
    h: 0.72,
    fontFace: 'Georgia',
    fontSize: 34,
    bold: true,
    color: dark ? '163C30' : 'E5DFD2',
    align: isRtl ? 'left' : 'right',
    valign: 'top',
    margin: 0,
  });
}

function addProQStrip(
  s: PptxGenJS.Slide,
  ctx: LangCtx,
  num: number,
  q: TriText,
  dark: boolean,
  y: number,
  x = M,
  w = W
): number {
  const h = ctx.isMixed ? 0.8 : 0.64;
  s.addShape('roundRect', {
    x,
    y,
    w,
    h,
    rectRadius: 0.06,
    fill: { color: dark ? '082F24' : 'FFFFFF' },
    line: { color: dark ? '2A5546' : 'DDD7C9', width: 0.8 },
  });
  s.addShape('rect', {
    x: ctx.isRtl ? x + w - 0.065 : x,
    y,
    w: 0.065,
    h,
    fill: { color: BRASS },
    line: NO_LINE,
  });

  const sq = 0.42;
  const sx = ctx.isRtl ? x + w - 0.22 - sq : x + 0.22;
  s.addShape('roundRect', {
    x: sx,
    y: y + (h - sq) / 2,
    w: sq,
    h: sq,
    rectRadius: 0.06,
    fill: { color: dark ? BRASS_LT : PINE_CARD },
    line: NO_LINE,
  });
  s.addText(formatDigits(num, ctx.primary), {
    x: sx,
    y: y + (h - sq) / 2,
    w: sq,
    h: sq,
    fontFace: 'Georgia',
    fontSize: 12,
    bold: true,
    color: dark ? PINE_DARK : PALETTE.gold100,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });

  const tx = ctx.isRtl ? x + 0.2 : sx + sq + 0.16;
  s.addText(
    buildBiRuns(ctx, q, {
      role: ctx.primary === 'ar' ? 'display' : 'ui',
      primaryColor: dark ? PALETTE.creamText : PINE_CARD,
      secondaryColor: dark ? PALETTE.creamSoft : PALETTE.inkMuted,
      primarySize: ctx.isMixed ? { ar: 15, en: 11.6, ml: 9.6 } : { ar: 17.5, en: 13.4, ml: 11 },
      secondarySize: { ar: 12.2, en: 9.8, ml: 8.5 },
      boldPrimary: true,
      italicEnSecondary: false,
      primaryPrefix: { ar: qPrefix(num, 'ar'), en: qPrefix(num, 'en'), ml: qPrefix(num, 'ml') },
      secondaryPrefix: { ar: qPrefix(num, 'ar'), en: qPrefix(num, 'en'), ml: qPrefix(num, 'ml') },
      prefixColor: dark ? BRASS_LT : PALETTE.gold600,
    }),
    { x: tx, y: y + 0.05, w: w - sq - 0.58, h: h - 0.1, valign: 'middle', margin: 0, fit: 'shrink' }
  );
  return h;
}

function addVerseMini(
  s: PptxGenJS.Slide,
  ctx: LangCtx,
  x: number,
  y: number,
  w: number,
  h: number,
  ar: string,
  en: string,
  ml: string
) {
  s.addShape('roundRect', {
    x,
    y,
    w,
    h,
    rectRadius: 0.06,
    fill: { color: PINE_CARD },
    line: { color: BRASS, width: 0.8 },
  });
  const runs: PptxGenJS.TextProps[] = [
    {
      text: `﴿${ar}﴾`,
      options: {
        fontFace: 'Amiri',
        fontSize: ctx.primary === 'ar' && !ctx.isMixed ? 14.5 : 11.8,
        bold: true,
        color: PALETTE.gold100,
        rtlMode: true,
        lang: 'ar-SA',
        align: 'center',
        breakLine: ctx.primary !== 'ar' || ctx.isMixed,
        paraSpaceAfter: 2,
      },
    },
  ];
  if (ctx.primary !== 'ar') {
    runs.push({
      text: ctx.primary === 'en' ? en : ml,
      options: {
        fontFace: pptFont(ctx.primary, 'ui'),
        fontSize: ctx.primary === 'ml' ? 7.4 : 8.4,
        italic: ctx.primary === 'en',
        color: PALETTE.gold200,
        align: 'center',
        lang: pptLangCode(ctx.primary),
        breakLine: Boolean(ctx.isMixed && ctx.secondary && ctx.secondary !== 'ar'),
        paraSpaceAfter: 1,
      },
    });
  }
  if (ctx.isMixed && ctx.secondary && ctx.secondary !== 'ar') {
    runs.push({
      text: ctx.secondary === 'en' ? en : ml,
      options: {
        fontFace: pptFont(ctx.secondary, 'ui'),
        fontSize: ctx.secondary === 'ml' ? 6.8 : 7.8,
        italic: ctx.secondary === 'en',
        color: 'E5D7AE',
        align: 'center',
        lang: pptLangCode(ctx.secondary),
      },
    });
  }
  s.addText(runs, { x: x + 0.16, y: y + 0.06, w: w - 0.32, h: h - 0.12, valign: 'middle', margin: 0, fit: 'shrink' });
}

function makeProSlide(
  pptx: PptxGenJS,
  assets: PptVisualAssets,
  ctx: LangCtx,
  idx: number,
  includeNotes: boolean,
  bgOverride?: string
) {
  const meta = PRO_META[idx];
  const dark = meta.theme !== 'ivory';
  const s = pptx.addSlide();
  s.background = { data: bgOverride ?? (dark ? assets.bgProDark : assets.bgProLight) };
  addProChrome(s, ctx, {
    slideNum: meta.id,
    dark,
    chapterIndex: meta.chapterIndex,
    badge: meta.questionLabel,
  });
  addNotes(s, ctx, meta.presenterNote, includeNotes);
  return { s, meta, dark };
}

export async function buildProModelPptxBytes(
  options: ExportPptxOptions
): Promise<{ filename: string; bytes: Uint8Array }> {
  const { langMode, includeTransitions = true, includeNotes = true, onProgress } = options;
  const ctx = getLangCtx(langMode);
  const { primary, secondary, isMixed, isRtl } = ctx;

  onProgress?.(10, 'Preparing Professional Keynote visuals…');
  const assets = await loadPptVisualAssets();

  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.rtlMode = isRtl;
  pptx.title = `${BOOK_TITLE[primary]} — ${BOOK_TOPIC[primary]} (Professional Model)`;
  pptx.subject = `${BOOK_TOPIC.en} (${REF_RANGE.en})`;
  pptx.author = 'Al-Jawāhir al-Kalāmiyyah Academic Presentation';

  const bSz = isMixed ? { ar: 15.8, en: 11.4, ml: 9.5 } : { ar: 19, en: 13.6, ml: 11.2 };
  const sbSz = { ar: 13, en: 9.8, ml: 8.5 };

  /* ── SLIDE 01: Executive Asymmetric Cover ────────────────────────────── */
  onProgress?.(18, 'Building Slide 1–2: Cover & Agenda…');
  {
    const s = pptx.addSlide();
    s.background = { data: assets.bgProDark };
    addNotes(s, ctx, PRO_META[0].presenterNote, includeNotes);

    const imgW = 5.45;
    const imgX = leadX(isRtl, SLIDE_W - imgW, imgW);
    s.addImage({ data: assets.proDomeSide, x: imgX, y: 0, w: imgW, h: SLIDE_H });
    s.addShape('rect', {
      x: isRtl ? imgW : SLIDE_W - imgW - 0.025,
      y: 0,
      w: 0.025,
      h: SLIDE_H,
      fill: { color: BRASS_LT },
      line: NO_LINE,
    });
    // Floating glass caption inside dome panel
    s.addShape('roundRect', {
      x: imgX + 0.45,
      y: 6.18,
      w: imgW - 0.9,
      h: 0.82,
      rectRadius: 0.08,
      fill: { color: PINE_DARK, transparency: 18 },
      line: { color: BRASS_LT, width: 0.85 },
    });
    s.addText(UI_COPY.modelPro[primary], {
      x: imgX + 0.65,
      y: 6.28,
      w: imgW - 1.3,
      h: 0.24,
      fontFace: pptFont(primary, 'ui'),
      fontSize: 8.5,
      bold: true,
      color: BRASS_LT,
      align: isRtl ? 'right' : 'left',
      margin: 0,
    });
    s.addText('العربية  ·  English  ·  മലയാളം', {
      x: imgX + 0.65,
      y: 6.53,
      w: imgW - 1.3,
      h: 0.34,
      fontFace: 'Amiri',
      fontSize: 13,
      bold: true,
      color: PALETTE.creamText,
      align: isRtl ? 'right' : 'left',
      margin: 0,
    });

    // Leading matte editorial pane
    const tx = leadX(isRtl, 0.78, 6.45);
    const tw = 6.45;
    // Vertical brass datum
    s.addShape('rect', {
      x: leadX(isRtl, 0.48, 0.022),
      y: 0.7,
      w: 0.022,
      h: 6.1,
      fill: { color: BRASS_LT },
      line: NO_LINE,
    });

    s.addText(AUDIENCE_LABEL[primary], {
      x: tx,
      y: 0.72,
      w: 4.3,
      h: 0.28,
      fontFace: pptFont(primary, 'ui'),
      fontSize: 9.5,
      bold: true,
      color: BRASS_LT,
      align: isRtl ? 'right' : 'left',
      rtlMode: isRtl,
      margin: 0,
    });
    const rbx = isRtl ? tx : tx + tw - 1.95;
    s.addShape('roundRect', {
      x: rbx,
      y: 0.7,
      w: 1.95,
      h: 0.3,
      rectRadius: 0.05,
      fill: { type: 'none' },
      line: { color: BRASS_LT, width: 0.75 },
    });
    s.addText(REF_RANGE[primary], {
      x: rbx,
      y: 0.7,
      w: 1.95,
      h: 0.3,
      fontFace: pptFont(primary, 'ui'),
      fontSize: 9,
      bold: true,
      color: PALETTE.creamSoft,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });

    s.addText(
      buildBiRuns(ctx, BOOK_TITLE, {
        role: 'display',
        primaryColor: PALETTE.creamSoft,
        secondaryColor: PALETTE.gold200,
        primarySize: { ar: 23, en: 18, ml: 14 },
        secondarySize: { ar: 16, en: 13, ml: 10.5 },
        boldPrimary: true,
        paraSpaceAfter: 4,
      }),
      { x: tx, y: 1.82, w: tw, h: 1.15, valign: 'bottom', margin: 0, fit: 'shrink' }
    );

    s.addText(
      buildBiRuns(ctx, BOOK_TOPIC, {
        role: 'display',
        primaryColor: PALETTE.gold200,
        secondaryColor: BRASS_LT,
        primarySize: isMixed ? { ar: 54, en: 44, ml: 30 } : { ar: 66, en: 52, ml: 36 },
        secondarySize: { ar: 24, en: 20, ml: 16 },
        boldPrimary: true,
        paraSpaceAfter: 4,
      }),
      { x: tx, y: 3.05, w: tw, h: 1.85, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    // 3 KPI counters at base
    s.addShape('rect', { x: tx, y: 5.38, w: tw, h: 0.015, fill: { color: '2F594B' }, line: NO_LINE });
    const kpis: { v: string; l: TriText }[] = [
      { v: formatDigits(19, primary), l: { ar: 'سؤالاً مقرراً', en: 'Source Q&As', ml: 'ചോദ്യങ്ങൾ' } },
      { v: formatDigits(5, primary), l: { ar: 'محاور منهجية', en: 'Chapters', ml: 'അധ്യായങ്ങൾ' } },
      { v: formatDigits(4, primary), l: { ar: 'آيات قرآنية', en: 'Qur’anic Verses', ml: 'ആയത്തുകൾ' } },
    ];
    const kw = tw / 3;
    kpis.forEach((k, i) => {
      const kx = tx + (isRtl ? 2 - i : i) * kw;
      s.addText(k.v, {
        x: kx,
        y: 5.62,
        w: kw - 0.15,
        h: 0.56,
        fontFace: 'Georgia',
        fontSize: 28,
        bold: true,
        color: PALETTE.gold100,
        align: isRtl ? 'right' : 'left',
        margin: 0,
      });
      s.addText(k.l[primary], {
        x: kx,
        y: 6.22,
        w: kw - 0.15,
        h: 0.28,
        fontFace: pptFont(primary, 'ui'),
        fontSize: 9.5,
        color: 'B9C7C1',
        align: isRtl ? 'right' : 'left',
        rtlMode: isRtl,
        margin: 0,
      });
    });
  }

  /* ── SLIDE 02: Executive 5-Chapter Agenda ────────────────────────────── */
  {
    const { s } = makeProSlide(pptx, assets, ctx, 1, includeNotes);
    const lw = 3.95;
    const lx = leadX(isRtl, M, lw);

    s.addShape('rect', {
      x: isRtl ? lx + lw - 0.6 : lx,
      y: 1.05,
      w: 0.6,
      h: 0.036,
      fill: { color: BRASS },
      line: NO_LINE,
    });
    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'البنية المنهجية لدرس اليوم الآخر',
          en: 'Lecture Architecture & Chapters',
          ml: 'പാഠഭാഗത്തിന്റെ ഘടനയും അധ്യായങ്ങളും',
        },
        {
          role: 'display',
          primaryColor: PINE_CARD,
          secondaryColor: PALETTE.gold700,
          primarySize: { ar: 29, en: 23, ml: 17 },
          secondarySize: { ar: 17, en: 13.5, ml: 11.5 },
          boldPrimary: true,
        }
      ),
      { x: lx, y: 1.24, w: lw, h: 1.85, valign: 'top', margin: 0, fit: 'shrink' }
    );

    // Primary source dark inset box
    s.addShape('roundRect', { x: lx, y: 4.58, w: lw, h: 2.08, rectRadius: 0.08, fill: { color: PINE_CARD }, line: NO_LINE });
    s.addShape('rect', { x: isRtl ? lx + lw - 0.06 : lx, y: 4.58, w: 0.06, h: 2.08, fill: { color: BRASS_LT }, line: NO_LINE });
    s.addImage({ data: assets.manuscriptThumb, x: lx + 0.26, y: 4.82, w: lw - 0.52, h: 0.96 });
    s.addText('الجواهر الكلامية · س ٦٠ – ٧٨', {
      x: lx + 0.26,
      y: 5.96,
      w: lw - 0.52,
      h: 0.44,
      fontFace: 'Amiri',
      fontSize: 14.5,
      bold: true,
      color: PALETTE.gold100,
      align: isRtl ? 'right' : 'left',
      rtlMode: true,
      margin: 0,
    });

    const rw = W - lw - 0.65;
    const rx = leadX(isRtl, M + lw + 0.65, rw);
    const rowH = 1.12;
    PRO_CHAPTERS.forEach((ch, idx) => {
      const y = 1.02 + idx * rowH;
      s.addShape('rect', { x: rx, y, w: rw, h: 0.012, fill: { color: 'D9D2C4' }, line: NO_LINE });
      s.addText(String(ch.index).padStart(2, '0'), {
        x: isRtl ? rx + rw - 0.72 : rx,
        y: y + 0.14,
        w: 0.68,
        h: rowH - 0.28,
        fontFace: 'Georgia',
        fontSize: 22,
        bold: true,
        color: BRASS,
        align: 'center',
        valign: 'middle',
        margin: 0,
      });
      s.addText(
        buildBiRuns(ctx, ch.title, {
          role: 'display',
          primaryColor: PINE_CARD,
          secondaryColor: PALETTE.inkMuted,
          primarySize: { ar: 19, en: 14.8, ml: 11.5 },
          secondarySize: { ar: 12.5, en: 10, ml: 8.6 },
          boldPrimary: true,
        }),
        { x: isRtl ? rx + 1.48 : rx + 0.84, y: y + 0.12, w: rw - 2.32, h: 0.56, valign: 'bottom', margin: 0, fit: 'shrink' }
      );
      s.addText(ch.subtitle[primary], {
        x: isRtl ? rx + 1.48 : rx + 0.84,
        y: y + 0.7,
        w: rw - 2.32,
        h: 0.28,
        fontFace: pptFont(primary, 'ui'),
        fontSize: 9,
        color: '4A685D',
        align: isRtl ? 'right' : 'left',
        rtlMode: isRtl,
        margin: 0,
      });
      const qx = isRtl ? rx : rx + rw - 1.3;
      s.addShape('roundRect', { x: qx, y: y + 0.38, w: 1.25, h: 0.34, rectRadius: 0.05, fill: { color: 'ECE7DA' }, line: { color: 'D4CBB6', width: 0.6 } });
      s.addText(ch.qRange[primary], { x: qx, y: y + 0.38, w: 1.25, h: 0.34, fontSize: 8.8, bold: true, color: PINE_CARD, align: 'center', valign: 'middle', margin: 0 });
    });
    s.addShape('rect', { x: rx, y: 1.02 + 5 * rowH, w: rw, h: 0.012, fill: { color: 'D9D2C4' }, line: NO_LINE });
  }

  /* ── SLIDE 03: Q60 Dual Pillar Analysis ──────────────────────────────── */
  onProgress?.(28, 'Building Slides 3–5: Foundations & Grave…');
  {
    const { s, meta } = makeProSlide(pptx, assets, ctx, 2, includeNotes);
    addProTitle(s, ctx, { index: 3, eyebrow: meta.section, title: meta.title, dark: false });
    const qh = addProQStrip(s, ctx, 60, Q_CONTENT[60].q, false, 1.82);
    const cy = 1.82 + qh + 0.28;
    const ch = 6.74 - cy;
    const w1 = 7.0;
    const w2 = W - w1 - 0.44;
    const x1 = leadX(isRtl, M, w1);
    const x2 = leadX(isRtl, M + w1 + 0.44, w2);

    s.addShape('roundRect', { x: x1, y: cy, w: w1, h: ch, rectRadius: 0.08, fill: { color: 'FFFFFF' }, line: { color: 'DDD7C9', width: 0.9 } });
    s.addShape('rect', { x: x1, y: cy, w: w1, h: 0.06, fill: { color: PINE_CARD }, line: NO_LINE });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[60].part1, { role: 'body', primaryColor: PALETTE.inkDark, secondaryColor: PALETTE.inkMuted, primarySize: bSz, secondarySize: sbSz, paraSpaceAfter: 5, primaryPrefix: { ar: aPrefix('ar'), en: aPrefix('en'), ml: aPrefix('ml') }, prefixColor: PALETTE.gold600 }),
      { x: x1 + 0.34, y: cy + 0.28, w: w1 - 0.68, h: ch - 1.25, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    const tags: TriText[] = [
      { ar: 'يوم عظيم الأهوال', en: 'Tremendous Terrors', ml: 'അതിഭയങ്കര ദിവസം' },
      { ar: 'صعيدٌ واحدٌ للحساب', en: 'Single Plain', ml: 'വിചാരണ മൈതാനം' },
      { ar: 'النعيم أو العذاب', en: 'Bliss or Punishment', ml: 'സുഖം / ശിക്ഷ' },
    ];
    const tgw = (w1 - 0.96) / 3;
    tags.forEach((tg, i) => {
      const gx = x1 + 0.34 + (isRtl ? 2 - i : i) * (tgw + 0.14);
      s.addShape('roundRect', { x: gx, y: cy + ch - 0.72, w: tgw, h: 0.44, rectRadius: 0.05, fill: { color: 'F4EFE4' }, line: { color: 'D7C7A1', width: 0.7 } });
      s.addText(tg[primary], { x: gx + 0.06, y: cy + ch - 0.72, w: tgw - 0.12, h: 0.44, fontSize: 8.8, bold: true, color: PINE_CARD, align: 'center', valign: 'middle', rtlMode: isRtl, margin: 0, fit: 'shrink' });
    });

    s.addShape('roundRect', { x: x2, y: cy, w: w2, h: ch, rectRadius: 0.08, fill: { color: PINE_CARD }, line: NO_LINE });
    s.addShape('rect', { x: x2, y: cy, w: w2, h: 0.06, fill: { color: BRASS_LT }, line: NO_LINE });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[60].part2, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.gold200, primarySize: bSz, secondarySize: sbSz, paraSpaceAfter: 5 }),
      { x: x2 + 0.34, y: cy + 0.3, w: w2 - 0.68, h: ch - 0.9, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  /* ── SLIDE 04: Q61 Horizontal 7-Node Architectural Timeline ────────────── */
  {
    const { s, meta } = makeProSlide(pptx, assets, ctx, 3, includeNotes);
    addProTitle(s, ctx, { index: 4, eyebrow: meta.section, title: meta.title, dark: true });
    const qh = addProQStrip(s, ctx, 61, Q_CONTENT[61].q, true, 1.82);

    const railY = 1.82 + qh + 0.68;
    s.addShape('rect', { x: M + 0.6, y: railY, w: W - 1.2, h: 0.03, fill: { color: BRASS_LT }, line: NO_LINE });
    const nw = (W - 0.75) / 6;
    Q_CONTENT[61].steps.forEach((st, i) => {
      const nx = leadX(isRtl, M + i * (nw + 0.15), nw);
      s.addShape('ellipse', { x: nx + nw / 2 - 0.25, y: railY - 0.235, w: 0.5, h: 0.5, fill: { color: PINE_DARK }, line: { color: BRASS_LT, width: 1.6 } });
      s.addText(formatDigits(i + 1, primary, true), { x: nx + nw / 2 - 0.25, y: railY - 0.235, w: 0.5, h: 0.5, fontFace: 'Georgia', fontSize: 10.5, bold: true, color: PALETTE.gold100, align: 'center', valign: 'middle', margin: 0 });
      s.addShape('roundRect', { x: nx, y: railY + 0.44, w: nw, h: 1.82, rectRadius: 0.08, fill: { color: '082E23' }, line: { color: '335E4E', width: 0.85 } });
      s.addText(
        buildBiRuns(ctx, st.text, { role: 'body', align: 'center', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.gold200, primarySize: { ar: 13.5, en: 9.8, ml: 8.2 }, secondarySize: { ar: 10.5, en: 8, ml: 7 }, boldPrimary: true }),
        { x: nx + 0.12, y: railY + 0.56, w: nw - 0.24, h: 1.58, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });

    const fy = 5.66;
    s.addShape('roundRect', { x: M, y: fy, w: W, h: 1.0, rectRadius: 0.08, fill: { color: '0C4030' }, line: { color: BRASS_LT, width: 1.3 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[61].finalStage.text, { role: 'body', align: 'center', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.gold200, primarySize: bSz, secondarySize: sbSz, boldPrimary: true }),
      { x: M + 0.4, y: fy + 0.1, w: W - 0.8, h: 0.8, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  /* ── SLIDE 05: Q62 Part 1 (4/8 Lantern Split) ────────────────────────── */
  {
    const { s, meta } = makeProSlide(pptx, assets, ctx, 4, includeNotes);
    const pw = 3.8;
    const px = leadX(isRtl, M, pw);
    s.addImage({ data: assets.lanternSideRail, x: px, y: 0.88, w: pw, h: 5.88 });
    s.addText(
      buildBiRuns(ctx, { ar: 'سؤال القبر', en: 'Questioning in the Grave', ml: 'ഖബറിലെ ചോദ്യം' }, { role: 'display', primaryColor: PALETTE.gold100, secondaryColor: BRASS_LT, primarySize: { ar: 25, en: 19, ml: 15 }, boldPrimary: true }),
      { x: px + 0.3, y: 5.5, w: pw - 0.6, h: 0.96, valign: 'bottom', margin: 0, fit: 'shrink' }
    );

    const rw = W - pw - 0.48;
    const rx = leadX(isRtl, M + pw + 0.48, rw);
    addProTitle(s, ctx, { index: 5, eyebrow: meta.section, title: meta.title, dark: false, x: rx, w: rw });
    const qh = addProQStrip(s, ctx, 62, Q_CONTENT[62].q, false, 1.8, rx, rw);
    const y1 = 1.8 + qh + 0.24;
    s.addShape('roundRect', { x: rx, y: y1, w: rw, h: 1.56, rectRadius: 0.08, fill: { color: 'FFFFFF' }, line: { color: 'DDD7C9', width: 0.9 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[62].soulReturn, { role: 'body', primaryColor: PALETTE.inkDark, secondaryColor: PALETTE.inkMuted, primarySize: bSz, secondarySize: sbSz, primaryPrefix: { ar: '01 · ', en: '01 · ', ml: '01 · ' }, prefixColor: BRASS }),
      { x: rx + 0.28, y: y1 + 0.14, w: rw - 0.56, h: 1.28, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    const y2 = y1 + 1.8;
    const h2 = 6.76 - y2;
    s.addShape('roundRect', { x: rx, y: y2, w: rw, h: h2, rectRadius: 0.08, fill: { color: PINE_CARD }, line: NO_LINE });
    s.addText(`02 · ${Q_CONTENT[62].angelsIntro[primary]}`, { x: rx + 0.28, y: y2 + 0.16, w: rw - 0.56, h: 0.34, fontFace: pptFont(primary, 'ui'), fontSize: 11, bold: true, color: BRASS_LT, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
    const tw = (rw - 0.78) / 2;
    const th = (h2 - 0.9) / 2;
    Q_CONTENT[62].topics.forEach((tp, i) => {
      const r = Math.floor(i / 2);
      const c = i % 2;
      const gx = rx + 0.28 + (isRtl ? 1 - c : c) * (tw + 0.22);
      const gy = y2 + 0.58 + r * (th + 0.14);
      s.addShape('roundRect', { x: gx, y: gy, w: tw, h: th, rectRadius: 0.06, fill: { color: '0A3629' }, line: { color: '3D6A5A', width: 0.8 } });
      s.addText(
        buildBiRuns(ctx, tp, { role: 'body', align: 'center', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.gold200, primarySize: { ar: 14.5, en: 10.8, ml: 9 }, secondarySize: { ar: 11.2, en: 8.8, ml: 7.5 }, boldPrimary: true }),
        { x: gx + 0.14, y: gy + 0.06, w: tw - 0.28, h: th - 0.12, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
  }

  /* ── SLIDE 06: Q62 Part 2 Diptych ────────────────────────────────────── */
  onProgress?.(42, 'Building Slides 6–8: Grave Outcomes & Wisdom…');
  {
    const { s, meta } = makeProSlide(pptx, assets, ctx, 5, includeNotes);
    addProTitle(s, ctx, { index: 6, eyebrow: meta.section, title: meta.title, dark: false });
    const cw = (W - 0.45) / 2;
    const cy = 1.88;
    const ch = 4.88;
    [
      { lead: M, bg: PINE_CARD, top: BRASS_LT, qbg: '0B3B2D', tc: PALETTE.gold100, ttl: { ar: 'نعيم القبر · المؤمن', en: 'Bliss of the Grave · Believer', ml: 'ഖബറിലെ സുഖാനുഗ്രഹം' }, body: Q_CONTENT[62].believerBody, quote: Q_CONTENT[62].believerQuote },
      { lead: M + cw + 0.45, bg: '190F0D', top: PALETTE.emberGold, qbg: '291713', tc: PALETTE.emberText, ttl: { ar: 'عذاب القبر · الكافر أو المنافق', en: 'Punishment · Disbeliever / Hypocrite', ml: 'ഖബറിലെ ശിക്ഷ' }, body: Q_CONTENT[62].disbelieverBody, quote: Q_CONTENT[62].disbelieverQuote },
    ].forEach((d) => {
      const x = leadX(isRtl, d.lead, cw);
      s.addShape('roundRect', { x, y: cy, w: cw, h: ch, rectRadius: 0.08, fill: { color: d.bg }, line: NO_LINE });
      s.addShape('rect', { x, y: cy, w: cw, h: 0.07, fill: { color: d.top }, line: NO_LINE });
      s.addText(d.ttl[primary], { x: x + 0.34, y: cy + 0.24, w: cw - 0.68, h: 0.42, fontFace: pptFont(primary, 'display'), fontSize: 18, bold: true, color: d.tc, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
      s.addShape('rect', { x: x + 0.34, y: cy + 0.74, w: cw - 0.68, h: 0.012, fill: { color: d.top, transparency: 55 }, line: NO_LINE });
      s.addText(
        buildBiRuns(ctx, d.body, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: isMixed ? { ar: 14.2, en: 10.2, ml: 8.6 } : { ar: 17, en: 12.2, ml: 10 }, secondarySize: { ar: 11.8, en: 8.8, ml: 7.6 }, paraSpaceAfter: 4 }),
        { x: x + 0.34, y: cy + 0.9, w: cw - 0.68, h: ch - 2.02, valign: 'middle', margin: 0, fit: 'shrink' }
      );
      s.addShape('rect', { x: x + 0.34, y: cy + ch - 0.96, w: cw - 0.68, h: 0.72, fill: { color: d.qbg }, line: NO_LINE });
      s.addShape('rect', { x: isRtl ? x + cw - 0.34 - 0.06 : x + 0.34, y: cy + ch - 0.96, w: 0.06, h: 0.72, fill: { color: d.top }, line: NO_LINE });
      s.addText(
        buildBiRuns(ctx, d.quote, { role: 'display', primaryColor: d.tc, secondaryColor: PALETTE.creamSoft, primarySize: { ar: 14.5, en: 10.5, ml: 8.6 }, secondarySize: { ar: 11.5, en: 8.6, ml: 7.4 }, boldPrimary: true }),
        { x: x + 0.48, y: cy + ch - 0.9, w: cw - 0.96, h: 0.6, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
  }

  /* ── SLIDE 07: Q63 Universality Equality Triptych ────────────────────── */
  {
    const { s, meta } = makeProSlide(pptx, assets, ctx, 6, includeNotes);
    addProTitle(s, ctx, { index: 7, eyebrow: meta.section, title: meta.title, dark: false });
    const qh = addProQStrip(s, ctx, 63, Q_CONTENT[63].q, false, 1.8);
    const y1 = 1.8 + qh + 0.24;
    s.addShape('roundRect', { x: M, y: y1, w: W, h: 0.88, rectRadius: 0.08, fill: { color: 'FFFFFF' }, line: { color: 'DDD7C9', width: 0.9 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[63].intro, { role: 'display', primaryColor: PINE_CARD, secondaryColor: PALETTE.inkMuted, primarySize: bSz, secondarySize: sbSz, boldPrimary: true }),
      { x: M + 0.32, y: y1 + 0.08, w: W - 0.64, h: 0.72, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    const cw = (W - 0.72) / 3;
    const cy = y1 + 1.18;
    Q_CONTENT[63].cases.forEach((cs, i) => {
      const cx = leadX(isRtl, M + i * (cw + 0.36), cw);
      s.addShape('roundRect', { x: cx, y: cy, w: cw, h: 1.66, rectRadius: 0.08, fill: { color: 'FFFFFF' }, line: { color: 'DDD7C9', width: 0.9 } });
      s.addShape('rect', { x: cx, y: cy + 1.6, w: cw, h: 0.06, fill: { color: BRASS }, line: NO_LINE });
      s.addText(cs.tag[primary], { x: cx + 0.2, y: cy + 0.3, w: cw - 0.4, h: 0.24, fontSize: 9, bold: true, color: PALETTE.gold600, align: 'center', margin: 0 });
      s.addText(
        buildBiRuns(ctx, cs.text, { role: 'display', align: 'center', primaryColor: PINE_CARD, secondaryColor: PALETTE.inkMuted, primarySize: { ar: 19, en: 14, ml: 11.2 }, secondarySize: { ar: 13.5, en: 10.2, ml: 8.6 }, boldPrimary: true }),
        { x: cx + 0.2, y: cy + 0.62, w: cw - 0.4, h: 0.82, valign: 'middle', margin: 0, fit: 'shrink' }
      );
      if (i < 2) {
        const eqX = isRtl ? cx - 0.32 : cx + cw + 0.04;
        s.addShape('ellipse', { x: eqX, y: cy + 0.68, w: 0.28, h: 0.28, fill: { color: BRASS }, line: NO_LINE });
        s.addText('=', { x: eqX, y: cy + 0.68, w: 0.28, h: 0.28, fontSize: 12, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0 });
      }
    });
    const fy = cy + 1.98;
    s.addShape('roundRect', { x: M, y: fy, w: W, h: 0.9, rectRadius: 0.08, fill: { color: PINE_CARD }, line: NO_LINE });
    s.addShape('rect', { x: isRtl ? M + W - 0.08 : M, y: fy, w: 0.08, h: 0.9, fill: { color: BRASS_LT }, line: NO_LINE });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[63].closing, { role: 'display', align: 'center', primaryColor: PALETTE.gold100, secondaryColor: PALETTE.gold200, primarySize: { ar: 22, en: 16, ml: 12.2 }, secondarySize: { ar: 15, en: 11.2, ml: 9.4 }, boldPrimary: true }),
      { x: M + 0.4, y: fy + 0.08, w: W - 0.8, h: 0.74, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  /* ── SLIDE 08: Q64 & Q65 Two-Tier Wisdom & Parallel Analogy ──────────── */
  {
    const { s, meta } = makeProSlide(pptx, assets, ctx, 7, includeNotes);
    addProTitle(s, ctx, { index: 8, eyebrow: meta.section, title: meta.title, dark: false });

    // Upper Q64 Tier
    s.addShape('roundRect', { x: M, y: 1.84, w: W, h: 2.25, rectRadius: 0.08, fill: { color: 'FFFFFF' }, line: { color: 'DDD7C9', width: 0.9 } });
    s.addShape('rect', { x: isRtl ? M + W - 0.075 : M, y: 1.84, w: 0.075, h: 2.25, fill: { color: PINE_CARD }, line: NO_LINE });
    s.addText(`${qTagShort(64, primary)}  ·  ${Q_CONTENT[64].q[primary]}`, { x: M + 0.3, y: 1.98, w: W - 0.6, h: 0.3, fontFace: pptFont(primary, 'ui'), fontSize: 10.2, bold: true, color: PINE_CARD, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: `${Q_CONTENT[64].part1.ar} ${Q_CONTENT[64].part2.ar}`,
          en: `${Q_CONTENT[64].part1.en} ${Q_CONTENT[64].part2.en}`,
          ml: `${Q_CONTENT[64].part1.ml} ${Q_CONTENT[64].part2.ml}`,
        },
        { role: 'body', primaryColor: PALETTE.inkDark, secondaryColor: PALETTE.inkMuted, primarySize: isMixed ? { ar: 14.5, en: 10.6, ml: 8.8 } : { ar: 17.5, en: 12.6, ml: 10.2 }, secondarySize: { ar: 11.8, en: 9, ml: 7.8 }, paraSpaceAfter: 3 }
      ),
      { x: M + 0.3, y: 2.32, w: W - 0.6, h: 1.15, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    const pairs: TriText[] = [
      { ar: 'الإيمان بالغيب  ≠  الشك والرَّيْبِ', en: 'Belief in Unseen  ≠  Doubt', ml: 'വിശ്വാസം  ≠  സംശയം' },
      { ar: 'الطيب  ≠  الخبيث', en: 'Pure  ≠  Impure', ml: 'ശുദ്ധം  ≠  അശുദ്ധം' },
      { ar: 'الجيد  ≠  الردىء', en: 'Good  ≠  Bad', ml: 'നല്ലത്  ≠  ചീത്ത' },
    ];
    const pw = (W - 1.0) / 3;
    pairs.forEach((pr, i) => {
      const px = M + 0.3 + (isRtl ? 2 - i : i) * (pw + 0.2);
      s.addShape('roundRect', { x: px, y: 3.58, w: pw, h: 0.34, rectRadius: 0.05, fill: { color: 'F4EFE4' }, line: { color: 'D7C7A1', width: 0.6 } });
      s.addText(pr[primary], { x: px, y: 3.58, w: pw, h: 0.34, fontSize: 9, bold: true, color: PINE_CARD, align: 'center', valign: 'middle', rtlMode: isRtl, margin: 0 });
    });

    // Lower Q65 Tier
    s.addText(`${qTagShort(65, primary)}  ·  ${Q_CONTENT[65].q[primary]}`, { x: M, y: 4.26, w: W, h: 0.28, fontFace: pptFont(primary, 'ui'), fontSize: 10.2, bold: true, color: PALETTE.gold700, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
    const hw = (W - 0.42) / 2;
    const hx1 = leadX(isRtl, M, hw);
    const hx2 = leadX(isRtl, M + hw + 0.42, hw);
    s.addShape('roundRect', { x: hx1, y: 4.6, w: hw, h: 2.16, rectRadius: 0.08, fill: { color: 'FFFFFF' }, line: { color: 'DDD7C9', width: 0.9 } });
    s.addShape('rect', { x: hx1, y: 4.6, w: hw, h: 0.06, fill: { color: BRASS }, line: NO_LINE });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[65].sleeper, { role: 'body', primaryColor: PALETTE.inkDark, secondaryColor: PALETTE.inkMuted, primarySize: isMixed ? { ar: 14, en: 10.2, ml: 8.4 } : { ar: 16.5, en: 12, ml: 9.8 }, secondarySize: { ar: 11.5, en: 8.6, ml: 7.4 } }),
      { x: hx1 + 0.28, y: 4.78, w: hw - 0.56, h: 1.82, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    s.addShape('roundRect', { x: hx2, y: 4.6, w: hw, h: 2.16, rectRadius: 0.08, fill: { color: PINE_CARD }, line: NO_LINE });
    s.addShape('rect', { x: hx2, y: 4.6, w: hw, h: 0.06, fill: { color: BRASS_LT }, line: NO_LINE });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[65].deceased, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.gold200, primarySize: isMixed ? { ar: 15, en: 10.8, ml: 8.8 } : { ar: 18, en: 13, ml: 10.5 }, secondarySize: { ar: 12, en: 9, ml: 7.8 } }),
      { x: hx2 + 0.28, y: 4.78, w: hw - 0.56, h: 1.82, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  /* ── SLIDE 09: Q66 Resurrection Full-Bleed Horizon ───────────────────── */
  onProgress?.(56, 'Building Slides 9–11: Resurrection, Reckoning & Scale…');
  {
    const { s, meta } = makeProSlide(pptx, assets, ctx, 8, includeNotes, assets.bgProHorizon);
    addProTitle(s, ctx, { index: 9, eyebrow: meta.section, title: meta.title, dark: true });
    addProQStrip(s, ctx, 66, Q_CONTENT[66].q, true, 1.82, leadX(isRtl, M, 9.2), 9.2);

    const sw = (W - 0.52) / 3;
    Q_CONTENT[66].stages.forEach((st, i) => {
      const sx = leadX(isRtl, M + i * (sw + 0.26), sw);
      s.addShape('roundRect', { x: sx, y: 4.18, w: sw, h: 0.96, rectRadius: 0.08, fill: { color: PINE_DARK, transparency: 14 }, line: { color: BRASS_LT, width: 0.9 } });
      s.addText(`${formatDigits(i + 1, primary, true)}  ·  ${st.title[primary]}`, { x: sx + 0.22, y: 4.3, w: sw - 0.44, h: 0.26, fontSize: 9, bold: true, color: BRASS_LT, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
      s.addText(st.phrase[primary], { x: sx + 0.22, y: 4.6, w: sw - 0.44, h: 0.4, fontSize: 10.5, bold: true, color: PALETTE.creamText, align: isRtl ? 'right' : 'left', valign: 'middle', rtlMode: isRtl, margin: 0, fit: 'shrink' });
    });

    s.addShape('roundRect', { x: M, y: 5.36, w: W, h: 1.38, rectRadius: 0.08, fill: { color: PINE_DARK, transparency: 8 }, line: { color: BRASS_LT, width: 1 } });
    s.addShape('rect', { x: isRtl ? M + W - 0.08 : M, y: 5.36, w: 0.08, h: 1.38, fill: { color: BRASS_LT }, line: NO_LINE });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[66].answer, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.gold200, primarySize: bSz, secondarySize: sbSz, primaryPrefix: { ar: aPrefix('ar'), en: aPrefix('en'), ml: aPrefix('ml') }, prefixColor: PALETTE.gold200 }),
      { x: M + 0.36, y: 5.5, w: W - 0.72, h: 1.1, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  /* ── SLIDE 10: Q67 Reckoning 5/7 Monolith Split ──────────────────────── */
  {
    const { s, meta } = makeProSlide(pptx, assets, ctx, 9, includeNotes);
    const mw = 4.9;
    const mx = leadX(isRtl, M, mw);
    s.addImage({ data: assets.proBalanceMonolith, x: mx, y: 0.88, w: mw, h: 5.88 });
    s.addShape('rect', { x: mx, y: 0.88, w: mw, h: 0.075, fill: { color: BRASS_LT }, line: NO_LINE });
    s.addText(Q_CONTENT[67].surah[primary], { x: mx + 0.3, y: 1.24, w: mw - 0.6, h: 0.28, fontSize: 9.2, bold: true, color: BRASS_LT, align: 'center', margin: 0 });
    const vRuns: PptxGenJS.TextProps[] = [
      {
        text: `﴿ ${Q_CONTENT[67].verseAr} ﴾`,
        options: { fontFace: 'Amiri', fontSize: primary === 'ar' && !isMixed ? 25 : 20, bold: true, color: PALETTE.gold100, rtlMode: true, lang: 'ar-SA', align: 'center', lineSpacingMultiple: 1.4, breakLine: primary !== 'ar' || isMixed, paraSpaceAfter: 10 },
      },
    ];
    if (primary === 'en' || secondary === 'en') {
      vRuns.push({ text: Q_CONTENT[67].verseEn, options: { fontFace: 'Georgia', fontSize: 12.8, italic: true, color: PALETTE.gold200, align: 'center', lang: 'en-US', breakLine: primary === 'ml' || secondary === 'ml', paraSpaceAfter: 8 } });
    }
    if (primary === 'ml' || secondary === 'ml') {
      vRuns.push({ text: Q_CONTENT[67].verseMl, options: { fontFace: 'Nirmala UI', fontSize: 10.2, color: PALETTE.gold200, align: 'center', lang: 'ml-IN' } });
    }
    s.addText(vRuns, { x: mx + 0.34, y: 1.78, w: mw - 0.68, h: 4.1, valign: 'middle', margin: 0, fit: 'shrink' });

    const rw = W - mw - 0.52;
    const rx = leadX(isRtl, M + mw + 0.52, rw);
    addProTitle(s, ctx, { index: 10, eyebrow: meta.section, title: meta.title, dark: false, x: rx, w: rw });
    const qh = addProQStrip(s, ctx, 67, Q_CONTENT[67].q, false, 1.82, rx, rw);
    const y1 = 1.82 + qh + 0.24;
    s.addShape('roundRect', { x: rx, y: y1, w: rw, h: 2.15, rectRadius: 0.08, fill: { color: 'FFFFFF' }, line: { color: 'DDD7C9', width: 0.9 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[67].answer, { role: 'body', primaryColor: PALETTE.inkDark, secondaryColor: PALETTE.inkMuted, primarySize: bSz, secondarySize: sbSz, paraSpaceAfter: 4 }),
      { x: rx + 0.3, y: y1 + 0.14, w: rw - 0.6, h: 1.87, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    Q_CONTENT[67].pillars.forEach((pl, i) => {
      const py = y1 + 2.36 + i * 0.58;
      s.addShape('roundRect', { x: rx, y: py, w: rw, h: 0.46, rectRadius: 0.06, fill: { color: 'EFEAE0' }, line: { color: 'DDD5C5', width: 0.6 } });
      s.addText(`${formatDigits(i + 1, primary, true)}   ${pl[primary]}`, { x: rx + 0.22, y: py, w: rw - 0.44, h: 0.46, fontFace: pptFont(primary, 'ui'), fontSize: 10, bold: true, color: PINE_CARD, align: isRtl ? 'right' : 'left', valign: 'middle', rtlMode: isRtl, margin: 0, fit: 'shrink' });
    });
  }

  /* ── SLIDE 11: Q68 The Scale & Records ───────────────────────────────── */
  {
    const { s, meta } = makeProSlide(pptx, assets, ctx, 10, includeNotes);
    addProTitle(s, ctx, { index: 11, eyebrow: meta.section, title: meta.title, dark: false });
    const qh = addProQStrip(s, ctx, 68, Q_CONTENT[68].q, false, 1.8);
    const y1 = 1.8 + qh + 0.2;
    s.addShape('roundRect', { x: M, y: y1, w: W, h: 0.96, rectRadius: 0.08, fill: { color: 'FFFFFF' }, line: { color: 'DDD7C9', width: 0.9 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[68].intro, { role: 'body', align: 'center', primaryColor: PALETTE.inkDark, secondaryColor: PALETTE.inkMuted, primarySize: bSz, secondarySize: sbSz }),
      { x: M + 0.32, y: y1 + 0.08, w: W - 0.64, h: 0.8, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    s.addImage({ data: assets.balanceEmblem, x: SLIDE_W / 2 - 1.05, y: y1 + 1.12, w: 2.1, h: 0.72 });
    const cw = (W - 0.45) / 2;
    const cy = y1 + 1.98;
    const ch = 6.74 - cy;
    [
      { lead: M, bg: PINE_CARD, bar: BRASS_LT, tc: PALETTE.gold100, ttl: { ar: 'أصحاب اليمين · من رجح خيره', en: 'Right Hand · Good Outweighs', ml: 'വലതുപക്ഷം · നന്മ' }, txt: Q_CONTENT[68].goodFull },
      { lead: M + cw + 0.45, bg: '190F0D', bar: PALETTE.emberGold, tc: PALETTE.emberText, ttl: { ar: 'أصحاب الشمال · من رجح شره', en: 'Left Hand · Evil Outweighs', ml: 'ഇടതുപക്ഷം · തിന്മ' }, txt: Q_CONTENT[68].badFull },
    ].forEach((c) => {
      const x = leadX(isRtl, c.lead, cw);
      s.addShape('roundRect', { x, y: cy, w: cw, h: ch, rectRadius: 0.08, fill: { color: c.bg }, line: NO_LINE });
      s.addShape('rect', { x: isRtl ? x + cw - 0.075 : x, y: cy, w: 0.075, h: ch, fill: { color: c.bar }, line: NO_LINE });
      s.addText(c.ttl[primary], { x: x + 0.34, y: cy + 0.24, w: cw - 0.68, h: 0.38, fontFace: pptFont(primary, 'display'), fontSize: 16.5, bold: true, color: c.tc, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
      s.addText(
        buildBiRuns(ctx, c.txt, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: bSz, secondarySize: sbSz, boldPrimary: true }),
        { x: x + 0.34, y: cy + 0.7, w: cw - 0.68, h: ch - 0.92, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
  }

  /* ── SLIDE 12: Q69 As-Sirat Panorama + 4-Col Cadence Meter ───────────── */
  onProgress?.(72, 'Building Slides 12–13: Bridge, Intercession & Kawthar…');
  {
    const { s, meta } = makeProSlide(pptx, assets, ctx, 11, includeNotes);
    addProTitle(s, ctx, { index: 12, eyebrow: meta.section, title: meta.title, dark: true });
    const qh = addProQStrip(s, ctx, 69, Q_CONTENT[69].q, true, 1.78);
    const py = 1.78 + qh + 0.2;
    const ph = 1.3;
    s.addImage({ data: assets.proSiratPanorama, x: M, y: py, w: W, h: ph });
    s.addShape('rect', { x: M, y: py, w: W, h: ph, fill: { type: 'none' }, line: { color: BRASS_LT, width: 0.9 } });
    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: `${Q_CONTENT[69].def.ar} ${Q_CONTENT[69].believersLead.ar}`,
          en: `${Q_CONTENT[69].def.en} ${Q_CONTENT[69].believersLead.en}`,
          ml: `${Q_CONTENT[69].def.ml} ${Q_CONTENT[69].believersLead.ml}`,
        },
        { role: 'display', align: 'center', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.gold200, primarySize: isMixed ? { ar: 16.5, en: 12.2, ml: 10 } : { ar: 19.5, en: 14, ml: 11.5 }, boldPrimary: true }
      ),
      { x: M + 0.6, y: py + 0.14, w: W - 1.2, h: ph - 0.28, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    const cols = [
      { n: 'I', t: Q_CONTENT[69].speeds[0].title, b: Q_CONTENT[69].speeds[0].text, pct: 1.0, warn: false },
      { n: 'II', t: Q_CONTENT[69].speeds[1].title, b: Q_CONTENT[69].speeds[1].text, pct: 0.68, warn: false },
      { n: 'III', t: Q_CONTENT[69].speeds[2].title, b: Q_CONTENT[69].speeds[2].text, pct: 0.36, warn: false },
      { n: 'IV', t: Q_CONTENT[69].slipTitle, b: Q_CONTENT[69].slip, pct: 1.0, warn: true },
    ];
    const cw = (W - 0.66) / 4;
    const cy = py + ph + 0.24;
    const ch = 6.12 - cy;
    cols.forEach((c, i) => {
      const x = leadX(isRtl, M + i * (cw + 0.22), cw);
      s.addShape('roundRect', { x, y: cy, w: cw, h: ch, rectRadius: 0.08, fill: { color: c.warn ? '221310' : '082E23' }, line: { color: c.warn ? PALETTE.emberGold : '386656', width: 0.9 } });
      s.addText(c.n, { x: x + 0.22, y: cy + 0.16, w: cw - 0.44, h: 0.24, fontFace: 'Georgia', fontSize: 10.5, bold: true, color: BRASS_LT, align: isRtl ? 'right' : 'left', margin: 0 });
      const barW = cw - 0.44;
      s.addShape('rect', { x: x + 0.22, y: cy + 0.48, w: barW, h: 0.055, fill: { color: '1D4136' }, line: NO_LINE });
      s.addShape('rect', { x: isRtl ? x + 0.22 + barW * (1 - c.pct) : x + 0.22, y: cy + 0.48, w: barW * c.pct, h: 0.055, fill: { color: c.warn ? PALETTE.emberGold : BRASS_LT }, line: NO_LINE });
      s.addText(
        buildBiRuns(ctx, c.t, { role: 'display', primaryColor: c.warn ? PALETTE.emberText : PALETTE.gold100, secondaryColor: PALETTE.creamSoft, primarySize: { ar: 18, en: 13.5, ml: 10.5 }, boldPrimary: true }),
        { x: x + 0.22, y: cy + 0.64, w: barW, h: 0.5, valign: 'middle', margin: 0, fit: 'shrink' }
      );
      s.addText(
        buildBiRuns(ctx, c.b, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: { ar: 13.8, en: 10.2, ml: 8.4 }, secondarySize: { ar: 10.6, en: 8.4, ml: 7.2 } }),
        { x: x + 0.22, y: cy + 1.18, w: barW, h: ch - 1.34, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });

    s.addText(
      buildBiRuns(ctx, Q_CONTENT[69].maxim, { role: 'display', align: 'center', primaryColor: PALETTE.gold200, secondaryColor: PALETTE.creamSoft, primarySize: { ar: 16.5, en: 12, ml: 9.8 }, boldPrimary: true }),
      { x: M, y: 6.28, w: W, h: 0.56, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  /* ── SLIDE 13: Q70–73 Intercession & Al-Kawthar 8/4 Dossier ──────────── */
  {
    const { s, meta } = makeProSlide(pptx, assets, ctx, 12, includeNotes);
    addProTitle(s, ctx, { index: 13, eyebrow: meta.section, title: meta.title, dark: false });
    const lw = 7.95;
    const rw = W - lw - 0.42;
    const lx = leadX(isRtl, M, lw);
    const rx = leadX(isRtl, M + lw + 0.42, rw);

    // Q70–71 card
    s.addShape('roundRect', { x: lx, y: 1.84, w: lw, h: 2.15, rectRadius: 0.08, fill: { color: 'FFFFFF' }, line: { color: 'DDD7C9', width: 0.9 } });
    s.addText(`${qTagShort(70, primary)}  ·  ${Q_CONTENT[70].q[primary]}`, { x: lx + 0.26, y: 1.98, w: lw - 0.52, h: 0.28, fontSize: 10, bold: true, color: PINE_CARD, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
    const gw = (lw - 0.88) / 4;
    Q_CONTENT[70].groups.forEach((g, i) => {
      const gx = lx + 0.26 + (isRtl ? 3 - i : i) * (gw + 0.12);
      s.addShape('roundRect', { x: gx, y: 2.34, w: gw, h: 0.94, rectRadius: 0.06, fill: { color: 'F4EFE4' }, line: { color: 'D7C7A1', width: 0.75 } });
      s.addText(
        buildBiRuns(ctx, g, { role: 'display', align: 'center', primaryColor: PINE_CARD, secondaryColor: PALETTE.inkMuted, primarySize: { ar: 15.5, en: 11.2, ml: 8.8 }, boldPrimary: true }),
        { x: gx + 0.08, y: 2.42, w: gw - 0.16, h: 0.78, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
    s.addShape('roundRect', { x: lx + 0.26, y: 3.4, w: lw - 0.52, h: 0.44, rectRadius: 0.06, fill: { color: PINE_CARD }, line: NO_LINE });
    s.addText(`${qTagShort(71, primary)}  ·  ${Q_CONTENT[71].a[primary]}`, { x: lx + 0.36, y: 3.4, w: lw - 0.72, h: 0.44, fontSize: 10.5, bold: true, color: PALETTE.gold100, align: 'center', valign: 'middle', rtlMode: isRtl, margin: 0, fit: 'shrink' });

    // Q72 card + two verses
    s.addShape('roundRect', { x: lx, y: 4.18, w: lw, h: 2.6, rectRadius: 0.08, fill: { color: 'FFFFFF' }, line: { color: 'DDD7C9', width: 0.9 } });
    s.addShape('rect', { x: isRtl ? lx + lw - 0.07 : lx, y: 4.18, w: 0.07, h: 2.6, fill: { color: PALETTE.emberDark }, line: NO_LINE });
    s.addText(`${qTagShort(72, primary)}  ·  ${Q_CONTENT[72].q[primary]}`, { x: lx + 0.26, y: 4.3, w: lw - 0.52, h: 0.26, fontSize: 10, bold: true, color: PALETTE.obsidianHead, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[72].a, { role: 'body', primaryColor: PALETTE.inkDark, secondaryColor: PALETTE.inkMuted, primarySize: isMixed ? { ar: 13.5, en: 9.8, ml: 8.2 } : { ar: 16, en: 11.4, ml: 9.4 }, secondarySize: { ar: 11, en: 8.2, ml: 7.1 } }),
      { x: lx + 0.26, y: 4.58, w: lw - 0.52, h: 0.98, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    const vw = (lw - 0.68) / 2;
    addVerseMini(s, ctx, isRtl ? lx + 0.26 + vw + 0.16 : lx + 0.26, 5.64, vw, 1.0, Q_CONTENT[72].v1Ar, Q_CONTENT[72].v1En, Q_CONTENT[72].v1Ml);
    addVerseMini(s, ctx, isRtl ? lx + 0.26 : lx + 0.26 + vw + 0.16, 5.64, vw, 1.0, Q_CONTENT[72].v2Ar, Q_CONTENT[72].v2En, Q_CONTENT[72].v2Ml);

    // 4-col Al-Kawthar dark card (Q73)
    s.addShape('roundRect', { x: rx, y: 1.84, w: rw, h: 4.94, rectRadius: 0.08, fill: { color: PINE_CARD }, line: NO_LINE });
    s.addShape('rect', { x: rx, y: 1.84, w: rw, h: 0.065, fill: { color: BRASS_LT }, line: NO_LINE });
    s.addImage({ data: assets.kawtharBanner, x: rx, y: 1.905, w: rw, h: 1.18 });
    s.addText(`﴿${Q_CONTENT[73].verseAr}﴾`, { x: rx + 0.16, y: 2.6, w: rw - 0.32, h: 0.42, fontFace: 'Amiri', fontSize: 17, bold: true, color: PALETTE.gold100, align: 'center', rtlMode: true, margin: 0 });
    s.addText(Q_CONTENT[73].def[primary], { x: rx + 0.26, y: 3.22, w: rw - 0.52, h: 0.48, fontFace: pptFont(primary, 'display'), fontSize: 16.5, bold: true, color: PALETTE.gold100, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0, fit: 'shrink' });
    Q_CONTENT[73].traits.forEach((tr, i) => {
      const ty = 3.84 + i * 0.94;
      s.addShape('roundRect', { x: rx + 0.24, y: ty, w: rw - 0.48, h: 0.82, rectRadius: 0.06, fill: { color: '0A3629' }, line: { color: '3B6959', width: 0.7 } });
      s.addText(`${formatDigits(i + 1, primary)}. ${tr.label[primary]}`, { x: rx + 0.36, y: ty + 0.08, w: rw - 0.72, h: 0.2, fontSize: 7.8, bold: true, color: BRASS_LT, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
      s.addText(
        buildBiRuns(ctx, tr.text, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: { ar: 13.5, en: 9.8, ml: 8.2 }, secondarySize: { ar: 10.5, en: 8.2, ml: 7.1 }, boldPrimary: true }),
        { x: rx + 0.36, y: ty + 0.28, w: rw - 0.72, h: 0.48, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
  }

  /* ── SLIDE 14: Q74–76 Final Judgments & Branch Diagram ───────────────── */
  onProgress?.(86, 'Building Slides 14–15: Judgments, Abodes & Closing…');
  {
    const { s, meta } = makeProSlide(pptx, assets, ctx, 13, includeNotes);
    addProTitle(s, ctx, { index: 14, eyebrow: meta.section, title: meta.title, dark: false });
    const cw = (W - 0.44) / 2;
    [
      { lead: M, bg: PINE_CARD, bar: BRASS_LT, tc: PALETTE.gold100, num: 74, q: Q_CONTENT[74].q, a: Q_CONTENT[74].a },
      { lead: M + cw + 0.44, bg: '190F0D', bar: PALETTE.emberGold, tc: PALETTE.emberText, num: 75, q: Q_CONTENT[75].q, a: Q_CONTENT[75].a },
    ].forEach((c) => {
      const x = leadX(isRtl, c.lead, cw);
      s.addShape('roundRect', { x, y: 1.84, w: cw, h: 2.02, rectRadius: 0.08, fill: { color: c.bg }, line: NO_LINE });
      s.addShape('rect', { x: isRtl ? x + cw - 0.075 : x, y: 1.84, w: 0.075, h: 2.02, fill: { color: c.bar }, line: NO_LINE });
      s.addText(`${qPrefix(c.num, primary)} ${c.q[primary]}`, { x: x + 0.28, y: 2.0, w: cw - 0.56, h: 0.42, fontFace: pptFont(primary, 'display'), fontSize: 13.5, bold: true, color: c.tc, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0, fit: 'shrink' });
      s.addText(
        buildBiRuns(ctx, c.a, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: bSz, secondarySize: sbSz }),
        { x: x + 0.28, y: 2.48, w: cw - 0.56, h: 1.22, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });

    // Q76 Panel
    s.addShape('roundRect', { x: M, y: 4.08, w: W, h: 2.7, rectRadius: 0.08, fill: { color: 'FFFFFF' }, line: { color: 'DDD7C9', width: 0.9 } });
    s.addShape('rect', { x: M, y: 4.08, w: W, h: 0.06, fill: { color: BRASS }, line: NO_LINE });
    s.addText(`${qPrefix(76, primary)} ${Q_CONTENT[76].q[primary]}`, { x: M + 0.3, y: 4.24, w: W - 0.6, h: 0.34, fontFace: pptFont(primary, 'display'), fontSize: 14.5, bold: true, color: PINE_CARD, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
    const bw = (W - 0.96) / 2;
    [
      { lead: M + 0.3, bg: 'F1F6F3', brd: 'B8CEC3', txt: Q_CONTENT[76].branch1, clr: PINE_CARD },
      { lead: M + 0.3 + bw + 0.36, bg: 'FAF3EE', brd: 'D7B9AE', txt: Q_CONTENT[76].branch2, clr: PALETTE.obsidianHead },
    ].forEach((b) => {
      const x = leadX(isRtl, b.lead, bw);
      s.addShape('roundRect', { x, y: 4.68, w: bw, h: 1.06, rectRadius: 0.06, fill: { color: b.bg }, line: { color: b.brd, width: 0.8 } });
      s.addText(
        buildBiRuns(ctx, b.txt, { role: 'body', primaryColor: b.clr, secondaryColor: PALETTE.inkMuted, primarySize: isMixed ? { ar: 14, en: 10.2, ml: 8.4 } : { ar: 16.5, en: 12, ml: 9.8 }, secondarySize: { ar: 11.4, en: 8.6, ml: 7.4 }, boldPrimary: true }),
        { x: x + 0.22, y: 4.76, w: bw - 0.44, h: 0.9, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
    s.addShape('downArrow', { x: SLIDE_W / 2 - 0.1, y: 5.82, w: 0.2, h: 0.18, fill: { color: BRASS }, line: NO_LINE });
    s.addShape('roundRect', { x: M + 0.3, y: 6.06, w: W - 0.6, h: 0.56, rectRadius: 0.06, fill: { color: PALETTE.emerald800 }, line: { color: BRASS_LT, width: 0.9 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[76].final, { role: 'display', align: 'center', primaryColor: PALETTE.gold100, secondaryColor: PALETTE.creamText, primarySize: { ar: 17.5, en: 12.8, ml: 10.2 }, boldPrimary: true }),
      { x: M + 0.5, y: 6.1, w: W - 1.0, h: 0.48, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  /* ── SLIDE 15: Q77–78 Paradise & Hellfire Diptych + Key Lesson ───────── */
  {
    const { s, meta } = makeProSlide(pptx, assets, ctx, 14, includeNotes);
    addProTitle(s, ctx, { index: 15, eyebrow: meta.section, title: meta.title, dark: true });
    const cw = (W - 0.46) / 2;
    const cy = 1.86;
    const ch = 3.74;
    [
      {
        lead: M,
        img: assets.proParadiseDiptych,
        brd: BRASS_LT,
        tc: PALETTE.gold200,
        badge: `${qTagShort(77, primary)} · ${Q_CONTENT[77].q[primary]}`,
        name: Q_CONTENT[77].name,
        body: {
          ar: `${Q_CONTENT[77].line1.ar} ${Q_CONTENT[77].line2.ar} ${Q_CONTENT[77].line3.ar}`,
          en: `${Q_CONTENT[77].line1.en} ${Q_CONTENT[77].line2.en} ${Q_CONTENT[77].line3.en}`,
          ml: `${Q_CONTENT[77].line1.ml} ${Q_CONTENT[77].line2.ml} ${Q_CONTENT[77].line3.ml}`,
        },
      },
      {
        lead: M + cw + 0.46,
        img: assets.proJahannamDiptych,
        brd: PALETTE.emberGold,
        tc: PALETTE.emberText,
        badge: `${qTagShort(78, primary)} · ${Q_CONTENT[78].q[primary]}`,
        name: Q_CONTENT[78].name,
        body: {
          ar: `${Q_CONTENT[78].line1.ar} ${Q_CONTENT[78].line2.ar}`,
          en: `${Q_CONTENT[78].line1.en} ${Q_CONTENT[78].line2.en}`,
          ml: `${Q_CONTENT[78].line1.ml} ${Q_CONTENT[78].line2.ml}`,
        },
      },
    ].forEach((d) => {
      const x = leadX(isRtl, d.lead, cw);
      s.addImage({ data: d.img, x, y: cy, w: cw, h: ch });
      s.addShape('rect', { x, y: cy, w: cw, h: ch, fill: { type: 'none' }, line: { color: d.brd, width: 1.1 } });
      s.addText(d.badge, { x: x + 0.32, y: cy + 0.24, w: cw - 0.64, h: 0.3, fontSize: 9.5, bold: true, color: d.tc, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
      s.addText(
        buildBiRuns(ctx, d.name, { role: 'display', primaryColor: d.tc, secondaryColor: PALETTE.creamSoft, primarySize: { ar: 34, en: 26, ml: 20 }, boldPrimary: true }),
        { x: x + 0.32, y: cy + 1.05, w: cw - 0.64, h: 0.9, valign: 'bottom', margin: 0, fit: 'shrink' }
      );
      s.addText(
        buildBiRuns(ctx, d.body, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: isMixed ? { ar: 14.5, en: 10.6, ml: 8.8 } : { ar: 17.5, en: 12.6, ml: 10.2 }, secondarySize: { ar: 11.8, en: 8.8, ml: 7.6 }, paraSpaceAfter: 4 }),
        { x: x + 0.32, y: cy + 2.02, w: cw - 0.64, h: 1.5, valign: 'top', margin: 0, fit: 'shrink' }
      );
    });

    // Capstone Key Lesson Footer Box
    s.addShape('roundRect', { x: M, y: 5.82, w: W, h: 0.96, rectRadius: 0.08, fill: { color: '082E23' }, line: { color: BRASS_LT, width: 1.1 } });
    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'الدرس المستفاد: الإيمان باليوم الآخر يثمر الاستقامة على الصراط المستقيم، وأداء الفرائض، ومراقبة الأعمال طمعاً في رحمة الله.   ·   تمَّ بحمد الله تعالى',
          en: 'Key Lesson: Belief in the Hereafter nurtures uprightness on the straight path, fulfilling obligations, and mindfulness of every deed.',
          ml: 'പ്രധാന പാഠം: അന്ത്യദിന വിശ്വാസം നേർമാർഗ്ഗത്തിലെ സ്ഥിരതയ്ക്കും കടമകൾ പാലിക്കുന്നതിനും കർമ്മങ്ങളിലെ സൂക്ഷ്മതയ്ക്കും പ്രേരണയാകുന്നു.',
        },
        { role: 'ui', align: 'center', primaryColor: PALETTE.gold100, secondaryColor: PALETTE.creamSoft, primarySize: { ar: 11.2, en: 10.5, ml: 9 }, boldPrimary: true, italicEnSecondary: false }
      ),
      { x: M + 0.36, y: 5.9, w: W - 0.72, h: 0.8, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  onProgress?.(97, 'Applying smooth slide fade transitions…');
  const bytes = await applyOoxmlPolish(pptx, { isRtl, includeTransitions });
  const filename = buildExportFilename('pro', langMode);
  return { filename, bytes };
}

export async function exportProModelPptx(
  options: ExportPptxOptions
): Promise<PptxExportResult> {
  const { filename, bytes } = await buildProModelPptxBytes(options);
  const result = triggerPptxDownload(bytes, filename);
  options.onProgress?.(100, 'Ready!');
  return result;
}
