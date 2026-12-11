import PptxGenJS from 'pptxgenjs';
import {
  AUDIENCE_LABEL,
  BOOK_TITLE,
  BOOK_TOPIC,
  Q_CONTENT,
  REF_RANGE,
  SYNCLO_META,
} from '../data/content';
import { qTagShort, type LanguageMode, type TriText } from '../i18n/LanguageContext';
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
  pptLangCode,
  SLIDE_W,
  triggerPptxDownload,
  type LangCtx,
  type PptxExportResult,
} from './pptxTheme';

export interface ExportPptxOptions {
  langMode: LanguageMode;
  includeTransitions?: boolean;
  includeNotes?: boolean;
  onProgress?: (pct: number, status: string) => void;
}

const TOTAL = 10;
const M = 0.56;
const CONTENT_W = SLIDE_W - M * 2; // 12.213"

function addNotesIfEnabled(slide: PptxGenJS.Slide, ctx: LangCtx, note: TriText, enabled: boolean) {
  if (!enabled) return;
  const text =
    ctx.isMixed && ctx.secondary
      ? `${note[ctx.primary]}\n\n---\n${note[ctx.secondary]}`
      : note[ctx.primary];
  slide.addNotes(text);
}

export async function exportSyncloModelPptx(
  options: ExportPptxOptions
): Promise<PptxExportResult> {
  const { langMode, includeTransitions = true, includeNotes = true, onProgress } = options;
  const ctx = getLangCtx(langMode);
  const { primary, secondary, isMixed, isRtl } = ctx;

  onProgress?.(12, 'Loading architectural visuals & ornaments…');
  const assets = await loadPptVisualAssets();

  onProgress?.(28, 'Configuring 16:9 presentation…');
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333 × 7.5 in
  pptx.rtlMode = isRtl;
  pptx.title = `${BOOK_TITLE[primary]} — ${BOOK_TOPIC[primary]}`;
  pptx.subject = `${BOOK_TOPIC.en} (${REF_RANGE.en})`;
  pptx.author = 'Al-Jawāhir al-Kalāmiyyah Academic Presentation';

  /* ────────────────────────────────────────────────────────────────────────
     SLIDE 1 — Dark 2-Column Editorial Cover
     ──────────────────────────────────────────────────────────────────────── */
  {
    const s = pptx.addSlide();
    s.background = { data: isRtl ? assets.bgCoverRtl : assets.bgCoverLtr };
    addNotesIfEnabled(s, ctx, SYNCLO_META[0].presenterNote, includeNotes);

    const colW = 7.1;
    const colLead = 0.72;

    // Rosette + Audience badge
    s.addImage({
      data: assets.rosetteGold,
      x: leadX(isRtl, colLead, 0.44),
      y: 1.05,
      w: 0.44,
      h: 0.44,
    });

    const badgeText =
      isMixed && secondary
        ? `${AUDIENCE_LABEL[primary]}  ·  ${AUDIENCE_LABEL[secondary]}`
        : AUDIENCE_LABEL[primary];
    const badgeW = isMixed ? 5.65 : 3.65;
    s.addShape('roundRect', {
      x: leadX(isRtl, colLead + 0.58, badgeW),
      y: 1.09,
      w: badgeW,
      h: 0.36,
      rectRadius: 0.5,
      fill: { color: '113E30' },
      line: { color: PALETTE.gold400, width: 1 },
    });
    s.addText(badgeText, {
      x: leadX(isRtl, colLead + 0.7, badgeW - 0.24),
      y: 1.09,
      w: badgeW - 0.24,
      h: 0.36,
      fontFace: pptFont(primary, 'ui'),
      fontSize: isMixed ? 9.5 : 10.5,
      bold: true,
      color: PALETTE.gold200,
      align: 'center',
      valign: 'middle',
      rtlMode: isRtl,
      lang: pptLangCode(primary),
      margin: 0,
      fit: 'shrink',
    });

    // Book Title
    s.addText(
      buildBiRuns(ctx, BOOK_TITLE, {
        role: 'display',
        primaryColor: PALETTE.creamText,
        secondaryColor: PALETTE.gold200,
        primarySize: isMixed ? { ar: 30, en: 24, ml: 18.5 } : { ar: 38, en: 29, ml: 22.5 },
        secondarySize: { ar: 22, en: 16, ml: 13.5 },
        boldPrimary: true,
        paraSpaceAfter: 6,
        lineSpacingMultiple: 1.18,
      }),
      {
        x: leadX(isRtl, colLead, colW),
        y: 1.75,
        w: colW,
        h: 1.9,
        valign: 'middle',
        margin: 0,
        fit: 'shrink',
      }
    );

    // Top & bottom gold hairline framing the topic highlight
    s.addShape('rect', {
      x: leadX(isRtl, colLead, colW),
      y: 3.85,
      w: colW,
      h: 0.018,
      fill: { color: PALETTE.gold400 },
      line: { type: 'none' },
    });

    const topicRuns: PptxGenJS.TextProps[] = [
      {
        text: BOOK_TOPIC[primary],
        options: {
          fontFace: pptFont(primary, 'display'),
          fontSize: primary === 'ar' ? 42 : primary === 'ml' ? 28 : 36,
          bold: true,
          color: PALETTE.gold200,
          lang: pptLangCode(primary),
          rtlMode: isRtl,
          align: isRtl ? 'right' : 'left',
        },
      },
      {
        text: `   —   ${REF_RANGE[primary]}`,
        options: {
          fontFace: pptFont(primary, 'ui'),
          fontSize: primary === 'ml' ? 14 : 17,
          bold: true,
          color: PALETTE.creamSoft,
          lang: pptLangCode(primary),
          rtlMode: isRtl,
          align: isRtl ? 'right' : 'left',
          breakLine: isMixed,
          paraSpaceAfter: isMixed ? 4 : 0,
        },
      },
    ];

    if (isMixed && secondary) {
      topicRuns.push({
        text: `${BOOK_TOPIC[secondary]}  —  ${REF_RANGE[secondary]}`,
        options: {
          fontFace: pptFont(secondary, secondary === 'en' ? 'display' : 'ui'),
          fontSize: secondary === 'ml' ? 14.5 : 19,
          bold: secondary !== 'en',
          italic: secondary === 'en',
          color: PALETTE.gold300,
          lang: pptLangCode(secondary),
          rtlMode: secondary === 'ar',
          align: secondary === 'ar' ? 'right' : 'left',
        },
      });
    }

    s.addText(topicRuns, {
      x: leadX(isRtl, colLead, colW),
      y: 3.96,
      w: colW,
      h: 1.5,
      valign: 'middle',
      margin: 0,
      fit: 'shrink',
    });

    s.addShape('rect', {
      x: leadX(isRtl, colLead, colW),
      y: 5.54,
      w: colW,
      h: 0.018,
      fill: { color: PALETTE.gold400 },
      line: { type: 'none' },
    });

    // Subtle footer mode label
    s.addText(`Al-Jawāhir al-Kalāmiyyah  ·  ${ctx.option.label}`, {
      x: leadX(isRtl, colLead, colW),
      y: 5.82,
      w: colW,
      h: 0.34,
      fontFace: 'Georgia',
      fontSize: 11,
      italic: true,
      color: PALETTE.gold300,
      align: isRtl ? 'right' : 'left',
      valign: 'middle',
      margin: 0,
    });

    // Opposite Column: Arched Islamic Dome Feature Plaque
    const archW = 4.18;
    const archH = 5.75;
    const archX = leadX(isRtl, SLIDE_W - 0.72 - archW, archW);
    s.addImage({
      data: assets.coverDomeArch,
      x: archX,
      y: 0.86,
      w: archW,
      h: archH,
    });
    s.addImage({
      data: assets.dividerGold,
      x: archX + 0.72,
      y: 5.64,
      w: archW - 1.44,
      h: 0.17,
    });
    s.addText('العربية  ·  English  ·  മലയാളം', {
      x: archX + 0.2,
      y: 5.88,
      w: archW - 0.4,
      h: 0.44,
      fontFace: 'Amiri',
      fontSize: 13.5,
      bold: true,
      color: PALETTE.gold100,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
  }

  /* ────────────────────────────────────────────────────────────────────────
     SLIDE 2 — Meaning & Belief + Vertical Architectural Flowchart (Q60–61)
     ──────────────────────────────────────────────────────────────────────── */
  onProgress?.(36, 'Building Slide 2: Meaning & Flowchart…');
  {
    const meta = SYNCLO_META[1];
    const s = pptx.addSlide();
    s.background = { data: assets.bgIvory };
    addSlideChrome(s, assets, ctx, {
      slideNum: 2,
      totalSlides: TOTAL,
      theme: 'ivory',
      section: meta.section,
      questionBadge: meta.questionLabel,
    });
    addNotesIfEnabled(s, ctx, meta.presenterNote, includeNotes);

    // Leading column: Title + Q60 lead framed card + Part 2
    const leftW = 5.95;
    const leftX = leadX(isRtl, M, leftW);

    s.addShape('rect', {
      x: leadX(isRtl, M, 0.95),
      y: 1.18,
      w: 0.95,
      h: 0.055,
      fill: { color: PALETTE.gold450 },
      line: { type: 'none' },
    });

    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'اليوم الآخر ومعنى الإيمان به',
          en: 'The Last Day & Meaning of Belief in It',
          ml: 'അന്ത്യദിനവും അതിലുള്ള വിശ്വാസവും',
        },
        {
          role: 'display',
          primaryColor: PALETTE.emerald900,
          secondaryColor: PALETTE.gold700,
          primarySize: { ar: 33, en: 26, ml: 19 },
          secondarySize: { ar: 20, en: 14.5, ml: 12.5 },
          boldPrimary: true,
          paraSpaceAfter: 4,
        }
      ),
      { x: leftX, y: 1.32, w: leftW, h: 1.25, valign: 'top', margin: 0, fit: 'shrink' }
    );

    // Framed Q60 lead quote card with gold side accent bar
    const cardY = 2.68;
    const cardH = isMixed ? 2.02 : 1.78;
    s.addShape('roundRect', {
      x: leftX,
      y: cardY,
      w: leftW,
      h: cardH,
      rectRadius: 0.1,
      fill: { color: PALETTE.ivoryCard },
      line: { color: 'D7C59D', width: 1 },
    });
    s.addShape('rect', {
      x: isRtl ? leftX + leftW - 0.08 : leftX,
      y: cardY + 0.04,
      w: 0.08,
      h: cardH - 0.08,
      fill: { color: PALETTE.gold450 },
      line: { type: 'none' },
    });

    s.addText(qTagShort(60, primary), {
      x: leftX + 0.24,
      y: cardY + 0.14,
      w: leftW - 0.48,
      h: 0.24,
      fontFace: pptFont(primary, 'ui'),
      fontSize: 9.5,
      bold: true,
      color: PALETTE.gold600,
      align: isRtl ? 'right' : 'left',
      rtlMode: isRtl,
      margin: 0,
    });

    s.addText(
      buildBiRuns(ctx, Q_CONTENT[60].syncloLead, {
        role: 'body',
        primaryColor: PALETTE.inkDark,
        secondaryColor: PALETTE.inkMuted,
        primarySize: isMixed ? { ar: 20, en: 14.5, ml: 12 } : { ar: 23, en: 16.5, ml: 13.5 },
        secondarySize: { ar: 15.5, en: 12, ml: 10.5 },
        boldPrimary: true,
        paraSpaceAfter: 5,
        richPrimary: {
          ar: [
            { text: 'أما اليوم الآخر فهو ' },
            { text: 'يوم عظيم الأهوال،', options: { color: PALETTE.gold600, bold: true } },
            { text: ' تشيب فيه الأطفال.' },
          ],
        },
      }),
      {
        x: leftX + 0.24,
        y: cardY + 0.4,
        w: leftW - 0.48,
        h: cardH - 0.52,
        valign: 'middle',
        margin: 0,
        fit: 'shrink',
      }
    );

    // Part 2 body underneath card
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[60].part2, {
        role: 'body',
        primaryColor: PALETTE.inkBody,
        secondaryColor: PALETTE.inkMuted,
        primarySize: isMixed ? { ar: 17, en: 12.5, ml: 10.5 } : { ar: 20, en: 14.5, ml: 12 },
        secondarySize: { ar: 14, en: 11, ml: 9.8 },
        paraSpaceAfter: 5,
      }),
      {
        x: leftX + 0.06,
        y: cardY + cardH + 0.26,
        w: leftW - 0.12,
        h: 1.75,
        valign: 'top',
        margin: 0,
        fit: 'shrink',
      }
    );

    // Trailing column: Native Vertical Flowchart (4 stages -> diverging Paradise & Hellfire)
    const flowW = 5.45;
    const flowX = leadX(isRtl, SLIDE_W - M - flowW, flowW);
    const nodes: TriText[] = [
      {
        ar: 'القبر ونعيمه أو عذابه',
        en: 'The Grave: Bliss or Punishment',
        ml: 'ഖബർ: സുഖാനുഗ്രഹമോ ശിക്ഷയോ',
      },
      { ar: 'حشر الأجساد', en: 'Resurrection of Bodies', ml: 'ശരീരങ്ങളുടെ പുനരുത്ഥാനം' },
      { ar: 'الحساب والميزان', en: 'The Reckoning & The Scale', ml: 'വിചാരണയും തുലാസും' },
      { ar: 'الكتاب والصراط', en: 'The Record & The Bridge', ml: 'കർമ്മരേഖയും സ്വിറാത്വും' },
    ];

    const boxH = 0.86;
    const gap = 0.28;
    const startY = 1.06;

    nodes.forEach((node, i) => {
      const y = startY + i * (boxH + gap);
      s.addShape('roundRect', {
        x: flowX,
        y,
        w: flowW,
        h: boxH,
        rectRadius: 0.12,
        fill: { color: PALETTE.ivoryCard },
        line: { color: 'CBB585', width: 1.15 },
      });
      s.addText(
        buildBiRuns(ctx, node, {
          role: 'display',
          align: 'center',
          primaryColor: PALETTE.emerald900,
          secondaryColor: PALETTE.gold700,
          primarySize: isMixed ? { ar: 18, en: 14, ml: 11.5 } : { ar: 21.5, en: 16, ml: 13 },
          secondarySize: { ar: 14, en: 11, ml: 9.5 },
          boldPrimary: true,
          paraSpaceAfter: 2,
        }),
        {
          x: flowX + 0.18,
          y: y + 0.05,
          w: flowW - 0.36,
          h: boxH - 0.1,
          valign: 'middle',
          margin: 0,
          fit: 'shrink',
        }
      );

      // Gold connector downward arrow
      s.addShape('downArrow', {
        x: flowX + flowW / 2 - 0.1,
        y: y + boxH + 0.055,
        w: 0.2,
        h: 0.17,
        fill: { color: PALETTE.gold450 },
        line: { type: 'none' },
      });
    });

    // Diverging final boxes: Paradise (lit emerald) & Hellfire (obsidian)
    const finY = startY + 4 * (boxH + gap) + 0.04;
    const finW = (flowW - 0.3) / 2;
    const finH = 0.96;

    const jannahX = isRtl ? flowX + finW + 0.3 : flowX;
    const jahannamX = isRtl ? flowX : flowX + finW + 0.3;

    s.addShape('roundRect', {
      x: jannahX,
      y: finY,
      w: finW,
      h: finH,
      rectRadius: 0.12,
      fill: { color: PALETTE.emerald800 },
      line: { color: PALETTE.gold400, width: 1.8 },
    });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[77].name, {
        role: 'display',
        align: 'center',
        primaryColor: PALETTE.gold100,
        secondaryColor: PALETTE.gold200,
        primarySize: { ar: 24, en: 18, ml: 15 },
        secondarySize: { ar: 15, en: 11.5, ml: 10 },
        boldPrimary: true,
        paraSpaceAfter: 2,
      }),
      { x: jannahX + 0.1, y: finY + 0.06, w: finW - 0.2, h: finH - 0.12, valign: 'middle', margin: 0 }
    );

    s.addShape('roundRect', {
      x: jahannamX,
      y: finY,
      w: finW,
      h: finH,
      rectRadius: 0.12,
      fill: { color: PALETTE.obsidian800 },
      line: { color: PALETTE.emberGold, width: 1.4 },
    });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[78].name, {
        role: 'display',
        align: 'center',
        primaryColor: PALETTE.emberText,
        secondaryColor: PALETTE.emberSoft,
        primarySize: { ar: 24, en: 18, ml: 15 },
        secondarySize: { ar: 15, en: 11.5, ml: 10 },
        boldPrimary: true,
        paraSpaceAfter: 2,
      }),
      { x: jahannamX + 0.1, y: finY + 0.06, w: finW - 0.2, h: finH - 0.12, valign: 'middle', margin: 0 }
    );
  }

  /* ────────────────────────────────────────────────────────────────────────
     SLIDE 3 — Questioning in the Grave: Native Dual Row Tables (Q62–63)
     ──────────────────────────────────────────────────────────────────────── */
  onProgress?.(44, 'Building Slide 3: Grave Comparison Tables…');
  {
    const meta = SYNCLO_META[2];
    const s = pptx.addSlide();
    s.background = { data: assets.bgIvory };
    addSlideChrome(s, assets, ctx, {
      slideNum: 3,
      totalSlides: TOTAL,
      theme: 'ivory',
      section: meta.section,
      questionBadge: meta.questionLabel,
    });
    addNotesIfEnabled(s, ctx, meta.presenterNote, includeNotes);

    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'سؤال القبر ونعيمه وعذابه',
          en: 'Questioning, Bliss & Punishment of the Grave',
          ml: 'ഖബറിലെ ചോദ്യവും സുഖശിക്ഷകളും',
        },
        {
          role: 'display',
          primaryColor: PALETTE.emerald900,
          secondaryColor: PALETTE.gold700,
          primarySize: { ar: 30, en: 24, ml: 18 },
          secondarySize: { ar: 18, en: 13.5, ml: 11.5 },
          boldPrimary: true,
          paraSpaceAfter: 2,
        }
      ),
      { x: M, y: 0.92, w: CONTENT_W, h: 0.9, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    const cardW = (CONTENT_W - 0.45) / 2;
    const cardY = 1.92;
    const cardH = 3.92;
    const headH = 0.68;
    const tRows = Q_CONTENT[62].tableRows;

    const drawTablePanel = (
      insetLead: number,
      headerTitle: TriText,
      headBg: string,
      topStripe: string,
      headText: string,
      rosette: string,
      labelColor: string,
      midHighlight: string,
      labels: readonly TriText[],
      values: readonly TriText[]
    ) => {
      const px = leadX(isRtl, insetLead, cardW);

      // Card container
      s.addShape('roundRect', {
        x: px,
        y: cardY,
        w: cardW,
        h: cardH,
        rectRadius: 0.1,
        fill: { color: PALETTE.ivoryCard },
        line: { color: 'D5C49E', width: 1 },
      });

      // Header band
      s.addShape('rect', {
        x: px,
        y: cardY,
        w: cardW,
        h: headH,
        fill: { color: headBg },
        line: { type: 'none' },
      });
      s.addShape('rect', {
        x: px,
        y: cardY,
        w: cardW,
        h: 0.06,
        fill: { color: topStripe },
        line: { type: 'none' },
      });

      const titleStr =
        isMixed && secondary
          ? `${headerTitle[primary]}  ·  ${headerTitle[secondary]}`
          : headerTitle[primary];
      s.addText(titleStr, {
        x: px + (isRtl ? 0.65 : 0.28),
        y: cardY + 0.06,
        w: cardW - 0.95,
        h: headH - 0.06,
        fontFace: pptFont(primary, 'display'),
        fontSize: primary === 'ar' ? (isMixed ? 17.5 : 21) : primary === 'ml' ? 13 : 16.5,
        bold: true,
        color: headText,
        align: isRtl ? 'right' : 'left',
        valign: 'middle',
        rtlMode: isRtl,
        lang: pptLangCode(primary),
        margin: 0,
        fit: 'shrink',
      });

      s.addImage({
        data: rosette,
        x: isRtl ? px + 0.24 : px + cardW - 0.52,
        y: cardY + 0.2,
        w: 0.29,
        h: 0.29,
      });

      // Native PowerPoint 3-row table inside framed panel
      const colLabelW = 1.72;
      const colValW = cardW - 0.44 - colLabelW;
      const tableData: PptxGenJS.TableRow[] = values.map((val, idx) => {
        const none: PptxGenJS.BorderProps = { type: 'none' };
        const bottomBorder: PptxGenJS.BorderProps =
          idx < 2 ? { type: 'solid', pt: 0.75, color: 'E3D6B8' } : none;
        const border: [
          PptxGenJS.BorderProps,
          PptxGenJS.BorderProps,
          PptxGenJS.BorderProps,
          PptxGenJS.BorderProps,
        ] = [none, none, bottomBorder, none];

        const labelCell: PptxGenJS.TableCell = {
          text: buildBiRuns(ctx, labels[idx], {
            role: 'ui',
            primaryColor: labelColor,
            secondaryColor: '7D6E52',
            primarySize: { ar: 10.5, en: 9.5, ml: 8.5 },
            secondarySize: { ar: 9, en: 8, ml: 7.5 },
            boldPrimary: true,
            italicEnSecondary: false,
            paraSpaceAfter: 1,
          }),
          options: { valign: 'middle', border, fill: { color: PALETTE.ivoryCard }, margin: [4, 6, 4, 6] },
        };

        const valCell: PptxGenJS.TableCell = {
          text: buildBiRuns(ctx, val, {
            role: 'body',
            primaryColor: idx === 1 ? midHighlight : PALETTE.inkDark,
            secondaryColor: PALETTE.inkMuted,
            primarySize: isMixed ? { ar: 16, en: 11.5, ml: 9.8 } : { ar: 18.5, en: 13.5, ml: 11 },
            secondarySize: { ar: 13.5, en: 10, ml: 8.8 },
            boldPrimary: true,
            paraSpaceAfter: 2,
          }),
          options: { valign: 'middle', border, fill: { color: PALETTE.ivoryCard }, margin: [4, 6, 4, 6] },
        };

        return isRtl ? [valCell, labelCell] : [labelCell, valCell];
      });

      s.addTable(tableData, {
        x: px + 0.22,
        y: cardY + headH + 0.14,
        w: cardW - 0.44,
        colW: isRtl ? [colValW, colLabelW] : [colLabelW, colValW],
        rowH: [(cardH - headH - 0.28) / 3, (cardH - headH - 0.28) / 3, (cardH - headH - 0.28) / 3],
        autoPage: false,
      });
    };

    drawTablePanel(
      M,
      { ar: 'المؤمن', en: 'The Believer', ml: 'സത്യവിശ്വാസി' },
      PALETTE.emerald900,
      PALETTE.gold400,
      PALETTE.gold100,
      assets.rosetteGold,
      PALETTE.gold600,
      PALETTE.gold600,
      tRows.labels,
      tRows.believer
    );

    drawTablePanel(
      M + cardW + 0.45,
      { ar: 'الكافر أو المنافق', en: 'The Disbeliever or Hypocrite', ml: 'സത്യനിഷേധി / കപടൻ' },
      PALETTE.obsidian800,
      PALETTE.emberGold,
      PALETTE.emberText,
      assets.rosetteEmber,
      PALETTE.emberLabel,
      PALETTE.emberDark,
      [tRows.labels[0], tRows.labels[1], tRows.disbelieverThirdLabel],
      tRows.disbeliever
    );

    // Bottom Q63 Universality Note Strip
    const stripY = 6.06;
    const stripH = 0.68;
    s.addShape('roundRect', {
      x: M,
      y: stripY,
      w: CONTENT_W,
      h: stripH,
      rectRadius: 0.08,
      fill: { color: 'EBE5D7' },
      line: { color: 'D5C5A1', width: 0.75 },
    });
    s.addShape('rect', {
      x: isRtl ? M + CONTENT_W - 0.07 : M,
      y: stripY,
      w: 0.07,
      h: stripH,
      fill: { color: PALETTE.gold450 },
      line: { type: 'none' },
    });
    const tagW = 0.78;
    s.addShape('roundRect', {
      x: leadX(isRtl, M + 0.2, tagW),
      y: stripY + 0.19,
      w: tagW,
      h: 0.3,
      rectRadius: 0.06,
      fill: { color: PALETTE.emerald900 },
      line: { type: 'none' },
    });
    s.addText(qTagShort(63, primary), {
      x: leadX(isRtl, M + 0.2, tagW),
      y: stripY + 0.19,
      w: tagW,
      h: 0.3,
      fontFace: pptFont(primary, 'ui'),
      fontSize: 9,
      bold: true,
      color: PALETTE.gold200,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'كل من مات يسأل ثم يعذب أو ينعم — في القبر أو بطن السبع أو قعر البحر — فالله على كل شيء قدير وبكل شيء عليم خبير.',
          en: 'Everyone who dies is questioned—buried, devoured, or lost at sea—for Allah is All-Powerful and All-Knowing.',
          ml: 'മരണപ്പെട്ട എല്ലാവരും ചോദ്യം ചെയ്യപ്പെടും—ഖബറിലായാലും മൃഗത്തിന്റെ വയറ്റിലായാലും കടലിന്റെ ആഴത്തിലായാലും—അല്ലാഹു സർവ്വശക്തനാണ്.',
        },
        {
          role: 'ui',
          primaryColor: PALETTE.inkDark,
          secondaryColor: PALETTE.inkMuted,
          primarySize: { ar: 10.8, en: 9.8, ml: 8.5 },
          secondarySize: { ar: 9.5, en: 8.5, ml: 7.5 },
          boldPrimary: true,
          italicEnSecondary: false,
          paraSpaceAfter: 1,
        }
      ),
      {
        x: leadX(isRtl, M + 1.12, CONTENT_W - 1.34),
        y: stripY + 0.06,
        w: CONTENT_W - 1.34,
        h: stripH - 0.12,
        valign: 'middle',
        margin: 0,
        fit: 'shrink',
      }
    );
  }

  /* ────────────────────────────────────────────────────────────────────────
     SLIDE 4 — Sidebar Rail: Wisdom of the Unseen & Sleeper Analogy (Q64–65)
     ──────────────────────────────────────────────────────────────────────── */
  onProgress?.(52, 'Building Slide 4: Wisdom of the Unseen…');
  {
    const meta = SYNCLO_META[3];
    const s = pptx.addSlide();
    s.background = { data: assets.bgIvory };
    addSlideChrome(s, assets, ctx, {
      slideNum: 4,
      totalSlides: TOTAL,
      theme: 'ivory',
      section: meta.section,
      questionBadge: meta.questionLabel,
    });
    addNotesIfEnabled(s, ctx, meta.presenterNote, includeNotes);

    const railW = 3.85;
    const railH = 5.66;
    const railY = 1.04;
    const railX = leadX(isRtl, M, railW);

    s.addImage({ data: assets.lanternSideRail, x: railX, y: railY, w: railW, h: railH });
    s.addImage({
      data: assets.rosetteGold,
      x: isRtl ? railX + railW - 0.78 : railX + 0.34,
      y: railY + 0.38,
      w: 0.44,
      h: 0.44,
    });
    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'حكمة الغيب في القبر',
          en: 'Wisdom of the Unseen in the Grave',
          ml: 'ഖബർ മറച്ചുവെച്ചതിലെ യുക്തി',
        },
        {
          role: 'display',
          primaryColor: PALETTE.gold100,
          secondaryColor: PALETTE.gold200,
          primarySize: { ar: 33, en: 25, ml: 18 },
          secondarySize: { ar: 20, en: 14, ml: 12 },
          boldPrimary: true,
          paraSpaceAfter: 6,
        }
      ),
      {
        x: railX + 0.34,
        y: railY + 1.02,
        w: railW - 0.68,
        h: 3.1,
        valign: 'top',
        margin: 0,
        fit: 'shrink',
      }
    );
    s.addShape('rect', {
      x: railX + 0.34,
      y: railY + railH - 0.74,
      w: railW - 0.68,
      h: 0.014,
      fill: { color: PALETTE.gold400 },
      line: { type: 'none' },
    });
    s.addText(meta.questionLabel[primary], {
      x: railX + 0.34,
      y: railY + railH - 0.6,
      w: railW - 0.68,
      h: 0.32,
      fontFace: pptFont(primary, 'ui'),
      fontSize: 10.5,
      bold: true,
      color: PALETTE.gold300,
      align: isRtl ? 'right' : 'left',
      rtlMode: isRtl,
      margin: 0,
    });

    // Editorial Body Column
    const bodyW = CONTENT_W - railW - 0.48;
    const bodyX = leadX(isRtl, M + railW + 0.48, bodyW);

    // Highlighted thesis headline
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[64].headline, {
        role: 'display',
        primaryColor: PALETTE.emerald900,
        secondaryColor: PALETTE.gold600,
        primarySize: isMixed ? { ar: 25, en: 20, ml: 14.5 } : { ar: 30, en: 23, ml: 17 },
        secondarySize: { ar: 17, en: 13.5, ml: 11.5 },
        boldPrimary: true,
        paraSpaceAfter: 3,
        richPrimary: {
          ar: [
            { text: 'إن الله ' },
            { text: 'يحجب أبصارهم عن ذلك امتحاناً لهم', options: { color: PALETTE.gold450 } },
          ],
        },
      }),
      { x: bodyX, y: 1.08, w: bodyW, h: 1.15, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    const drawNoteCard = (
      y: number,
      h: number,
      accentHex: string,
      pillText: string,
      pillW: number,
      body: TriText
    ) => {
      s.addShape('roundRect', {
        x: bodyX,
        y,
        w: bodyW,
        h,
        rectRadius: 0.1,
        fill: { color: PALETTE.ivoryCard },
        line: { color: 'D5C49E', width: 1 },
      });
      s.addShape('rect', {
        x: isRtl ? bodyX + bodyW - 0.08 : bodyX,
        y: y + 0.04,
        w: 0.08,
        h: h - 0.08,
        fill: { color: accentHex },
        line: { type: 'none' },
      });
      s.addShape('roundRect', {
        x: isRtl ? bodyX + bodyW - 0.3 - pillW : bodyX + 0.3,
        y: y + 0.18,
        w: pillW,
        h: 0.3,
        rectRadius: 0.06,
        fill: { color: accentHex },
        line: { type: 'none' },
      });
      s.addText(pillText, {
        x: isRtl ? bodyX + bodyW - 0.3 - pillW : bodyX + 0.3,
        y: y + 0.18,
        w: pillW,
        h: 0.3,
        fontFace: pptFont(primary, 'ui'),
        fontSize: 9.2,
        bold: true,
        color: PALETTE.ivory50,
        align: 'center',
        valign: 'middle',
        rtlMode: isRtl,
        margin: 0,
      });
      s.addText(
        buildBiRuns(ctx, body, {
          role: 'body',
          primaryColor: PALETTE.inkDark,
          secondaryColor: PALETTE.inkMuted,
          primarySize: isMixed ? { ar: 16.5, en: 12, ml: 9.8 } : { ar: 19.5, en: 14, ml: 11.4 },
          secondarySize: { ar: 13.8, en: 10.5, ml: 8.8 },
          paraSpaceAfter: 4,
          lineSpacingMultiple: 1.2,
        }),
        {
          x: bodyX + 0.28,
          y: y + 0.56,
          w: bodyW - 0.56,
          h: h - 0.72,
          valign: 'middle',
          margin: 0,
          fit: 'shrink',
        }
      );
    };

    drawNoteCard(2.38, 1.92, PALETTE.emerald800, qTagShort(64, primary), 0.9, Q_CONTENT[64].syncloBody);

    const q65Label: TriText = { ar: 'س ٦٥ · المثال', en: 'Q65 · Analogy', ml: 'ചോ 65 · ഉദാഹരണം' };
    drawNoteCard(4.52, 2.18, PALETTE.gold450, q65Label[primary], 1.75, {
      ar: `${Q_CONTENT[65].sleeper.ar} ${Q_CONTENT[65].deceased.ar}`,
      en: `${Q_CONTENT[65].sleeper.en} ${Q_CONTENT[65].deceased.en}`,
      ml: `${Q_CONTENT[65].sleeper.ml} ${Q_CONTENT[65].deceased.ml}`,
    });
  }

  /* ────────────────────────────────────────────────────────────────────────
     SLIDE 5 — Full-Bleed Dawn Horizon Photo with Bottom Caption Card (Q66)
     ──────────────────────────────────────────────────────────────────────── */
  onProgress?.(60, 'Building Slide 5: Resurrection Horizon…');
  {
    const meta = SYNCLO_META[4];
    const s = pptx.addSlide();
    s.background = { data: assets.bgHorizonFull };
    addSlideChrome(s, assets, ctx, {
      slideNum: 5,
      totalSlides: TOTAL,
      theme: 'emerald',
      section: meta.section,
      questionBadge: meta.questionLabel,
    });
    addNotesIfEnabled(s, ctx, meta.presenterNote, includeNotes);

    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'حشر الأجساد: الخلق كما بدىء يُعاد',
          en: 'Resurrection of Bodies: Creation Restored',
          ml: 'ശരീരങ്ങളുടെ പുനരുത്ഥാനം: സൃഷ്ടിപ്പ് ആദ്യം പോലെ ആവർത്തിക്കും',
        },
        {
          role: 'display',
          primaryColor: PALETTE.gold100,
          secondaryColor: PALETTE.gold200,
          primarySize: { ar: 36, en: 28, ml: 20 },
          secondarySize: { ar: 22, en: 16, ml: 13.5 },
          boldPrimary: true,
          paraSpaceAfter: 3,
        }
      ),
      { x: M, y: 0.98, w: CONTENT_W, h: 1.25, valign: 'top', margin: 0, fit: 'shrink' }
    );

    // Bottom trailing translucent framed plaque
    const boxW = 7.05;
    const boxH = isMixed ? 2.86 : 2.52;
    const boxX = leadX(isRtl, SLIDE_W - M - boxW, boxW);
    const boxY = 6.7 - boxH;

    s.addShape('roundRect', {
      x: boxX,
      y: boxY,
      w: boxW,
      h: boxH,
      rectRadius: 0.14,
      fill: { color: PALETTE.forest900, transparency: 14 },
      line: { color: PALETTE.gold400, width: 1.3 },
    });

    s.addText(
      buildBiRuns(ctx, Q_CONTENT[66].line1, {
        role: 'display',
        primaryColor: PALETTE.creamText,
        secondaryColor: PALETTE.creamSoft,
        primarySize: isMixed ? { ar: 20, en: 16, ml: 12.5 } : { ar: 25, en: 19, ml: 14.5 },
        secondarySize: { ar: 15, en: 12, ml: 10 },
        boldPrimary: true,
        paraSpaceAfter: 2,
      }),
      { x: boxX + 0.36, y: boxY + 0.24, w: boxW - 0.72, h: (boxH - 0.96) / 2, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    const midY = boxY + 0.24 + (boxH - 0.96) / 2 + 0.08;
    s.addShape('rect', {
      x: boxX + 0.36,
      y: midY,
      w: boxW - 0.72,
      h: 0.012,
      fill: { color: PALETTE.gold400, transparency: 50 },
      line: { type: 'none' },
    });

    s.addText(
      buildBiRuns(ctx, Q_CONTENT[66].line2, {
        role: 'display',
        primaryColor: PALETTE.creamText,
        secondaryColor: PALETTE.creamSoft,
        primarySize: isMixed ? { ar: 20, en: 16, ml: 12.5 } : { ar: 25, en: 19, ml: 14.5 },
        secondarySize: { ar: 15, en: 12, ml: 10 },
        boldPrimary: true,
        paraSpaceAfter: 2,
        richPrimary: {
          ar: [
            { text: 'فيقومون ويحشرون إلى محل واحد يسمى ' },
            { text: 'الموقف', options: { color: PALETTE.gold200, bold: true } },
          ],
          en: [
            { text: 'They rise and are gathered to a single place called ' },
            { text: 'al-Mawqif', options: { color: PALETTE.gold200, bold: true } },
          ],
        },
      }),
      { x: boxX + 0.36, y: midY + 0.08, w: boxW - 0.72, h: (boxH - 0.96) / 2, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    s.addText(`${qTagShort(66, primary)}   ·   al-Ba‘th wa al-Ḥashr`, {
      x: boxX + 0.36,
      y: boxY + boxH - 0.42,
      w: boxW - 0.72,
      h: 0.26,
      fontFace: 'Georgia',
      fontSize: 9.5,
      italic: true,
      color: PALETTE.gold300,
      align: isRtl ? 'right' : 'left',
      margin: 0,
    });
  }

  /* ────────────────────────────────────────────────────────────────────────
     SLIDE 6 — The Day of Reckoning: Oversized Ayah Split Card (Q67)
     ──────────────────────────────────────────────────────────────────────── */
  onProgress?.(68, 'Building Slide 6: The Day of Reckoning…');
  {
    const meta = SYNCLO_META[5];
    const s = pptx.addSlide();
    s.background = { data: assets.bgIvory };
    addSlideChrome(s, assets, ctx, {
      slideNum: 6,
      totalSlides: TOTAL,
      theme: 'ivory',
      section: meta.section,
      questionBadge: meta.questionLabel,
    });
    addNotesIfEnabled(s, ctx, meta.presenterNote, includeNotes);

    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'الحساب وشهادة الجوارح',
          en: 'The Day of Reckoning',
          ml: 'വിചാരണ ദിനം (ഹിസാബ്)',
        },
        {
          role: 'display',
          primaryColor: PALETTE.emerald900,
          secondaryColor: PALETTE.gold700,
          primarySize: { ar: 33, en: 28, ml: 21 },
          secondarySize: { ar: 20, en: 15, ml: 13 },
          boldPrimary: true,
          paraSpaceAfter: 2,
        }
      ),
      { x: M, y: 1.0, w: CONTENT_W, h: 0.98, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    const colW = (CONTENT_W - 0.56) / 2;
    const cardY = 2.12;
    const cardH = 4.22;

    // Column 1: Monumental Dark Emerald Qur'anic Ayah Plaque
    const ayahX = leadX(isRtl, M, colW);
    s.addShape('roundRect', {
      x: ayahX,
      y: cardY,
      w: colW,
      h: cardH,
      rectRadius: 0.14,
      fill: { color: PALETTE.emerald900 },
      line: { color: PALETTE.gold400, width: 1.6 },
    });
    s.addShape('roundRect', {
      x: ayahX + 0.11,
      y: cardY + 0.11,
      w: colW - 0.22,
      h: cardH - 0.22,
      rectRadius: 0.1,
      fill: { type: 'none' },
      line: { color: PALETTE.gold400, width: 0.6, transparency: 55 },
    });
    s.addImage({
      data: assets.dividerGold,
      x: ayahX + colW / 2 - 1.3,
      y: cardY + 0.42,
      w: 2.6,
      h: 0.16,
    });

    const verseRuns: PptxGenJS.TextProps[] = [
      {
        text: `﴿ ${Q_CONTENT[67].verseAr} ﴾`,
        options: {
          fontFace: 'Amiri',
          fontSize: primary === 'ar' && !isMixed ? 27 : 21.5,
          bold: true,
          color: PALETTE.gold100,
          rtlMode: true,
          lang: 'ar-SA',
          align: 'center',
          lineSpacingMultiple: 1.38,
          breakLine: primary !== 'ar' || isMixed,
          paraSpaceAfter: 10,
        },
      },
    ];
    if (primary === 'en' || secondary === 'en') {
      verseRuns.push({
        text: Q_CONTENT[67].verseEn,
        options: {
          fontFace: 'Georgia',
          fontSize: 13.5,
          italic: true,
          color: PALETTE.gold200,
          rtlMode: false,
          lang: 'en-US',
          align: 'center',
          lineSpacingMultiple: 1.25,
          breakLine: primary === 'ml' || secondary === 'ml',
          paraSpaceAfter: 8,
        },
      });
    }
    if (primary === 'ml' || secondary === 'ml') {
      verseRuns.push({
        text: Q_CONTENT[67].verseMl,
        options: {
          fontFace: 'Nirmala UI',
          fontSize: 11,
          color: PALETTE.gold200,
          rtlMode: false,
          lang: 'ml-IN',
          align: 'center',
          lineSpacingMultiple: 1.3,
        },
      });
    }

    s.addText(verseRuns, {
      x: ayahX + 0.36,
      y: cardY + 0.72,
      w: colW - 0.72,
      h: cardH - 1.56,
      valign: 'middle',
      margin: 0,
      fit: 'shrink',
    });

    const surahW = 2.55;
    s.addShape('roundRect', {
      x: ayahX + colW / 2 - surahW / 2,
      y: cardY + cardH - 0.68,
      w: surahW,
      h: 0.34,
      rectRadius: 0.5,
      fill: { color: '134334' },
      line: { color: PALETTE.gold400, width: 0.85 },
    });
    s.addText(Q_CONTENT[67].surah[primary], {
      x: ayahX + colW / 2 - surahW / 2,
      y: cardY + cardH - 0.68,
      w: surahW,
      h: 0.34,
      fontFace: pptFont(primary, 'ui'),
      fontSize: 9.5,
      bold: true,
      color: PALETTE.gold200,
      align: 'center',
      valign: 'middle',
      rtlMode: isRtl,
      margin: 0,
    });

    // Column 2: Framed Cream Q67 Card
    const txtX = leadX(isRtl, M + colW + 0.56, colW);
    s.addShape('roundRect', {
      x: txtX,
      y: cardY,
      w: colW,
      h: cardH,
      rectRadius: 0.14,
      fill: { color: PALETTE.ivoryCard },
      line: { color: 'D5C49E', width: 1 },
    });
    s.addShape('rect', {
      x: txtX + 0.02,
      y: cardY,
      w: colW - 0.04,
      h: 0.075,
      fill: { color: PALETTE.gold450 },
      line: { type: 'none' },
    });

    const pTagW = 0.92;
    s.addShape('roundRect', {
      x: isRtl ? txtX + colW - 0.38 - pTagW : txtX + 0.38,
      y: cardY + 0.36,
      w: pTagW,
      h: 0.34,
      rectRadius: 0.06,
      fill: { color: PALETTE.emerald900 },
      line: { type: 'none' },
    });
    s.addText(qTagShort(67, primary), {
      x: isRtl ? txtX + colW - 0.38 - pTagW : txtX + 0.38,
      y: cardY + 0.36,
      w: pTagW,
      h: 0.34,
      fontFace: pptFont(primary, 'ui'),
      fontSize: 10,
      bold: true,
      color: PALETTE.gold200,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });

    s.addText(
      buildBiRuns(ctx, Q_CONTENT[67].answer, {
        role: 'body',
        primaryColor: PALETTE.inkDark,
        secondaryColor: PALETTE.inkMuted,
        primarySize: isMixed ? { ar: 18, en: 12.8, ml: 10.6 } : { ar: 22.5, en: 15.2, ml: 12.5 },
        secondarySize: { ar: 15, en: 11.2, ml: 9.4 },
        paraSpaceAfter: 6,
        lineSpacingMultiple: 1.24,
      }),
      {
        x: txtX + 0.38,
        y: cardY + 0.88,
        w: colW - 0.76,
        h: cardH - 1.18,
        valign: 'middle',
        margin: 0,
        fit: 'shrink',
      }
    );
  }

  /* ────────────────────────────────────────────────────────────────────────
     SLIDE 7 — The Scale & Records: 3-Column Editorial Spread (Q68)
     ──────────────────────────────────────────────────────────────────────── */
  onProgress?.(76, 'Building Slide 7: The Scale & Records…');
  {
    const meta = SYNCLO_META[6];
    const s = pptx.addSlide();
    s.background = { data: assets.bgIvory };
    addSlideChrome(s, assets, ctx, {
      slideNum: 7,
      totalSlides: TOTAL,
      theme: 'ivory',
      section: meta.section,
      questionBadge: meta.questionLabel,
    });
    addNotesIfEnabled(s, ctx, meta.presenterNote, includeNotes);

    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'الميزان وإعطاء الكتب',
          en: 'The Scale & Records of Deeds',
          ml: 'തുലാസും (മീസാൻ) കർമ്മരേഖ നൽകലും',
        },
        {
          role: 'display',
          align: 'center',
          primaryColor: PALETTE.emerald900,
          secondaryColor: PALETTE.gold700,
          primarySize: { ar: 35, en: 28, ml: 20 },
          secondarySize: { ar: 20, en: 15, ml: 13 },
          boldPrimary: true,
          paraSpaceAfter: 2,
        }
      ),
      { x: 1.4, y: 0.96, w: SLIDE_W - 2.8, h: 1.0, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    s.addImage({
      data: assets.dividerAntique,
      x: SLIDE_W / 2 - 1.55,
      y: 2.02,
      w: 3.1,
      h: 0.19,
    });

    s.addText(
      buildBiRuns(ctx, Q_CONTENT[68].intro, {
        role: 'body',
        align: 'center',
        primaryColor: PALETTE.inkBody,
        secondaryColor: PALETTE.inkMuted,
        primarySize: { ar: 17.5, en: 12.8, ml: 10.5 },
        secondarySize: { ar: 14, en: 10.5, ml: 8.8 },
        paraSpaceAfter: 3,
      }),
      { x: 1.5, y: 2.28, w: SLIDE_W - 3.0, h: 0.92, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    const cardW = 4.18;
    const cardY = 3.45;
    const cardH = 2.86;

    const drawOutcomeCard = (
      x: number,
      topColor: string,
      titleColor: string,
      dotColor: string,
      accentBulletColor: string,
      title: TriText,
      bullets: readonly TriText[]
    ) => {
      s.addShape('roundRect', {
        x,
        y: cardY,
        w: cardW,
        h: cardH,
        rectRadius: 0.14,
        fill: { color: PALETTE.ivoryCard },
        line: { color: 'D5C49E', width: 1 },
      });
      s.addShape('rect', {
        x: x + 0.02,
        y: cardY,
        w: cardW - 0.04,
        h: 0.075,
        fill: { color: topColor },
        line: { type: 'none' },
      });

      s.addText(
        buildBiRuns(ctx, title, {
          role: 'display',
          primaryColor: titleColor,
          secondaryColor: PALETTE.inkMuted,
          primarySize: { ar: 24, en: 18, ml: 14.5 },
          secondarySize: { ar: 15, en: 11.5, ml: 9.8 },
          boldPrimary: true,
          paraSpaceAfter: 2,
        }),
        { x: x + 0.3, y: cardY + 0.24, w: cardW - 0.6, h: 0.72, valign: 'middle', margin: 0, fit: 'shrink' }
      );

      bullets.forEach((b, i) => {
        const by = cardY + 1.12 + i * 0.8;
        s.addShape('diamond', {
          x: isRtl ? x + cardW - 0.44 : x + 0.3,
          y: by + 0.18,
          w: 0.14,
          h: 0.14,
          fill: { color: dotColor },
          line: { type: 'none' },
        });
        s.addText(
          buildBiRuns(ctx, b, {
            role: 'body',
            primaryColor: i === 1 ? accentBulletColor : PALETTE.inkDark,
            secondaryColor: PALETTE.inkMuted,
            primarySize: isMixed ? { ar: 17.5, en: 13, ml: 10.5 } : { ar: 20.5, en: 15, ml: 12 },
            secondarySize: { ar: 14, en: 10.8, ml: 9 },
            boldPrimary: true,
            paraSpaceAfter: 1,
          }),
          {
            x: isRtl ? x + 0.24 : x + 0.56,
            y: by,
            w: cardW - 0.8,
            h: 0.68,
            valign: 'middle',
            margin: 0,
            fit: 'shrink',
          }
        );
      });
    };

    const goodX = leadX(isRtl, M, cardW);
    const badX = leadX(isRtl, SLIDE_W - M - cardW, cardW);

    drawOutcomeCard(
      goodX,
      PALETTE.emerald800,
      PALETTE.emerald900,
      PALETTE.gold450,
      PALETTE.gold600,
      Q_CONTENT[68].goodTitle,
      Q_CONTENT[68].goodBullets
    );

    // Center Oval Medallion with Brass Geometric Balance Scale
    const medW = 2.85;
    const medH = 1.85;
    const medX = SLIDE_W / 2 - medW / 2;
    const medY = cardY + 0.35;
    s.addShape('ellipse', {
      x: medX,
      y: medY,
      w: medW,
      h: medH,
      fill: { color: 'EFE7D6' },
      line: { color: 'CBB480', width: 1 },
    });
    s.addImage({
      data: assets.balanceEmblem,
      x: medX + 0.28,
      y: medY + 0.45,
      w: medW - 0.56,
      h: 0.9,
    });
    s.addText(`AL-MĪZĀN  ·  ${qTagShort(68, primary)}`, {
      x: medX - 0.2,
      y: medY + medH + 0.14,
      w: medW + 0.4,
      h: 0.3,
      fontFace: 'Georgia',
      fontSize: 10.5,
      italic: true,
      color: PALETTE.gold700,
      align: 'center',
      margin: 0,
    });

    drawOutcomeCard(
      badX,
      '3A201A',
      PALETTE.obsidianHead,
      '7B4638',
      PALETTE.emberDark,
      Q_CONTENT[68].badTitle,
      Q_CONTENT[68].badBullets
    );
  }

  /* ────────────────────────────────────────────────────────────────────────
     SLIDE 8 — As-Sirat: Sidebar Visual Rail + 4 Topline-Ruled Strips (Q69)
     ──────────────────────────────────────────────────────────────────────── */
  onProgress?.(83, 'Building Slide 8: The Bridge (aṣ-Ṣirāṭ)…');
  {
    const meta = SYNCLO_META[7];
    const s = pptx.addSlide();
    s.background = { data: assets.bgIvory };
    addSlideChrome(s, assets, ctx, {
      slideNum: 8,
      totalSlides: TOTAL,
      theme: 'ivory',
      section: meta.section,
      questionBadge: meta.questionLabel,
    });
    addNotesIfEnabled(s, ctx, meta.presenterNote, includeNotes);

    const railW = 3.85;
    const railH = 5.66;
    const railY = 1.04;
    const railX = leadX(isRtl, M, railW);

    s.addImage({ data: assets.siratSideRail, x: railX, y: railY, w: railW, h: railH });
    s.addShape('rect', {
      x: isRtl ? railX + railW - 1.12 : railX + 0.34,
      y: railY + 0.44,
      w: 0.78,
      h: 0.045,
      fill: { color: PALETTE.gold200 },
      line: { type: 'none' },
    });
    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'الصراط: جسر على ظهر جهنم',
          en: 'Aṣ-Ṣirāṭ: A Bridge Over Hellfire',
          ml: 'സ്വിറാത്വ്: നരകത്തിന് മുകളിലെ പാലം',
        },
        {
          role: 'display',
          primaryColor: PALETTE.gold100,
          secondaryColor: PALETTE.gold200,
          primarySize: { ar: 29, en: 23, ml: 17 },
          secondarySize: { ar: 18, en: 13.5, ml: 11.5 },
          boldPrimary: true,
          paraSpaceAfter: 5,
        }
      ),
      { x: railX + 0.34, y: railY + 0.66, w: railW - 0.68, h: 2.35, valign: 'top', margin: 0, fit: 'shrink' }
    );

    // Bottom reflective maxim inside sidebar
    s.addShape('rect', {
      x: railX + 0.34,
      y: railY + railH - 1.56,
      w: railW - 0.68,
      h: 0.014,
      fill: { color: PALETTE.gold200, transparency: 52 },
      line: { type: 'none' },
    });
    s.addText(
      buildBiRuns(ctx, Q_CONTENT[69].maxim, {
        role: 'body',
        primaryColor: PALETTE.gold100,
        secondaryColor: PALETTE.creamSoft,
        primarySize: { ar: 13.5, en: 10.5, ml: 8.8 },
        secondarySize: { ar: 11, en: 8.8, ml: 7.6 },
        italicEnPrimary: true,
        paraSpaceAfter: 3,
      }),
      {
        x: railX + 0.34,
        y: railY + railH - 1.44,
        w: railW - 0.68,
        h: 1.18,
        valign: 'middle',
        margin: 0,
        fit: 'shrink',
      }
    );

    // 4 Crisp Topline-Ruled Strips
    const listW = CONTENT_W - railW - 0.55;
    const listX = leadX(isRtl, M + railW + 0.55, listW);
    const strips = [
      ...Q_CONTENT[69].speeds.map((sp, i) => ({
        title: sp.title,
        text: sp.syncloText,
        rule: i === 0 ? PALETTE.gold450 : '7D948A',
        titleColor: i === 0 ? PALETTE.gold450 : PALETTE.emerald900,
      })),
      {
        title: Q_CONTENT[69].slipTitle,
        text: Q_CONTENT[69].slip,
        rule: PALETTE.emberDark,
        titleColor: PALETTE.emberDark,
      },
    ];

    const rowH = 1.24;
    const rowGap = 0.2;
    const titleColW = 2.5;
    const descColW = listW - titleColW - 0.28;

    strips.forEach((st, idx) => {
      const y = railY + 0.04 + idx * (rowH + rowGap);
      s.addShape('rect', {
        x: listX,
        y,
        w: listW,
        h: 0.045,
        fill: { color: st.rule },
        line: { type: 'none' },
      });
      s.addText(
        buildBiRuns(ctx, st.title, {
          role: 'display',
          primaryColor: st.titleColor,
          secondaryColor: PALETTE.inkMuted,
          primarySize: isMixed ? { ar: 20, en: 15, ml: 11.8 } : { ar: 23, en: 17, ml: 13 },
          secondarySize: { ar: 14, en: 10.5, ml: 8.8 },
          boldPrimary: true,
          paraSpaceAfter: 2,
        }),
        {
          x: isRtl ? listX + descColW + 0.28 : listX,
          y: y + 0.14,
          w: titleColW,
          h: rowH - 0.18,
          valign: 'middle',
          margin: 0,
          fit: 'shrink',
        }
      );
      s.addText(
        buildBiRuns(ctx, st.text, {
          role: 'body',
          primaryColor: PALETTE.inkBody,
          secondaryColor: PALETTE.inkMuted,
          primarySize: isMixed ? { ar: 16.5, en: 12.2, ml: 10 } : { ar: 19.5, en: 14, ml: 11.4 },
          secondarySize: { ar: 13.5, en: 10.2, ml: 8.6 },
          paraSpaceAfter: 2,
        }),
        {
          x: isRtl ? listX : listX + titleColW + 0.28,
          y: y + 0.14,
          w: descColW,
          h: rowH - 0.18,
          valign: 'middle',
          margin: 0,
          fit: 'shrink',
        }
      );
    });
  }

  /* ────────────────────────────────────────────────────────────────────────
     SLIDE 9 — Intercession & Al-Kawthar: 3 Framed Editorial Columns (Q70–73)
     ──────────────────────────────────────────────────────────────────────── */
  onProgress?.(90, 'Building Slide 9: Intercession & Al-Kawthar…');
  {
    const meta = SYNCLO_META[8];
    const s = pptx.addSlide();
    s.background = { data: assets.bgIvory };
    addSlideChrome(s, assets, ctx, {
      slideNum: 9,
      totalSlides: TOTAL,
      theme: 'ivory',
      section: meta.section,
      questionBadge: meta.questionLabel,
    });
    addNotesIfEnabled(s, ctx, meta.presenterNote, includeNotes);

    s.addText(
      buildBiRuns(
        ctx,
        { ar: 'الشفاعة والكوثر', en: 'Intercession & Al-Kawthar', ml: 'ശഫാഅത്തും കൗസർ നദിയും' },
        {
          role: 'display',
          primaryColor: PALETTE.emerald900,
          secondaryColor: PALETTE.gold700,
          primarySize: { ar: 33, en: 27, ml: 20 },
          secondarySize: { ar: 20, en: 14.5, ml: 12.5 },
          boldPrimary: true,
          paraSpaceAfter: 2,
        }
      ),
      { x: M, y: 0.92, w: CONTENT_W, h: 0.88, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    const gap = 0.36;
    const colW = (CONTENT_W - gap * 2) / 3;
    const cardY = 1.92;
    const cardH = 4.78;

    const drawColShell = (idx: number, topColor: string) => {
      const x = leadX(isRtl, M + idx * (colW + gap), colW);
      s.addShape('roundRect', {
        x,
        y: cardY,
        w: colW,
        h: cardH,
        rectRadius: 0.12,
        fill: { color: PALETTE.ivoryCard },
        line: { color: 'D5C49E', width: 1 },
      });
      s.addShape('rect', {
        x: x + 0.02,
        y: cardY,
        w: colW - 0.04,
        h: 0.075,
        fill: { color: topColor },
        line: { type: 'none' },
      });
      return x;
    };

    // Card 1: Who Intercedes (Q70–71)
    const c1x = drawColShell(0, PALETTE.emerald800);
    s.addText(`${qTagShort(70, primary)} – ${qTagShort(71, primary)}`, {
      x: c1x + 0.26,
      y: cardY + 0.22,
      w: colW - 0.52,
      h: 0.24,
      fontFace: pptFont(primary, 'ui'),
      fontSize: 9,
      bold: true,
      color: PALETTE.gold600,
      align: isRtl ? 'right' : 'left',
      rtlMode: isRtl,
      margin: 0,
    });
    s.addText(
      buildBiRuns(
        ctx,
        { ar: 'من يشفع', en: 'Who Intercedes', ml: 'ശുപാർശ ചെയ്യുന്നവർ' },
        {
          role: 'display',
          primaryColor: PALETTE.emerald900,
          secondaryColor: PALETTE.inkMuted,
          primarySize: { ar: 22, en: 17, ml: 13.5 },
          secondarySize: { ar: 14, en: 10.5, ml: 9 },
          boldPrimary: true,
          paraSpaceAfter: 1,
        }
      ),
      { x: c1x + 0.26, y: cardY + 0.48, w: colW - 0.52, h: 0.62, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    s.addShape('rect', {
      x: c1x + 0.26,
      y: cardY + 1.18,
      w: colW - 0.52,
      h: 0.012,
      fill: { color: 'DECFA9' },
      line: { type: 'none' },
    });
    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'يشفع الأنبياء والأولياء والعلماء العاملون والشهداء، يشفعون في بعض المؤمنين العاصين.',
          en: 'The Prophets, righteous saints (Awliyā’), practicing scholars, and martyrs intercede—for some of the disobedient believers.',
          ml: 'പ്രവാചകന്മാർ, ഔലിയാക്കൾ, അറിവനുസരിച്ച് പ്രവർത്തിക്കുന്ന പണ്ഡിതന്മാർ, ശുഹദാക്കൾ എന്നിവർ വിശ്വാസികളിൽ പെട്ട ചില പാപികൾക്കുവേണ്ടി ശുപാർശ ചെയ്യും.',
        },
        {
          role: 'body',
          primaryColor: PALETTE.inkDark,
          secondaryColor: PALETTE.inkMuted,
          primarySize: isMixed ? { ar: 16, en: 11.8, ml: 9.8 } : { ar: 19, en: 13.8, ml: 11.2 },
          secondarySize: { ar: 13, en: 10, ml: 8.6 },
          paraSpaceAfter: 5,
          lineSpacingMultiple: 1.24,
          richPrimary: {
            ar: [
              { text: 'يشفع الأنبياء والأولياء والعلماء العاملون والشهداء، ' },
              {
                text: 'يشفعون في بعض المؤمنين العاصين.',
                options: { color: PALETTE.gold450, bold: true },
              },
            ],
          },
        }
      ),
      { x: c1x + 0.26, y: cardY + 1.36, w: colW - 0.52, h: 2.35, valign: 'top', margin: 0, fit: 'shrink' }
    );

    // 4 small pill chips in 2×2 grid at bottom of Card 1
    const chipW = (colW - 0.64) / 2;
    const chipH = 0.34;
    Q_CONTENT[70].groups.forEach((g, idx) => {
      const r = Math.floor(idx / 2);
      const c = idx % 2;
      const cx = c1x + 0.26 + (isRtl ? (1 - c) : c) * (chipW + 0.12);
      const cy = cardY + cardH - 0.96 + r * (chipH + 0.1);
      s.addShape('roundRect', {
        x: cx,
        y: cy,
        w: chipW,
        h: chipH,
        rectRadius: 0.5,
        fill: { color: 'E9EFEB' },
        line: { color: 'C3D2CA', width: 0.7 },
      });
      s.addText(g[primary].replace(/^و/, '').replace(/\.$/, ''), {
        x: cx + 0.06,
        y: cy,
        w: chipW - 0.12,
        h: chipH,
        fontFace: pptFont(primary, 'ui'),
        fontSize: primary === 'ml' ? 7.8 : 8.8,
        bold: true,
        color: PALETTE.emerald900,
        align: 'center',
        valign: 'middle',
        rtlMode: isRtl,
        margin: 0,
        fit: 'shrink',
      });
    });

    // Card 2: No Intercession for Disbelievers (Q72)
    const c2x = drawColShell(1, '5B2E22');
    s.addText(qTagShort(72, primary), {
      x: c2x + 0.26,
      y: cardY + 0.22,
      w: colW - 0.52,
      h: 0.24,
      fontFace: pptFont(primary, 'ui'),
      fontSize: 9,
      bold: true,
      color: PALETTE.emberDark,
      align: isRtl ? 'right' : 'left',
      rtlMode: isRtl,
      margin: 0,
    });
    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'لا شفاعة في الكفار',
          en: 'No Intercession for Disbelievers',
          ml: 'സത്യനിഷേധികൾക്ക് ശഫാഅത്തില്ല',
        },
        {
          role: 'display',
          primaryColor: PALETTE.obsidianHead,
          secondaryColor: PALETTE.inkMuted,
          primarySize: { ar: 20.5, en: 15, ml: 12 },
          secondarySize: { ar: 13.5, en: 10, ml: 8.5 },
          boldPrimary: true,
          paraSpaceAfter: 1,
        }
      ),
      { x: c2x + 0.26, y: cardY + 0.48, w: colW - 0.52, h: 0.62, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    s.addShape('rect', {
      x: c2x + 0.26,
      y: cardY + 1.18,
      w: colW - 0.52,
      h: 0.012,
      fill: { color: 'DECFA9' },
      line: { type: 'none' },
    });

    const addMiniVerseBox = (y: number, h: number, ar: string, en: string, ml: string) => {
      s.addShape('roundRect', {
        x: c2x + 0.24,
        y,
        w: colW - 0.48,
        h,
        rectRadius: 0.1,
        fill: { color: PALETTE.emerald900 },
        line: { color: PALETTE.gold400, width: 0.85 },
      });
      const vRuns: PptxGenJS.TextProps[] = [
        {
          text: `﴿${ar}﴾`,
          options: {
            fontFace: 'Amiri',
            fontSize: primary === 'ar' && !isMixed ? 16 : 13,
            bold: true,
            color: PALETTE.gold100,
            rtlMode: true,
            lang: 'ar-SA',
            align: 'center',
            breakLine: primary !== 'ar' || isMixed,
            paraSpaceAfter: 4,
          },
        },
      ];
      if (primary !== 'ar') {
        vRuns.push({
          text: primary === 'en' ? en : ml,
          options: {
            fontFace: pptFont(primary, 'ui'),
            fontSize: primary === 'ml' ? 8 : 9,
            italic: primary === 'en',
            color: PALETTE.gold200,
            rtlMode: false,
            lang: pptLangCode(primary),
            align: 'center',
            breakLine: Boolean(isMixed && secondary && secondary !== 'ar'),
            paraSpaceAfter: 2,
          },
        });
      }
      if (isMixed && secondary && secondary !== 'ar') {
        vRuns.push({
          text: secondary === 'en' ? en : ml,
          options: {
            fontFace: pptFont(secondary, 'ui'),
            fontSize: secondary === 'ml' ? 7.5 : 8.5,
            italic: secondary === 'en',
            color: 'E6D6A8',
            rtlMode: false,
            lang: pptLangCode(secondary),
            align: 'center',
          },
        });
      }
      s.addText(vRuns, {
        x: c2x + 0.34,
        y: y + 0.08,
        w: colW - 0.68,
        h: h - 0.16,
        valign: 'middle',
        margin: 0,
        fit: 'shrink',
      });
    };

    addMiniVerseBox(cardY + 1.38, 1.38, Q_CONTENT[72].v1Ar, Q_CONTENT[72].v1En, Q_CONTENT[72].v1Ml);
    addMiniVerseBox(cardY + 2.94, 1.58, Q_CONTENT[72].v2Ar, Q_CONTENT[72].v2En, Q_CONTENT[72].v2Ml);

    // Card 3: Al-Kawthar (Q73) with river photographic header
    const c3x = drawColShell(2, PALETTE.gold450);
    s.addImage({
      data: assets.kawtharBanner,
      x: c3x + 0.02,
      y: cardY + 0.075,
      w: colW - 0.04,
      h: 1.0,
    });
    s.addText(`﴿${Q_CONTENT[73].verseAr}﴾`, {
      x: c3x + 0.14,
      y: cardY + 0.62,
      w: colW - 0.28,
      h: 0.4,
      fontFace: 'Amiri',
      fontSize: 16.5,
      bold: true,
      color: PALETTE.gold100,
      align: 'center',
      valign: 'middle',
      rtlMode: true,
      lang: 'ar-SA',
      margin: 0,
    });

    s.addText(qTagShort(73, primary), {
      x: c3x + 0.26,
      y: cardY + 1.22,
      w: colW - 0.52,
      h: 0.22,
      fontFace: pptFont(primary, 'ui'),
      fontSize: 9,
      bold: true,
      color: PALETTE.gold600,
      align: isRtl ? 'right' : 'left',
      rtlMode: isRtl,
      margin: 0,
    });
    s.addText(
      buildBiRuns(
        ctx,
        { ar: 'الكوثر', en: 'Al-Kawthar', ml: 'കൗസർ നദി' },
        {
          role: 'display',
          primaryColor: PALETTE.emerald900,
          secondaryColor: PALETTE.inkMuted,
          primarySize: { ar: 22, en: 17, ml: 13.5 },
          secondarySize: { ar: 14, en: 10.5, ml: 9 },
          boldPrimary: true,
          paraSpaceAfter: 1,
        }
      ),
      { x: c3x + 0.26, y: cardY + 1.46, w: colW - 0.52, h: 0.54, valign: 'middle', margin: 0, fit: 'shrink' }
    );
    s.addShape('rect', {
      x: c3x + 0.26,
      y: cardY + 2.08,
      w: colW - 0.52,
      h: 0.012,
      fill: { color: 'DECFA9' },
      line: { type: 'none' },
    });
    s.addText(
      buildBiRuns(
        ctx,
        {
          ar: 'نهر في الجنة ماؤه أبيض من اللبن، وأحلى من العسل، من شرب من مائه شَرْبةً لا يعطش بعدها أبداً.',
          en: 'A river in Paradise whose water is whiter than milk and sweeter than honey; whoever drinks a single draught from it will never thirst again.',
          ml: 'സ്വർഗ്ഗത്തിലെ ഒരു നദി; ഇതിന്റെ വെള്ളം പാലിനേക്കാൾ വെളുത്തതും തേനിനേക്കാൾ മധുരമുള്ളതുമാണ്. ഇതിൽ നിന്ന് ഒരിക്കൽ കുടിച്ചവന് പിന്നീടൊരിക്കലും ദാഹിക്കില്ല.',
        },
        {
          role: 'body',
          primaryColor: PALETTE.inkDark,
          secondaryColor: PALETTE.inkMuted,
          primarySize: isMixed ? { ar: 15.8, en: 11.5, ml: 9.6 } : { ar: 18.8, en: 13.4, ml: 11 },
          secondarySize: { ar: 13, en: 9.8, ml: 8.4 },
          paraSpaceAfter: 5,
          lineSpacingMultiple: 1.24,
        }
      ),
      { x: c3x + 0.26, y: cardY + 2.24, w: colW - 0.52, h: 2.34, valign: 'top', margin: 0, fit: 'shrink' }
    );
  }

  /* ────────────────────────────────────────────────────────────────────────
     SLIDE 10 — Final Destiny Split Band Table & Closing (Q74–78)
     ──────────────────────────────────────────────────────────────────────── */
  onProgress?.(95, 'Building Slide 10: Final Destiny…');
  {
    const meta = SYNCLO_META[9];
    const s = pptx.addSlide();
    s.background = { data: assets.bgDestinyEmerald };
    addSlideChrome(s, assets, ctx, {
      slideNum: 10,
      totalSlides: TOTAL,
      theme: 'emerald',
      section: meta.section,
      questionBadge: meta.questionLabel,
    });
    addNotesIfEnabled(s, ctx, meta.presenterNote, includeNotes);

    const leadW = 4.95;
    const lx = leadX(isRtl, M, leadW);

    const rangeW = 1.75;
    s.addShape('roundRect', {
      x: isRtl ? lx + leadW - rangeW : lx,
      y: 1.48,
      w: rangeW,
      h: 0.34,
      rectRadius: 0.5,
      fill: { color: '134334' },
      line: { color: PALETTE.gold400, width: 0.95 },
    });
    s.addText(meta.questionLabel[primary], {
      x: isRtl ? lx + leadW - rangeW : lx,
      y: 1.48,
      w: rangeW,
      h: 0.34,
      fontFace: pptFont(primary, 'ui'),
      fontSize: 9.8,
      bold: true,
      color: PALETTE.gold200,
      align: 'center',
      valign: 'middle',
      rtlMode: isRtl,
      margin: 0,
    });

    s.addText(
      buildBiRuns(
        ctx,
        { ar: 'المصير', en: 'Final Destiny', ml: 'അന്തിമ പര്യവസാനം' },
        {
          role: 'display',
          primaryColor: PALETTE.gold200,
          secondaryColor: PALETTE.gold300,
          primarySize: { ar: 52, en: 40, ml: 26 },
          secondarySize: { ar: 26, en: 20, ml: 15.5 },
          boldPrimary: true,
          paraSpaceAfter: 2,
        }
      ),
      { x: lx, y: 1.92, w: leadW, h: 1.72, valign: 'middle', margin: 0, fit: 'shrink' }
    );

    const drawMiniAbode = (y: number, fillHex: string, borderHex: string, pColor: string, txt: TriText) => {
      s.addShape('roundRect', {
        x: lx,
        y,
        w: leadW,
        h: 0.94,
        rectRadius: 0.1,
        fill: { color: fillHex },
        line: { color: borderHex, width: 0.9 },
      });
      s.addText(
        buildBiRuns(ctx, txt, {
          role: 'ui',
          primaryColor: pColor,
          secondaryColor: PALETTE.creamSoft,
          primarySize: { ar: 10.5, en: 9.8, ml: 8.6 },
          secondarySize: { ar: 9.2, en: 8.4, ml: 7.5 },
          boldPrimary: true,
          italicEnSecondary: false,
          paraSpaceAfter: 2,
        }),
        { x: lx + 0.22, y: y + 0.08, w: leadW - 0.44, h: 0.78, valign: 'middle', margin: 0, fit: 'shrink' }
      );
    };

    drawMiniAbode(3.9, '0A3A2C', PALETTE.gold400, PALETTE.gold100, {
      ar: 'الجنة: دار النعيم المقيم — ما لا عين رأت ولا أذن سمعت.',
      en: 'Paradise: Abode of everlasting bliss — what no eye has seen nor ear heard.',
      ml: 'സ്വർഗ്ഗം: ശാശ്വത സുഖാനുഗ്രഹ ഭവനം — കണ്ണുകൾ കണ്ടിട്ടില്ലാത്ത അനുഗ്രഹങ്ങൾ.',
    });

    drawMiniAbode(5.04, '241310', PALETTE.emberGold, PALETTE.emberText, {
      ar: 'جهنم: دار العذاب المقيم — جميع أنواع الآلام التي لا تخطر على الأفهام.',
      en: 'Hellfire: Abode of everlasting punishment — pains beyond imagination.',
      ml: 'നരകം: ശാശ്വത ശിക്ഷാ ഭവനം — ബുദ്ധിക്ക് സങ്കൽപ്പിക്കാനാവാത്ത വേദനകൾ.',
    });

    // Trailing 7-col native destiny glass table card
    const tblCardW = CONTENT_W - leadW - 0.56;
    const tx = leadX(isRtl, M + leadW + 0.56, tblCardW);
    const ty = 1.78;
    const th = 3.72;

    s.addShape('roundRect', {
      x: tx,
      y: ty,
      w: tblCardW,
      h: th,
      rectRadius: 0.14,
      fill: { color: '06241B' },
      line: { color: PALETTE.gold400, width: 1.2 },
    });

    const destinyRows: { label: TriText; outcome: TriText; accent: string; dot: string }[] = [
      {
        label: { ar: 'المؤمن الطائع', en: 'Obedient Believer', ml: 'അനുസരണയുള്ള വിശ്വാസി' },
        outcome: Q_CONTENT[74].short,
        accent: PALETTE.gold200,
        dot: '● ',
      },
      {
        label: { ar: 'الكافر أو المنافق', en: 'Disbeliever / Hypocrite', ml: 'സത്യനിഷേധി / കപടൻ' },
        outcome: Q_CONTENT[75].short,
        accent: PALETTE.emberText,
        dot: '● ',
      },
      {
        label: { ar: 'المؤمن العاصي', en: 'Disobedient Believer', ml: 'പാപിയായ വിശ്വാസി' },
        outcome: Q_CONTENT[76].short,
        accent: PALETTE.mintAccent,
        dot: '● ',
      },
    ];

    const colGroupW = 2.75;
    const colOutW = tblCardW - 0.56 - colGroupW;

    const tableRows: PptxGenJS.TableRow[] = destinyRows.map((row, idx) => {
      const none: PptxGenJS.BorderProps = { type: 'none' };
      const border: [
        PptxGenJS.BorderProps,
        PptxGenJS.BorderProps,
        PptxGenJS.BorderProps,
        PptxGenJS.BorderProps,
      ] = [none, none, idx < 2 ? { type: 'solid', pt: 0.8, color: '275445' } : none, none];

      const gCell: PptxGenJS.TableCell = {
        text: buildBiRuns(ctx, row.label, {
          role: 'display',
          primaryColor: PALETTE.creamText,
          secondaryColor: PALETTE.creamSoft,
          primarySize: isMixed ? { ar: 17.5, en: 13.5, ml: 10.5 } : { ar: 20.5, en: 15.5, ml: 12 },
          secondarySize: { ar: 13.5, en: 10, ml: 8.6 },
          boldPrimary: true,
          paraSpaceAfter: 2,
          primaryPrefix: { ar: '◆', en: '◆', ml: '◆' },
          prefixColor: row.accent,
        }),
        options: { valign: 'middle', border, fill: { color: '06241B' }, margin: [6, 8, 6, 8] },
      };

      const oCell: PptxGenJS.TableCell = {
        text: buildBiRuns(ctx, row.outcome, {
          role: 'body',
          primaryColor: row.accent,
          secondaryColor: PALETTE.creamSoft,
          primarySize: isMixed ? { ar: 17, en: 13, ml: 10.5 } : { ar: 20, en: 15, ml: 12 },
          secondarySize: { ar: 13.5, en: 10, ml: 8.6 },
          boldPrimary: true,
          paraSpaceAfter: 2,
        }),
        options: { valign: 'middle', border, fill: { color: '06241B' }, margin: [6, 8, 6, 8] },
      };

      return isRtl ? [oCell, gCell] : [gCell, oCell];
    });

    s.addTable(tableRows, {
      x: tx + 0.28,
      y: ty + 0.15,
      w: tblCardW - 0.56,
      colW: isRtl ? [colOutW, colGroupW] : [colGroupW, colOutW],
      rowH: [(th - 0.3) / 3, (th - 0.3) / 3, (th - 0.3) / 3],
      autoPage: false,
    });

    s.addImage({
      data: assets.dividerGold,
      x: tx + tblCardW / 2 - 1.65,
      y: ty + th + 0.28,
      w: 3.3,
      h: 0.16,
    });
    s.addText('تمَّ بحمد الله تعالى', {
      x: tx,
      y: ty + th + 0.5,
      w: tblCardW,
      h: 0.45,
      fontFace: 'Amiri',
      fontSize: 21,
      bold: true,
      color: PALETTE.gold100,
      align: 'center',
      rtlMode: true,
      lang: 'ar-SA',
      margin: 0,
    });
  }

  onProgress?.(98, 'Applying smooth slide fade transitions…');
  const bytes = await applyOoxmlPolish(pptx, { isRtl, includeTransitions });
  const filename = buildExportFilename('synclo', langMode);
  const result = triggerPptxDownload(bytes, filename);
  onProgress?.(100, 'Ready!');
  return result;
}
