import PptxGenJS from 'pptxgenjs';
import {
  ACADEMIC_BADGE,
  BOOK_TITLE,
  BOOK_TOPIC,
  FULL_META,
  Q_CONTENT,
  REF_RANGE,
} from '../data/content';
import {
  aPrefix,
  formatDigits,
  qPrefix,
  type TriText,
} from '../i18n/LanguageContext';
import type { SlideTheme } from '../components/IslamicOrnaments';
import {
  addSlideChrome,
  applyOoxmlPolish,
  buildBiRuns,
  buildExportFilename,
  getLangCtx,
  leadX,
  loadPptVisualAssets,
  PALETTE,
  pptFont,
  SLIDE_W,
  triggerPptxDownload,
  type LangCtx,
  type PptVisualAssets,
  type PptxExportResult,
} from './pptxTheme';
import type { ExportPptxOptions } from './exportSyncloPptx';

const TOTAL = 22;
const M = 0.54;
const W = SLIDE_W - M * 2; // 12.253"

function addNotes(slide: PptxGenJS.Slide, ctx: LangCtx, note: TriText, enabled: boolean) {
  if (!enabled) return;
  slide.addNotes(
    ctx.isMixed && ctx.secondary
      ? `${note[ctx.primary]}\n\n---\n${note[ctx.secondary]}`
      : note[ctx.primary]
  );
}

function addHeading(
  s: PptxGenJS.Slide,
  ctx: LangCtx,
  text: TriText,
  theme: SlideTheme,
  y = 0.88,
  h = 0.72,
  align: 'lead' | 'center' = 'lead',
  x = M,
  w = W
) {
  s.addText(
    buildBiRuns(ctx, text, {
      role: 'display',
      align,
      primaryColor: theme === 'ivory' ? PALETTE.emerald900 : theme === 'ember' ? PALETTE.emberText : PALETTE.gold200,
      secondaryColor: theme === 'ivory' ? PALETTE.gold700 : PALETTE.gold300,
      primarySize: ctx.isMixed ? { ar: 22.5, en: 18.5, ml: 14 } : { ar: 27, en: 22, ml: 16.5 },
      secondarySize: { ar: 15, en: 12, ml: 10 },
      boldPrimary: true,
      paraSpaceAfter: 1,
    }),
    { x, y, w, h, valign: 'middle', margin: 0, fit: 'shrink' }
  );
}

function addQBanner(
  s: PptxGenJS.Slide,
  ctx: LangCtx,
  num: number,
  q: TriText,
  theme: SlideTheme,
  y: number,
  x = M,
  w = W
): number {
  const h = ctx.isMixed ? 0.92 : 0.74;
  const isEmber = theme === 'ember';
  const fillHex = isEmber ? '261511' : PALETTE.emerald800;
  const borderHex = isEmber ? PALETTE.emberGold : PALETTE.gold400;

  s.addShape('roundRect', {
    x,
    y,
    w,
    h,
    rectRadius: 0.1,
    fill: { color: fillHex },
    line: { color: borderHex, width: 1.1 },
  });
  s.addShape('rect', {
    x: ctx.isRtl ? x + w - 0.08 : x,
    y: y + 0.03,
    w: 0.08,
    h: h - 0.06,
    fill: { color: borderHex },
    line: { type: 'none' },
  });

  const badgeSz = 0.48;
  const bx = ctx.isRtl ? x + w - 0.24 - badgeSz : x + 0.24;
  s.addShape('roundRect', {
    x: bx,
    y: y + (h - badgeSz) / 2,
    w: badgeSz,
    h: badgeSz,
    rectRadius: 0.14,
    fill: { color: PALETTE.forest900 },
    line: { color: PALETTE.gold200, width: 1 },
  });
  s.addText(formatDigits(num, ctx.primary), {
    x: bx,
    y: y + (h - badgeSz) / 2,
    w: badgeSz,
    h: badgeSz,
    fontFace: pptFont(ctx.primary, 'display'),
    fontSize: 13.5,
    bold: true,
    color: PALETTE.gold100,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });

  const tx = ctx.isRtl ? x + 0.2 : bx + badgeSz + 0.18;
  const tw = w - badgeSz - 0.62;
  s.addText(
    buildBiRuns(ctx, q, {
      role: 'display',
      primaryColor: PALETTE.creamText,
      secondaryColor: 'EFE4CB',
      primarySize: ctx.isMixed ? { ar: 15.5, en: 12.2, ml: 10.2 } : { ar: 18, en: 14, ml: 11.6 },
      secondarySize: { ar: 12.8, en: 10.2, ml: 8.8 },
      boldPrimary: true,
      italicEnSecondary: false,
      paraSpaceAfter: 2,
      primaryPrefix: { ar: qPrefix(num, 'ar'), en: qPrefix(num, 'en'), ml: qPrefix(num, 'ml') },
      secondaryPrefix: { ar: qPrefix(num, 'ar'), en: qPrefix(num, 'en'), ml: qPrefix(num, 'ml') },
      prefixColor: isEmber ? PALETTE.emberText : PALETTE.gold200,
    }),
    { x: tx, y: y + 0.06, w: tw, h: h - 0.12, valign: 'middle', margin: 0, fit: 'shrink' }
  );

  return h;
}

function addVerseBox(
  s: PptxGenJS.Slide,
  ctx: LangCtx,
  opts: {
    x: number;
    y: number;
    w: number;
    h: number;
    intro?: TriText;
    ar: string;
    en: string;
    ml: string;
    surah?: TriText;
  }
) {
  const { primary, secondary, isMixed } = ctx;
  s.addShape('roundRect', {
    x: opts.x,
    y: opts.y,
    w: opts.w,
    h: opts.h,
    rectRadius: 0.12,
    fill: { color: PALETTE.emerald900 },
    line: { color: PALETTE.gold300, width: 1.2 },
  });

  const runs: PptxGenJS.TextProps[] = [];
  if (opts.intro) {
    runs.push({
      text: opts.intro[primary],
      options: {
        fontFace: pptFont(primary, 'ui'),
        fontSize: 9.5,
        bold: true,
        color: PALETTE.gold300,
        align: 'center',
        rtlMode: ctx.isRtl,
        breakLine: true,
        paraSpaceAfter: 2,
      },
    });
  }
  runs.push({
    text: `﴿ ${opts.ar} ﴾`,
    options: {
      fontFace: 'Amiri',
      fontSize: primary === 'ar' && !isMixed ? 19.5 : 15.5,
      bold: true,
      color: PALETTE.gold100,
      rtlMode: true,
      lang: 'ar-SA',
      align: 'center',
      breakLine: primary !== 'ar' || isMixed || Boolean(opts.surah),
      paraSpaceAfter: 3,
    },
  });
  if (primary === 'en' || secondary === 'en') {
    runs.push({
      text: opts.en,
      options: {
        fontFace: 'Georgia',
        fontSize: 10.8,
        italic: true,
        color: PALETTE.gold200,
        align: 'center',
        lang: 'en-US',
        breakLine: primary === 'ml' || secondary === 'ml' || Boolean(opts.surah),
        paraSpaceAfter: 2,
      },
    });
  }
  if (primary === 'ml' || secondary === 'ml') {
    runs.push({
      text: opts.ml,
      options: {
        fontFace: 'Nirmala UI',
        fontSize: 9.2,
        color: PALETTE.gold200,
        align: 'center',
        lang: 'ml-IN',
        breakLine: Boolean(opts.surah),
        paraSpaceAfter: 2,
      },
    });
  }
  if (opts.surah) {
    runs.push({
      text: opts.surah[primary],
      options: {
        fontFace: pptFont(primary, 'ui'),
        fontSize: 8.5,
        color: PALETTE.gold300,
        align: 'center',
        rtlMode: ctx.isRtl,
      },
    });
  }

  s.addText(runs, {
    x: opts.x + 0.3,
    y: opts.y + 0.08,
    w: opts.w - 0.6,
    h: opts.h - 0.16,
    valign: 'middle',
    margin: 0,
    fit: 'shrink',
  });
}

function initSlide(
  pptx: PptxGenJS,
  assets: PptVisualAssets,
  ctx: LangCtx,
  idx: number,
  includeNotes: boolean,
  bgOverride?: string
): PptxGenJS.Slide {
  const meta = FULL_META[idx];
  const s = pptx.addSlide();
  s.background = {
    data:
      bgOverride ??
      (meta.theme === 'ivory'
        ? assets.bgIvory
        : meta.theme === 'ember'
          ? assets.bgEmber
          : assets.bgEmerald),
  };
  addSlideChrome(s, assets, ctx, {
    slideNum: meta.id,
    totalSlides: TOTAL,
    theme: meta.theme,
    section: meta.section,
    questionBadge: meta.questionLabel,
  });
  addNotes(s, ctx, meta.presenterNote, includeNotes);
  return s;
}

export async function exportFullModelPptx(
  options: ExportPptxOptions
): Promise<PptxExportResult> {
  const { langMode, includeTransitions = true, includeNotes = true, onProgress } = options;
  const ctx = getLangCtx(langMode);
  const { primary, isMixed, isRtl } = ctx;

  onProgress?.(10, 'Loading visuals & Islamic patterns…');
  const assets = await loadPptVisualAssets();

  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.rtlMode = isRtl;
  pptx.title = `${BOOK_TITLE[primary]} — ${BOOK_TOPIC[primary]} (${REF_RANGE[primary]})`;
  pptx.author = 'Al-Jawāhir al-Kalāmiyyah Academic Presentation';

  const bodySz = isMixed ? { ar: 15.8, en: 11.5, ml: 9.6 } : { ar: 19, en: 13.8, ml: 11.2 };
  const secSz = { ar: 13.2, en: 10, ml: 8.6 };

  // 1. Cover
  onProgress?.(18, 'Building Cover & Roadmap…');
  {
    const s = pptx.addSlide();
    s.background = { data: assets.bgCoverRtl };
    addNotes(s, ctx, FULL_META[0].presenterNote, includeNotes);

    s.addShape('roundRect', {
      x: 1.45,
      y: 0.9,
      w: SLIDE_W - 2.9,
      h: 5.7,
      rectRadius: 0.16,
      fill: { color: PALETTE.forest900, transparency: 28 },
      line: { color: PALETTE.gold400, width: 1.4 },
    });
    s.addImage({ data: assets.rosetteGold, x: SLIDE_W / 2 - 0.34, y: 1.22, w: 0.68, h: 0.68 });
    s.addText(ACADEMIC_BADGE[primary], {
      x: 2.2,
      y: 2.02,
      w: SLIDE_W - 4.4,
      h: 0.32,
      fontFace: pptFont(primary, 'ui'),
      fontSize: 10.5,
      bold: true,
      color: PALETTE.gold200,
      align: 'center',
      rtlMode: isRtl,
    });
    s.addText(
      buildBiRuns(ctx, BOOK_TITLE, {
        role: 'display',
        align: 'center',
        primaryColor: PALETTE.creamText,
        secondaryColor: PALETTE.creamSoft,
        primarySize: { ar: 25, en: 20, ml: 15 },
        secondarySize: { ar: 17, en: 13.5, ml: 11 },
        boldPrimary: true,
      }),
      { x: 1.9, y: 2.42, w: SLIDE_W - 3.8, h: 0.96, valign: 'middle', fit: 'shrink' }
    );
    s.addText(
      buildBiRuns(ctx, BOOK_TOPIC, {
        role: 'display',
        align: 'center',
        primaryColor: PALETTE.gold200,
        secondaryColor: PALETTE.gold300,
        primarySize: isMixed ? { ar: 52, en: 42, ml: 30 } : { ar: 62, en: 48, ml: 36 },
        secondarySize: { ar: 24, en: 20, ml: 16 },
        boldPrimary: true,
      }),
      { x: 1.9, y: 3.45, w: SLIDE_W - 3.8, h: 1.55, valign: 'middle', fit: 'shrink' }
    );
    s.addImage({ data: assets.dividerGold, x: SLIDE_W / 2 - 2.1, y: 5.15, w: 4.2, h: 0.18 });
    s.addText(
      buildBiRuns(ctx, REF_RANGE, {
        role: 'ui',
        align: 'center',
        primaryColor: PALETTE.gold100,
        secondaryColor: PALETTE.gold300,
        primarySize: { ar: 15, en: 13, ml: 11.5 },
        boldPrimary: true,
        italicEnSecondary: false,
      }),
      { x: 3.6, y: 5.5, w: SLIDE_W - 7.2, h: 0.65, valign: 'middle' }
    );
  }

  // 2. Roadmap
  {
    const s = initSlide(pptx, assets, ctx, 1, includeNotes);
    addHeading(s, ctx, FULL_META[1].title, 'ivory');
    const items: { n: number; t: TriText; q: TriText }[] = [
      { n: 1, t: { ar: 'معنى اليوم الآخر والإيمان به', en: 'Meaning & Belief in the Last Day', ml: 'അന്ത്യദിനത്തിന്റെ അർത്ഥവും വിശ്വാസവും' }, q: { ar: 'س ٦٠–٦١', en: 'Q60–61', ml: 'ചോ 60–61' } },
      { n: 2, t: { ar: 'سؤال القبر', en: 'Questioning in the Grave', ml: 'ഖബറിലെ ചോദ്യം' }, q: { ar: 'س ٦٢ (١/٢)', en: 'Q62 (1/2)', ml: 'ചോ 62 (1/2)' } },
      { n: 3, t: { ar: 'نعيم القبر وعذابه', en: 'Blessings & Punishment', ml: 'ഖബറിലെ സുഖവും ശിക്ഷയും' }, q: { ar: 'س ٦٢ (٢/٢)', en: 'Q62 (2/2)', ml: 'ചോ 62 (2/2)' } },
      { n: 4, t: { ar: 'عموم السؤال وحجب الغيب ومثاله', en: 'Scope, Wisdom & Analogy', ml: 'വ്യാപ്തി, യുക്തി, ഉദാഹരണം' }, q: { ar: 'س ٦٣–٦٥', en: 'Q63–65', ml: 'ചോ 63–65' } },
      { n: 5, t: { ar: 'حشر الأجساد', en: 'Resurrection of Bodies', ml: 'ശരീരങ്ങളുടെ പുനരുത്ഥാനം' }, q: { ar: 'س ٦٦', en: 'Q66', ml: 'ചോ 66' } },
      { n: 6, t: { ar: 'الحساب وشهادة الجوارح', en: 'The Day of Reckoning', ml: 'വിചാരണ ദിനം' }, q: { ar: 'س ٦٧', en: 'Q67', ml: 'ചോ 67' } },
      { n: 7, t: { ar: 'الميزان وإعطاء الكتب', en: 'Scale & Records of Deeds', ml: 'തുലാസും കർമ്മരേഖയും' }, q: { ar: 'س ٦٨', en: 'Q68', ml: 'ചോ 68' } },
      { n: 8, t: { ar: 'الصراط وأحوال العبور', en: 'The Bridge (aṣ-Ṣirāṭ)', ml: 'സ്വിറാത്വ് പാലം' }, q: { ar: 'س ٦٩', en: 'Q69', ml: 'ചോ 69' } },
      { n: 9, t: { ar: 'الشفاعة وأحكامها', en: 'Intercession & Rulings', ml: 'ശഫാഅത്തും വിധികളും' }, q: { ar: 'س ٧٠–٧٢', en: 'Q70–72', ml: 'ചോ 70–72' } },
      { n: 10, t: { ar: 'الكوثر والمآل: الجنة وجهنم', en: 'Al-Kawthar, Paradise & Hellfire', ml: 'കൗസർ, സ്വർഗ്ഗം, നരകം' }, q: { ar: 'س ٧٣–٧٨', en: 'Q73–78', ml: 'ചോ 73–78' } },
    ];
    const cw = (W - 0.45) / 2;
    const rh = 0.88;
    items.forEach((it, idx) => {
      const col = Math.floor(idx / 5);
      const row = idx % 5;
      const x = leadX(isRtl, M + col * (cw + 0.45), cw);
      const y = 1.82 + row * (rh + 0.12);
      s.addShape('roundRect', { x, y, w: cw, h: rh, rectRadius: 0.1, fill: { color: PALETTE.ivoryCard }, line: { color: 'D5C49E', width: 0.9 } });
      const nx = isRtl ? x + cw - 0.62 : x + 0.16;
      s.addShape('roundRect', { x: nx, y: y + 0.2, w: 0.46, h: 0.46, rectRadius: 0.08, fill: { color: PALETTE.emerald900 }, line: { color: PALETTE.gold400, width: 0.8 } });
      s.addText(formatDigits(it.n, primary), { x: nx, y: y + 0.2, w: 0.46, h: 0.46, fontSize: 12, bold: true, color: PALETTE.gold200, align: 'center', valign: 'middle', margin: 0 });
      s.addText(
        buildBiRuns(ctx, it.t, { role: 'display', primaryColor: PALETTE.emerald900, secondaryColor: PALETTE.inkMuted, primarySize: { ar: 15.5, en: 12.5, ml: 10 }, secondarySize: { ar: 11.5, en: 9.5, ml: 8 }, boldPrimary: true }),
        { x: isRtl ? x + 1.25 : x + 0.74, y: y + 0.08, w: cw - 2.0, h: rh - 0.16, valign: 'middle', margin: 0, fit: 'shrink' }
      );
      s.addText(it.q[primary], { x: isRtl ? x + 0.14 : x + cw - 1.18, y, w: 1.04, h: rh, fontSize: 8.8, bold: true, color: PALETTE.gold600, align: 'center', valign: 'middle', margin: 0 });
    });
  }

  // 3. Q60
  onProgress?.(28, 'Building Questions 60–65…');
  {
    const s = initSlide(pptx, assets, ctx, 2, includeNotes, assets.bgMosqueBackdrop);
    const colW = 8.05;
    const cx = leadX(isRtl, M, colW);
    addHeading(s, ctx, FULL_META[2].title, 'emerald', 0.92, 0.72, 'lead', cx, colW);
    const qh = addQBanner(s, ctx, 60, Q_CONTENT[60].q, 'emerald', 1.76, cx, colW);
    const y1 = 1.76 + qh + 0.26;
    [Q_CONTENT[60].part1, Q_CONTENT[60].part2].forEach((part, i) => {
      const ch = i === 0 ? 1.98 : 1.56;
      const cy = i === 0 ? y1 : y1 + 2.2;
      s.addShape('roundRect', { x: cx, y: cy, w: colW, h: ch, rectRadius: 0.12, fill: { color: '06241B' }, line: { color: PALETTE.gold400, width: 0.95 } });
      s.addText(
        buildBiRuns(ctx, part, {
          role: 'body',
          primaryColor: PALETTE.creamText,
          secondaryColor: PALETTE.creamSoft,
          primarySize: bodySz,
          secondarySize: secSz,
          paraSpaceAfter: 4,
          primaryPrefix: i === 0 ? { ar: aPrefix('ar'), en: aPrefix('en'), ml: aPrefix('ml') } : undefined,
          prefixColor: PALETTE.gold200,
        }),
        { x: cx + 0.28, y: cy + 0.14, w: colW - 0.56, h: ch - 0.28, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
    const aw = 3.65;
    s.addImage({ data: assets.mosqueArch, x: leadX(isRtl, SLIDE_W - M - aw, aw), y: 1.06, w: aw, h: 5.45 });
  }

  // 4. Q61
  {
    const s = initSlide(pptx, assets, ctx, 3, includeNotes);
    addHeading(s, ctx, FULL_META[3].title, 'ivory');
    const qh = addQBanner(s, ctx, 61, Q_CONTENT[61].q, 'ivory', 1.66);
    const cw = (W - 0.44) / 3;
    const ch = 1.32;
    Q_CONTENT[61].steps.forEach((st, idx) => {
      const r = Math.floor(idx / 3);
      const c = idx % 3;
      const x = leadX(isRtl, M + c * (cw + 0.22), cw);
      const y = 1.66 + qh + 0.24 + r * (ch + 0.2);
      s.addShape('roundRect', { x, y, w: cw, h: ch, rectRadius: 0.1, fill: { color: PALETTE.ivoryCard }, line: { color: 'D5C49E', width: 0.9 } });
      s.addShape('rect', { x, y, w: cw, h: 0.055, fill: { color: r === 0 ? PALETTE.emerald800 : PALETTE.gold450 }, line: { type: 'none' } });
      s.addText(
        buildBiRuns(ctx, st.text, { role: 'body', primaryColor: PALETTE.inkDark, secondaryColor: PALETTE.inkMuted, primarySize: { ar: 15.5, en: 11.2, ml: 9.2 }, secondarySize: { ar: 12, en: 9, ml: 7.8 }, boldPrimary: true }),
        { x: x + 0.18, y: y + 0.34, w: cw - 0.36, h: ch - 0.44, valign: 'middle', margin: 0, fit: 'shrink' }
      );
      s.addText(`${formatDigits(idx + 1, primary)} · ${st.label[primary]}`, { x: x + 0.18, y: y + 0.1, w: cw - 0.36, h: 0.22, fontSize: 8.5, bold: true, color: PALETTE.gold600, align: isRtl ? 'right' : 'left', margin: 0 });
    });
    const fy = 1.66 + qh + 0.24 + 2 * (ch + 0.2) + 0.04;
    s.addShape('roundRect', { x: M, y: fy, w: W, h: 1.0, rectRadius: 0.12, fill: { color: PALETTE.emerald900 }, line: { color: PALETTE.gold400, width: 1.2 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[61].finalStage.text, { role: 'body', align: 'center', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.gold200, primarySize: bodySz, secondarySize: secSz, boldPrimary: true }),
      { x: M + 0.35, y: fy + 0.1, w: W - 0.7, h: 0.8, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  // 5. Q62 Part 1
  {
    const s = initSlide(pptx, assets, ctx, 4, includeNotes, assets.bgLanternBackdrop);
    const colW = 8.1;
    const cx = leadX(isRtl, M, colW);
    addHeading(s, ctx, FULL_META[4].title, 'emerald', 0.9, 0.7, 'lead', cx, colW);
    const qh = addQBanner(s, ctx, 62, Q_CONTENT[62].q, 'emerald', 1.68, cx, colW);
    const y1 = 1.68 + qh + 0.24;
    s.addShape('roundRect', { x: cx, y: y1, w: colW, h: 1.5, rectRadius: 0.12, fill: { color: '06241B' }, line: { color: PALETTE.gold400, width: 0.95 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[62].soulReturn, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: bodySz, secondarySize: secSz, primaryPrefix: { ar: aPrefix('ar'), en: aPrefix('en'), ml: aPrefix('ml') }, prefixColor: PALETTE.gold200 }),
      { x: cx + 0.26, y: y1 + 0.14, w: colW - 0.52, h: 1.22, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    const y2 = y1 + 1.72;
    s.addText(Q_CONTENT[62].angelsIntro[primary], { x: cx, y: y2, w: colW, h: 0.34, fontFace: pptFont(primary, 'ui'), fontSize: 12, bold: true, color: PALETTE.gold200, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
    const tw = (colW - 0.24) / 2;
    Q_CONTENT[62].topics.forEach((tp, i) => {
      const r = Math.floor(i / 2);
      const c = i % 2;
      const tx = cx + (isRtl ? 1 - c : c) * (tw + 0.24);
      const ty = y2 + 0.44 + r * 0.92;
      s.addShape('roundRect', { x: tx, y: ty, w: tw, h: 0.78, rectRadius: 0.08, fill: { color: PALETTE.forest900 }, line: { color: PALETTE.gold450, width: 0.9 } });
      s.addText(
        buildBiRuns(ctx, tp, { role: 'body', align: 'center', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.gold200, primarySize: { ar: 15, en: 11.5, ml: 9.5 }, secondarySize: { ar: 11.5, en: 9.5, ml: 8 }, boldPrimary: true }),
        { x: tx + 0.16, y: ty + 0.08, w: tw - 0.32, h: 0.62, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
    s.addImage({ data: assets.lanternSideRail, x: leadX(isRtl, SLIDE_W - M - 3.65, 3.65), y: 1.06, w: 3.65, h: 5.45 });
  }

  // 6. Q62 Part 2
  {
    const s = initSlide(pptx, assets, ctx, 5, includeNotes, assets.bgLanternBackdrop);
    addHeading(s, ctx, FULL_META[5].title, 'emerald');
    const qh = addQBanner(s, ctx, 62, Q_CONTENT[62].q, 'emerald', 1.66);
    const cw = (W - 0.4) / 2;
    const cy = 1.66 + qh + 0.24;
    const ch = 6.72 - cy;
    const drawSide = (lead: number, fillHex: string, borderHex: string, qBg: string, title: TriText, body: TriText, quote: TriText, titleColor: string) => {
      const x = leadX(isRtl, lead, cw);
      s.addShape('roundRect', { x, y: cy, w: cw, h: ch, rectRadius: 0.14, fill: { color: fillHex }, line: { color: borderHex, width: 1.2 } });
      s.addText(title[primary], { x: x + 0.26, y: cy + 0.16, w: cw - 0.52, h: 0.4, fontFace: pptFont(primary, 'display'), fontSize: 17, bold: true, color: titleColor, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
      s.addText(
        buildBiRuns(ctx, body, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: isMixed ? { ar: 14.2, en: 10.2, ml: 8.6 } : { ar: 16.8, en: 12.2, ml: 10 }, secondarySize: { ar: 11.8, en: 9, ml: 7.8 }, paraSpaceAfter: 4 }),
        { x: x + 0.26, y: cy + 0.64, w: cw - 0.52, h: ch - 1.72, valign: 'middle', margin: 0, fit: 'shrink' }
      );
      s.addShape('roundRect', { x: x + 0.24, y: cy + ch - 0.94, w: cw - 0.48, h: 0.74, rectRadius: 0.1, fill: { color: qBg }, line: { color: borderHex, width: 0.9 } });
      s.addText(
        buildBiRuns(ctx, quote, { role: 'display', align: 'center', primaryColor: titleColor, secondaryColor: PALETTE.creamSoft, primarySize: { ar: 14.8, en: 10.5, ml: 8.8 }, secondarySize: { ar: 11.5, en: 8.8, ml: 7.6 }, boldPrimary: true }),
        { x: x + 0.34, y: cy + ch - 0.88, w: cw - 0.68, h: 0.62, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    };
    drawSide(M, PALETTE.emerald900, PALETTE.gold400, '134636', { ar: 'نعيم القبر · المؤمن', en: 'Bliss of the Grave · Believer', ml: 'ഖബറിലെ സുഖാനുഗ്രഹം' }, Q_CONTENT[62].believerBody, Q_CONTENT[62].believerQuote, PALETTE.gold100);
    drawSide(M + cw + 0.4, PALETTE.obsidian900, PALETTE.emberGold, '321B15', { ar: 'عذاب القبر · الكافر أو المنافق', en: 'Punishment · Disbeliever / Hypocrite', ml: 'ഖബറിലെ ശിക്ഷ' }, Q_CONTENT[62].disbelieverBody, Q_CONTENT[62].disbelieverQuote, PALETTE.emberText);
  }

  // 7. Q63
  {
    const s = initSlide(pptx, assets, ctx, 6, includeNotes);
    addHeading(s, ctx, FULL_META[6].title, 'ivory');
    const qh = addQBanner(s, ctx, 63, Q_CONTENT[63].q, 'ivory', 1.66);
    const y1 = 1.66 + qh + 0.24;
    s.addShape('roundRect', { x: M, y: y1, w: W, h: 0.96, rectRadius: 0.1, fill: { color: PALETTE.ivoryCard }, line: { color: 'D5C49E', width: 1 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[63].intro, { role: 'display', primaryColor: PALETTE.emerald900, secondaryColor: PALETTE.inkMuted, primarySize: bodySz, secondarySize: secSz, boldPrimary: true }),
      { x: M + 0.3, y: y1 + 0.1, w: W - 0.6, h: 0.76, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    const cw = (W - 0.48) / 3;
    const cy = y1 + 1.22;
    Q_CONTENT[63].cases.forEach((cs, i) => {
      const x = leadX(isRtl, M + i * (cw + 0.24), cw);
      s.addShape('roundRect', { x, y: cy, w: cw, h: 1.56, rectRadius: 0.12, fill: { color: PALETTE.ivoryCard }, line: { color: 'D5C49E', width: 1 } });
      s.addText(cs.tag[primary], { x: x + 0.2, y: cy + 0.24, w: cw - 0.4, h: 0.26, fontSize: 9.5, bold: true, color: PALETTE.gold600, align: 'center', margin: 0 });
      s.addText(
        buildBiRuns(ctx, cs.text, { role: 'display', align: 'center', primaryColor: PALETTE.emerald900, secondaryColor: PALETTE.inkMuted, primarySize: { ar: 19, en: 14, ml: 11.2 }, secondarySize: { ar: 13.5, en: 10.5, ml: 9 }, boldPrimary: true }),
        { x: x + 0.2, y: cy + 0.56, w: cw - 0.4, h: 0.8, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
    const fy = cy + 1.82;
    s.addShape('roundRect', { x: M, y: fy, w: W, h: 0.9, rectRadius: 0.12, fill: { color: PALETTE.emerald900 }, line: { color: PALETTE.gold400, width: 1.2 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[63].closing, { role: 'display', align: 'center', primaryColor: PALETTE.gold100, secondaryColor: PALETTE.gold200, primarySize: { ar: 22, en: 16, ml: 12.2 }, secondarySize: { ar: 15, en: 11.5, ml: 9.5 }, boldPrimary: true }),
      { x: M + 0.4, y: fy + 0.08, w: W - 0.8, h: 0.74, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  // 8. Q64
  {
    const s = initSlide(pptx, assets, ctx, 7, includeNotes, assets.bgLanternBackdrop);
    addHeading(s, ctx, FULL_META[7].title, 'emerald');
    const qh = addQBanner(s, ctx, 64, Q_CONTENT[64].q, 'emerald', 1.66);
    const cw = (W - 0.48) / 2;
    const cy = 1.66 + qh + 0.3;
    const ch = 3.55;
    [
      { t: { ar: 'الامتحان والإيمان بالغيب', en: 'Test & Faith in the Unseen', ml: 'പരീക്ഷണവും അദൃശ്യവിശ്വാസവും' }, b: Q_CONTENT[64].part1, bar: PALETTE.gold200 },
      { t: { ar: 'لو انكشف الغيب', en: 'If It Were Seen Directly', ml: 'നേരിൽ കണ്ടിരുന്നെങ്കിൽ' }, b: Q_CONTENT[64].part2, bar: PALETTE.gold450 },
    ].forEach((p, i) => {
      const x = leadX(isRtl, M + i * (cw + 0.48), cw);
      s.addShape('roundRect', { x, y: cy, w: cw, h: ch, rectRadius: 0.14, fill: { color: '06241B' }, line: { color: PALETTE.gold400, width: 1 } });
      s.addShape('rect', { x, y: cy, w: cw, h: 0.06, fill: { color: p.bar }, line: { type: 'none' } });
      s.addText(p.t[primary], { x: x + 0.3, y: cy + 0.24, w: cw - 0.6, h: 0.42, fontFace: pptFont(primary, 'display'), fontSize: 17.5, bold: true, color: PALETTE.gold100, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0 });
      s.addText(
        buildBiRuns(ctx, p.b, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: bodySz, secondarySize: secSz, paraSpaceAfter: 6 }),
        { x: x + 0.3, y: cy + 0.84, w: cw - 0.6, h: ch - 1.12, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
  }

  // 9. Q65
  {
    const s = initSlide(pptx, assets, ctx, 8, includeNotes);
    addHeading(s, ctx, FULL_META[8].title, 'ivory');
    const qh = addQBanner(s, ctx, 65, Q_CONTENT[65].q, 'ivory', 1.66);
    const cw = (W - 0.6) / 2;
    const cy = 1.66 + qh + 0.3;
    const ch = 3.7;
    const x1 = leadX(isRtl, M, cw);
    const x2 = leadX(isRtl, M + cw + 0.6, cw);

    s.addShape('roundRect', { x: x1, y: cy, w: cw, h: ch, rectRadius: 0.14, fill: { color: PALETTE.ivoryCard }, line: { color: 'D5C49E', width: 1 } });
    s.addShape('rect', { x: x1, y: cy, w: cw, h: 0.065, fill: { color: PALETTE.gold450 }, line: { type: 'none' } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[65].sleeper, { role: 'body', primaryColor: PALETTE.inkDark, secondaryColor: PALETTE.inkMuted, primarySize: bodySz, secondarySize: secSz, paraSpaceAfter: 5 }),
      { x: x1 + 0.3, y: cy + 0.3, w: cw - 0.6, h: ch - 0.6, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    s.addShape('roundRect', { x: x2, y: cy, w: cw, h: ch, rectRadius: 0.14, fill: { color: PALETTE.emerald900 }, line: { color: PALETTE.gold400, width: 1.2 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[65].deceased, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.gold200, primarySize: bodySz, secondarySize: secSz, paraSpaceAfter: 5 }),
      { x: x2 + 0.3, y: cy + 0.3, w: cw - 0.6, h: ch - 0.6, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  // 10. Q66
  onProgress?.(50, 'Building Questions 66–72…');
  {
    const s = initSlide(pptx, assets, ctx, 9, includeNotes, assets.bgHorizonSoft);
    addHeading(s, ctx, FULL_META[9].title, 'emerald', 0.9, 0.72, 'center');
    const qh = addQBanner(s, ctx, 66, Q_CONTENT[66].q, 'emerald', 1.72, 1.3, SLIDE_W - 2.6);
    const by = 1.72 + qh + 0.42;
    s.addShape('roundRect', { x: 1.3, y: by, w: SLIDE_W - 2.6, h: 2.25, rectRadius: 0.14, fill: { color: PALETTE.forest900, transparency: 14 }, line: { color: PALETTE.gold300, width: 1.3 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[66].answer, { role: 'body', align: 'center', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.gold200, primarySize: isMixed ? { ar: 18, en: 13.5, ml: 11 } : { ar: 22.5, en: 16, ml: 13 }, secondarySize: secSz }),
      { x: 1.7, y: by + 0.24, w: SLIDE_W - 3.4, h: 1.77, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    const cw = (SLIDE_W - 2.6 - 0.44) / 3;
    Q_CONTENT[66].stages.forEach((st, i) => {
      const sx = leadX(isRtl, 1.3 + i * (cw + 0.22), cw);
      s.addShape('roundRect', { x: sx, y: by + 2.55, w: cw, h: 0.88, rectRadius: 0.1, fill: { color: '06241B' }, line: { color: PALETTE.gold400, width: 0.9 } });
      s.addText(`${formatDigits(i + 1, primary)}. ${st.title[primary]}`, { x: sx + 0.14, y: by + 2.64, w: cw - 0.28, h: 0.24, fontSize: 9.2, bold: true, color: PALETTE.gold300, align: 'center', margin: 0 });
      s.addText(st.phrase[primary], { x: sx + 0.14, y: by + 2.9, w: cw - 0.28, h: 0.44, fontSize: 10.5, bold: true, color: PALETTE.creamText, align: 'center', valign: 'middle', rtlMode: isRtl, margin: 0, fit: 'shrink' });
    });
  }

  // 11. Q67
  {
    const s = initSlide(pptx, assets, ctx, 10, includeNotes, assets.bgBalanceBackdrop);
    addHeading(s, ctx, FULL_META[10].title, 'emerald');
    const qh = addQBanner(s, ctx, 67, Q_CONTENT[67].q, 'emerald', 1.66);
    const y1 = 1.66 + qh + 0.24;
    s.addShape('roundRect', { x: M, y: y1, w: W, h: 2.15, rectRadius: 0.14, fill: { color: '06241B' }, line: { color: PALETTE.gold400, width: 1 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[67].answer, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: bodySz, secondarySize: secSz, paraSpaceAfter: 5 }),
      { x: M + 0.32, y: y1 + 0.16, w: W - 0.64, h: 1.83, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    addVerseBox(s, ctx, { x: M, y: y1 + 2.4, w: W, h: 1.5, ar: Q_CONTENT[67].verseAr, en: Q_CONTENT[67].verseEn, ml: Q_CONTENT[67].verseMl, surah: Q_CONTENT[67].surah });
  }

  // 12. Q68
  {
    const s = initSlide(pptx, assets, ctx, 11, includeNotes);
    addHeading(s, ctx, FULL_META[11].title, 'ivory');
    const qh = addQBanner(s, ctx, 68, Q_CONTENT[68].q, 'ivory', 1.64);
    const y1 = 1.64 + qh + 0.2;
    s.addShape('roundRect', { x: M, y: y1, w: W, h: 1.05, rectRadius: 0.1, fill: { color: PALETTE.ivoryCard }, line: { color: 'D5C49E', width: 1 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[68].intro, { role: 'body', align: 'center', primaryColor: PALETTE.inkDark, secondaryColor: PALETTE.inkMuted, primarySize: bodySz, secondarySize: secSz }),
      { x: M + 0.3, y: y1 + 0.08, w: W - 0.6, h: 0.88, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    s.addImage({ data: assets.balanceEmblem, x: SLIDE_W / 2 - 1.05, y: y1 + 1.15, w: 2.1, h: 0.72 });
    const cw = (W - 0.45) / 2;
    const cy = y1 + 1.98;
    const ch = 6.68 - cy;
    [
      { lead: M, bg: PALETTE.emerald800, brd: PALETTE.gold400, txt: Q_CONTENT[68].goodFull, clr: PALETTE.creamText },
      { lead: M + cw + 0.45, bg: PALETTE.obsidian800, brd: PALETTE.emberGold, txt: Q_CONTENT[68].badFull, clr: PALETTE.emberText },
    ].forEach((c) => {
      const x = leadX(isRtl, c.lead, cw);
      s.addShape('roundRect', { x, y: cy, w: cw, h: ch, rectRadius: 0.14, fill: { color: c.bg }, line: { color: c.brd, width: 1.2 } });
      s.addText(
        buildBiRuns(ctx, c.txt, { role: 'body', align: 'center', primaryColor: c.clr, secondaryColor: PALETTE.creamSoft, primarySize: bodySz, secondarySize: secSz, boldPrimary: true }),
        { x: x + 0.3, y: cy + 0.2, w: cw - 0.6, h: ch - 0.4, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
  }

  // 13. Q69
  {
    const s = initSlide(pptx, assets, ctx, 12, includeNotes, assets.bgSiratBackdrop);
    addHeading(s, ctx, FULL_META[12].title, 'emerald', 0.88, 0.68, 'center');
    const qh = addQBanner(s, ctx, 69, Q_CONTENT[69].q, 'emerald', 1.62, 1.3, SLIDE_W - 2.6);
    const y1 = 1.62 + qh + 0.22;
    s.addShape('roundRect', { x: 1.3, y: y1, w: SLIDE_W - 2.6, h: 0.86, rectRadius: 0.1, fill: { color: PALETTE.forest900, transparency: 14 }, line: { color: PALETTE.gold300, width: 1 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[69].def, { role: 'body', align: 'center', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.gold200, primarySize: bodySz, secondarySize: secSz, boldPrimary: true }),
      { x: 1.6, y: y1 + 0.08, w: SLIDE_W - 3.2, h: 0.7, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    const rowY = y1 + 1.06;
    const leftW = 7.25;
    const rightW = W - leftW - 0.35;
    const lx = leadX(isRtl, M, leftW);
    const rx = leadX(isRtl, M + leftW + 0.35, rightW);
    s.addShape('roundRect', { x: lx, y: rowY, w: leftW, h: 2.05, rectRadius: 0.12, fill: { color: '06261C', transparency: 12 }, line: { color: PALETTE.gold400, width: 1 } });
    const sw = (leftW - 0.64) / 3;
    Q_CONTENT[69].speeds.forEach((sp, i) => {
      const sx = lx + 0.2 + (isRtl ? 2 - i : i) * (sw + 0.12);
      s.addShape('roundRect', { x: sx, y: rowY + 0.74, w: sw, h: 1.12, rectRadius: 0.08, fill: { color: '0C3F30' }, line: { color: PALETTE.gold450, width: 0.8 } });
      s.addText(
        buildBiRuns(ctx, sp.text, { role: 'body', align: 'center', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.gold200, primarySize: { ar: 13.5, en: 10.2, ml: 8.6 }, secondarySize: { ar: 10.5, en: 8.5, ml: 7.4 }, boldPrimary: true }),
        { x: sx + 0.1, y: rowY + 0.82, w: sw - 0.2, h: 0.96, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
    s.addText(Q_CONTENT[69].believersLead[primary], { x: lx + 0.2, y: rowY + 0.16, w: leftW - 0.4, h: 0.48, fontSize: 12, bold: true, color: PALETTE.gold100, align: isRtl ? 'right' : 'left', rtlMode: isRtl, margin: 0, fit: 'shrink' });

    s.addShape('roundRect', { x: rx, y: rowY, w: rightW, h: 2.05, rectRadius: 0.12, fill: { color: '1D110E', transparency: 10 }, line: { color: PALETTE.emberGold, width: 1 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[69].slip, { role: 'body', primaryColor: PALETTE.emberText, secondaryColor: PALETTE.emberSoft, primarySize: bodySz, secondarySize: secSz }),
      { x: rx + 0.24, y: rowY + 0.2, w: rightW - 0.48, h: 1.65, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    s.addShape('roundRect', { x: M, y: 5.95, w: W, h: 0.72, rectRadius: 0.1, fill: { color: '09382A' }, line: { color: PALETTE.gold200, width: 1 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[69].maxim, { role: 'display', align: 'center', primaryColor: PALETTE.gold100, secondaryColor: PALETTE.creamSoft, primarySize: { ar: 17, en: 12.2, ml: 10 }, boldPrimary: true }),
      { x: M + 0.3, y: 6.02, w: W - 0.6, h: 0.58, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  // 14. Q70 & Q71
  {
    const s = initSlide(pptx, assets, ctx, 13, includeNotes);
    addHeading(s, ctx, FULL_META[13].title, 'ivory');
    const qh1 = addQBanner(s, ctx, 70, Q_CONTENT[70].q, 'ivory', 1.64);
    const gw = (W - 0.6) / 4;
    const gy = 1.64 + qh1 + 0.26;
    Q_CONTENT[70].groups.forEach((g, i) => {
      const gx = leadX(isRtl, M + i * (gw + 0.2), gw);
      s.addShape('roundRect', { x: gx, y: gy, w: gw, h: 1.5, rectRadius: 0.16, fill: { color: PALETTE.ivoryCard }, line: { color: 'D5C49E', width: 1 } });
      s.addShape('ellipse', { x: gx + gw / 2 - 0.24, y: gy + 0.2, w: 0.48, h: 0.48, fill: { color: PALETTE.emerald900 }, line: { color: PALETTE.gold400, width: 1 } });
      s.addText(formatDigits(i + 1, primary), { x: gx + gw / 2 - 0.24, y: gy + 0.2, w: 0.48, h: 0.48, fontSize: 13, bold: true, color: PALETTE.gold100, align: 'center', valign: 'middle', margin: 0 });
      s.addText(
        buildBiRuns(ctx, g, { role: 'display', align: 'center', primaryColor: PALETTE.emerald900, secondaryColor: PALETTE.inkMuted, primarySize: { ar: 18, en: 13.5, ml: 10.5 }, secondarySize: { ar: 13, en: 10, ml: 8.5 }, boldPrimary: true }),
        { x: gx + 0.14, y: gy + 0.78, w: gw - 0.28, h: 0.58, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
    const q2y = gy + 1.84;
    const qh2 = addQBanner(s, ctx, 71, Q_CONTENT[71].q, 'ivory', q2y);
    const ay = q2y + qh2 + 0.22;
    s.addShape('roundRect', { x: M, y: ay, w: W, h: 0.96, rectRadius: 0.12, fill: { color: PALETTE.emerald900 }, line: { color: PALETTE.gold400, width: 1.2 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[71].a, { role: 'display', align: 'center', primaryColor: PALETTE.gold100, secondaryColor: PALETTE.gold200, primarySize: { ar: 23, en: 17, ml: 13 }, secondarySize: { ar: 15, en: 12, ml: 9.8 }, boldPrimary: true }),
      { x: M + 0.3, y: ay + 0.08, w: W - 0.6, h: 0.8, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  // 15. Q72
  {
    const s = initSlide(pptx, assets, ctx, 14, includeNotes, assets.bgCoverRtl);
    addHeading(s, ctx, FULL_META[14].title, 'emerald');
    const qh = addQBanner(s, ctx, 72, Q_CONTENT[72].q, 'emerald', 1.62);
    const y1 = 1.62 + qh + 0.2;
    s.addShape('roundRect', { x: M, y: y1, w: W, h: 1.62, rectRadius: 0.12, fill: { color: '06241B' }, line: { color: PALETTE.gold400, width: 1 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[72].a, { role: 'body', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: bodySz, secondarySize: secSz }),
      { x: M + 0.3, y: y1 + 0.12, w: W - 0.6, h: 1.38, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    addVerseBox(s, ctx, { x: M, y: y1 + 1.82, w: W, h: 1.08, intro: Q_CONTENT[72].v1Intro, ar: Q_CONTENT[72].v1Ar, en: Q_CONTENT[72].v1En, ml: Q_CONTENT[72].v1Ml });
    addVerseBox(s, ctx, { x: M, y: y1 + 3.04, w: W, h: 1.12, intro: Q_CONTENT[72].v2Intro, ar: Q_CONTENT[72].v2Ar, en: Q_CONTENT[72].v2En, ml: Q_CONTENT[72].v2Ml });
  }

  // 16. Q73 Al-Kawthar
  onProgress?.(74, 'Building Questions 73–78…');
  {
    const s = initSlide(pptx, assets, ctx, 15, includeNotes, assets.bgParadiseHero);
    addHeading(s, ctx, FULL_META[15].title, 'emerald', 0.9, 0.68, 'center');
    const qh = addQBanner(s, ctx, 73, Q_CONTENT[73].q, 'emerald', 1.64);
    const py = 1.64 + qh + 0.45;
    s.addShape('roundRect', { x: 2.8, y: py, w: SLIDE_W - 5.6, h: 1.04, rectRadius: 0.5, fill: { color: '062922' }, line: { color: PALETTE.gold200, width: 1.6 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[73].def, { role: 'display', align: 'center', primaryColor: PALETTE.gold100, secondaryColor: PALETTE.gold200, primarySize: { ar: 27, en: 21, ml: 16 }, boldPrimary: true }),
      { x: 3.1, y: py + 0.1, w: SLIDE_W - 6.2, h: 0.84, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    const tw = (W - 0.5) / 3;
    const ty = py + 1.48;
    Q_CONTENT[73].traits.forEach((tr, i) => {
      const tx = leadX(isRtl, M + i * (tw + 0.25), tw);
      s.addShape('roundRect', { x: tx, y: ty, w: tw, h: 1.9, rectRadius: 0.14, fill: { color: '05231D', transparency: 10 }, line: { color: PALETTE.gold300, width: 1 } });
      s.addText(tr.label[primary], { x: tx + 0.2, y: ty + 0.24, w: tw - 0.4, h: 0.28, fontSize: 9.8, bold: true, color: PALETTE.gold300, align: 'center', margin: 0 });
      s.addText(
        buildBiRuns(ctx, tr.text, { role: 'display', align: 'center', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: { ar: 19, en: 14, ml: 11.2 }, secondarySize: { ar: 13.5, en: 10.2, ml: 8.8 }, boldPrimary: true }),
        { x: tx + 0.22, y: ty + 0.58, w: tw - 0.44, h: 1.12, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
  }

  // 17. Q74 & Q75
  {
    const s = initSlide(pptx, assets, ctx, 16, includeNotes);
    addHeading(s, ctx, FULL_META[16].title, 'ivory');
    const cw = (W - 0.5) / 2;
    [
      { lead: M, num: 74, q: Q_CONTENT[74].q, a: Q_CONTENT[74].a, bg: PALETTE.emerald900, brd: PALETTE.gold400, tc: PALETTE.gold100 },
      { lead: M + cw + 0.5, num: 75, q: Q_CONTENT[75].q, a: Q_CONTENT[75].a, bg: PALETTE.obsidian900, brd: PALETTE.emberGold, tc: PALETTE.emberText },
    ].forEach((c) => {
      const x = leadX(isRtl, c.lead, cw);
      s.addShape('roundRect', { x, y: 1.84, w: cw, h: 4.65, rectRadius: 0.2, fill: { color: c.bg }, line: { color: c.brd, width: 1.5 } });
      s.addText(
        buildBiRuns(ctx, c.q, { role: 'display', align: 'center', primaryColor: c.tc, secondaryColor: PALETTE.creamSoft, primarySize: { ar: 19, en: 14, ml: 11.5 }, boldPrimary: true, primaryPrefix: { ar: qPrefix(c.num, 'ar'), en: qPrefix(c.num, 'en'), ml: qPrefix(c.num, 'ml') }, prefixColor: c.tc }),
        { x: x + 0.36, y: 2.35, w: cw - 0.72, h: 1.35, valign: 'middle', margin: 0, fit: 'shrink' }
      );
      s.addImage({ data: c.num === 74 ? assets.dividerGold : assets.dividerEmber, x: x + cw / 2 - 1.4, y: 3.88, w: 2.8, h: 0.16 });
      s.addText(
        buildBiRuns(ctx, c.a, { role: 'body', align: 'center', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: bodySz, secondarySize: secSz }),
        { x: x + 0.36, y: 4.25, w: cw - 0.72, h: 1.85, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
  }

  // 18. Q76
  {
    const s = initSlide(pptx, assets, ctx, 17, includeNotes, assets.bgBalanceBackdrop);
    addHeading(s, ctx, FULL_META[17].title, 'emerald', 0.88, 0.7, 'center');
    const qh = addQBanner(s, ctx, 76, Q_CONTENT[76].q, 'emerald', 1.64, 1.3, SLIDE_W - 2.6);
    const by = 1.64 + qh + 0.45;
    const cw = (W - 0.56) / 2;
    [
      { lead: M, bg: '06241B', brd: PALETTE.gold200, txt: Q_CONTENT[76].branch1, clr: PALETTE.creamText },
      { lead: M + cw + 0.56, bg: '1F120E', brd: PALETTE.emberGold, txt: Q_CONTENT[76].branch2, clr: PALETTE.emberText },
    ].forEach((b) => {
      const x = leadX(isRtl, b.lead, cw);
      s.addShape('roundRect', { x, y: by, w: cw, h: 2.05, rectRadius: 0.14, fill: { color: b.bg }, line: { color: b.brd, width: 1.2 } });
      s.addText(
        buildBiRuns(ctx, b.txt, { role: 'body', align: 'center', primaryColor: b.clr, secondaryColor: PALETTE.creamSoft, primarySize: bodySz, secondarySize: secSz }),
        { x: x + 0.32, y: by + 0.24, w: cw - 0.64, h: 1.57, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    });
    s.addShape('downArrow', { x: SLIDE_W / 2 - 0.12, y: by + 2.2, w: 0.24, h: 0.28, fill: { color: PALETTE.gold200 }, line: { type: 'none' } });
    s.addShape('roundRect', { x: 2.0, y: by + 2.6, w: SLIDE_W - 4.0, h: 1.0, rectRadius: 0.12, fill: { color: PALETTE.emerald700 }, line: { color: PALETTE.gold200, width: 1.6 } });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[76].final, { role: 'display', align: 'center', primaryColor: PALETTE.gold100, secondaryColor: PALETTE.creamText, primarySize: { ar: 22, en: 16, ml: 12.5 }, boldPrimary: true }),
      { x: 2.3, y: by + 2.68, w: SLIDE_W - 4.6, h: 0.84, valign: 'middle', margin: 0, fit: 'shrink' }
    );
  }

  // 19. Q77 Paradise & 20. Q78 Hellfire
  [
    { idx: 18, bg: assets.bgParadiseHero, cardBg: '041D17', brd: PALETTE.gold200, div: assets.dividerGold, title: Q_CONTENT[77].name, q: Q_CONTENT[77].q, num: 77, lines: [Q_CONTENT[77].line1, Q_CONTENT[77].line2, Q_CONTENT[77].line3] },
    { idx: 19, bg: assets.bgJahannamHero, cardBg: '140B09', brd: PALETTE.emberGold, div: assets.dividerEmber, title: Q_CONTENT[78].name, q: Q_CONTENT[78].q, num: 78, lines: [Q_CONTENT[78].line1, Q_CONTENT[78].line2] },
  ].forEach((d) => {
    const s = initSlide(pptx, assets, ctx, d.idx, includeNotes, d.bg);
    s.addShape('roundRect', { x: 1.5, y: 1.15, w: SLIDE_W - 3.0, h: 5.4, rectRadius: 0.2, fill: { color: d.cardBg, transparency: 16 }, line: { color: d.brd, width: 1.6 } });
    s.addText(
      buildBiRuns(ctx, d.title, { role: 'display', align: 'center', primaryColor: d.brd, secondaryColor: PALETTE.creamSoft, primarySize: { ar: 44, en: 36, ml: 26 }, boldPrimary: true }),
      { x: 2.0, y: 1.48, w: SLIDE_W - 4.0, h: 1.15, valign: 'middle', fit: 'shrink' }
    );
    s.addText(`${qPrefix(d.num, primary)} ${d.q[primary]}`, { x: 2.4, y: 2.68, w: SLIDE_W - 4.8, h: 0.45, fontFace: pptFont(primary, 'display'), fontSize: 16, bold: true, color: PALETTE.creamText, align: 'center', rtlMode: isRtl });
    s.addImage({ data: d.div, x: SLIDE_W / 2 - 1.8, y: 3.24, w: 3.6, h: 0.16 });
    const combined: TriText = {
      ar: d.lines.map((l) => l.ar).join('\n'),
      en: d.lines.map((l) => l.en).join(' '),
      ml: d.lines.map((l) => l.ml).join(' '),
    };
    s.addText(
      buildBiRuns(ctx, combined, { role: 'display', align: 'center', primaryColor: PALETTE.creamText, secondaryColor: d.brd, primarySize: isMixed ? { ar: 19, en: 14, ml: 11.2 } : { ar: 23, en: 16.5, ml: 13 }, paraSpaceAfter: 6, lineSpacingMultiple: 1.32 }),
      { x: 2.0, y: 3.58, w: SLIDE_W - 4.0, h: 2.6, valign: 'middle', fit: 'shrink' }
    );
  });

  // 21. Comparison Table
  onProgress?.(90, 'Building Summary & Closing…');
  {
    const s = initSlide(pptx, assets, ctx, 20, includeNotes);
    addHeading(s, ctx, FULL_META[20].title, 'ivory');
    const hdrs: TriText[] = [
      { ar: 'الفريق', en: 'Group', ml: 'വിഭാഗം' },
      { ar: 'الصراط (٦٩)', en: 'Bridge (69)', ml: 'സ്വിറാത്വ് (69)' },
      { ar: 'الشفاعة (٧٠–٧٢)', en: 'Intercession (70–72)', ml: 'ശഫാഅത്ത് (70–72)' },
      { ar: 'الحكم والمآل (٧٤–٧٨)', en: 'Ruling (74–78)', ml: 'വിധി (74–78)' },
    ];
    const bdr: PptxGenJS.BorderProps = { type: 'solid', pt: 0.7, color: 'D5C49E' };
    const order = (arr: PptxGenJS.TableCell[]) => (isRtl ? [...arr].reverse() : arr);
    const dataRows: TriText[][] = [
      [
        { ar: 'المؤمن الطائع', en: 'Obedient Believer', ml: 'അനുസരണയുള്ള വിശ്വാസി' },
        { ar: 'تثبت أقدامه ويمر إلى الجنة', en: 'Stands firm & crosses to Paradise', ml: 'പാദങ്ങൾ ഉറച്ചുനിന്ന് സ്വർഗ്ഗത്തിലേക്ക്' },
        { ar: 'الأنبياء والأولياء والعلماء والشهداء', en: 'Prophets, Awliyā’, scholars & martyrs', ml: 'അമ്പിയാക്കൾ, ഔലിയാക്കൾ, പണ്ഡിതർ, ശുഹദാക്കൾ' },
        Q_CONTENT[74].short,
      ],
      [
        { ar: 'المؤمن العاصي', en: 'Disobedient Believer', ml: 'പാപിയായ വിശ്വാസി' },
        { ar: 'تزل أقدام العصاة في النار', en: 'Feet slip into the Fire', ml: 'വഴുതി നരകത്തിൽ വീഴും' },
        { ar: 'يشفع من أذن له في بعضهم', en: 'Intercession for some by permission', ml: 'ചിലർക്കായി ശുപാർശ ലഭിക്കും' },
        Q_CONTENT[76].short,
      ],
      [
        { ar: 'الكافر أو المنافق', en: 'Disbeliever / Hypocrite', ml: 'സത്യനിഷേധി / കപടൻ' },
        { ar: 'تزل أقدامهم في النار', en: 'Feet slip into the Fire', ml: 'വഴുതി നരകത്തിൽ വീഴും' },
        { ar: 'لا شفاعة في أحد منهم', en: 'No intercession whatsoever', ml: 'യാതൊരു ശുപാർശയുമില്ല' },
        Q_CONTENT[75].short,
      ],
    ];
    const rows: PptxGenJS.TableRow[] = [
      order(
        hdrs.map((h) => ({
          text: h[primary],
          options: { fill: { color: PALETTE.emerald900 }, color: PALETTE.gold100, bold: true, fontFace: pptFont(primary, 'ui'), fontSize: 11, align: 'center', valign: 'middle', border: bdr, rtlMode: isRtl },
        }))
      ),
      ...dataRows.map((dr, ri) =>
        order(
          dr.map((cell, ci) => ({
            text: buildBiRuns(ctx, cell, { role: 'ui', align: 'center', primaryColor: PALETTE.inkDark, secondaryColor: PALETTE.inkMuted, primarySize: { ar: 11.5, en: 10.2, ml: 8.8 }, secondarySize: { ar: 9.8, en: 8.6, ml: 7.5 }, boldPrimary: ci === 0 }),
            options: { fill: { color: ri % 2 === 0 ? PALETTE.ivoryCard : 'F4EEE0' }, valign: 'middle', border: bdr, margin: [6, 6, 6, 6] },
          }))
        )
      ),
    ];
    s.addTable(rows, { x: M, y: 1.85, w: W, colW: [W / 4, W / 4, W / 4, W / 4], rowH: [0.64, 1.32, 1.32, 1.32], autoPage: false });
  }

  // 22. Conclusion
  {
    const s = pptx.addSlide();
    s.background = { data: assets.bgCoverRtl };
    addNotes(s, ctx, FULL_META[21].presenterNote, includeNotes);
    s.addShape('roundRect', { x: 1.3, y: 1.0, w: SLIDE_W - 2.6, h: 5.5, rectRadius: 0.16, fill: { color: PALETTE.forest900, transparency: 20 }, line: { color: PALETTE.gold400, width: 1.4 } });
    s.addImage({ data: assets.rosetteGold, x: SLIDE_W / 2 - 0.3, y: 1.35, w: 0.6, h: 0.6 });
    s.addText(
      buildBiRuns(ctx, { ar: 'الدرس المستفاد', en: 'Key Lesson', ml: 'പ്രധാന പാഠം' }, { role: 'display', align: 'center', primaryColor: PALETTE.gold200, secondaryColor: PALETTE.gold300, primarySize: { ar: 36, en: 30, ml: 22 }, boldPrimary: true }),
      { x: 2.0, y: 2.08, w: SLIDE_W - 4.0, h: 0.9, valign: 'middle' }
    );
    s.addImage({ data: assets.dividerGold, x: SLIDE_W / 2 - 1.8, y: 3.06, w: 3.6, h: 0.16 });
    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'إن الإيمان باليوم الآخر تصديقٌ جازم بما أخبر به القرآن والحديث؛ وهو يُثمر في قلب المسلم الاستقامة على الصراط المستقيم، والمحافظة على الفرائض والعمل الصالح، واستحضار الحساب والميزان.',
          en: 'Belief in the Hereafter is firm conviction in what the Qur’an and Hadith convey—inspiring uprightness on the straight path, devotion to obligations and righteous deeds, and mindfulness of the Reckoning and Scale.',
          ml: 'അന്ത്യദിനത്തിലുള്ള വിശ്വാസം ഖുർആനും ഹദീസും അറിയിച്ചവയിലുള്ള ദൃഢവിശ്വാസമാണ്; അത് നേർമാർഗ്ഗത്തിലെ സ്ഥിരതയ്ക്കും നിർബന്ധ കടമകൾ പാലിക്കുന്നതിനും സൽകർമ്മങ്ങൾ വർദ്ധിപ്പിക്കുന്നതിനും വിചാരണാബോധത്തിനും പ്രേരണയാകുന്നു.',
        },
        { role: 'body', align: 'center', primaryColor: PALETTE.creamText, secondaryColor: PALETTE.creamSoft, primarySize: bodySz, secondarySize: secSz, paraSpaceAfter: 6, lineSpacingMultiple: 1.3 }
      ),
      { x: 1.85, y: 3.38, w: SLIDE_W - 3.7, h: 1.9, valign: 'middle', fit: 'shrink' }
    );
    s.addText('تمَّ بحمد الله تعالى', { x: 2.0, y: 5.5, w: SLIDE_W - 4.0, h: 0.56, fontFace: 'Amiri', fontSize: 24, bold: true, color: PALETTE.gold100, align: 'center', rtlMode: true, lang: 'ar-SA' });
  }

  onProgress?.(97, 'Applying slide fade transitions…');
  const bytes = await applyOoxmlPolish(pptx, { isRtl, includeTransitions });
  const filename = buildExportFilename('full', langMode);
  const result = triggerPptxDownload(bytes, filename);
  onProgress?.(100, 'Ready!');
  return result;
}
