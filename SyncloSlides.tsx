import React from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, BookOpenText, Download, RotateCcw } from 'lucide-react';
import {
  BalanceSymbol,
  SectionDivider,
  SlideFrame,
  StarRosette,
} from '../components/IslamicOrnaments';
import {
  Kw,
  PptAppear,
  PptFadeIn,
  PptFloatIn,
  PptWipeRTL,
  PptZoomIn,
  useSlideAnimation,
} from '../components/SlideMotion';
import {
  AUDIENCE_LABEL,
  BOOK_TITLE,
  BOOK_TOPIC,
  Q_CONTENT,
  REF_RANGE,
  SYNCLO_META,
} from '../data/content';
import {
  BiText,
  fontFor,
  langDir,
  qTagShort,
  UI_COPY,
  useLanguage,
  type TriText,
} from '../i18n/LanguageContext';

const TOTAL = 10;

export interface DeckSlideProps {
  onGoToSlide?: (slideId: number) => void;
  onOpenFullSlide?: (fullSlideId: number) => void;
  onExportPptx?: () => void;
}

const FullTextJumpBtn: React.FC<{
  fullSlideId: number;
  theme?: 'ivory' | 'emerald' | 'ember';
  onOpenFullSlide?: (id: number) => void;
}> = ({ fullSlideId, theme = 'ivory', onOpenFullSlide }) => {
  const { mode } = useSlideAnimation();
  const { primary } = useLanguage();
  if (mode === 'static' || !onOpenFullSlide) return null;

  const cls =
    theme === 'ivory'
      ? 'bg-[#A9832F]/12 border-[#A9832F]/40 text-[#6F4E0F] hover:bg-[#A9832F]/22'
      : 'bg-[#C8A24A]/14 border-[#C8A24A]/40 text-[#F1DFAA] hover:bg-[#C8A24A]/24';

  return (
    <button
      type="button"
      onClick={() => onOpenFullSlide(fullSlideId)}
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11.5px] ${fontFor(
        primary,
        'ui'
      )} font-semibold transition cursor-pointer ${cls}`}
    >
      <BookOpenText className="w-3 h-3" />
      <span>{UI_COPY.openFullText[primary]}</span>
    </button>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SYNCLO S1 — Dark 2-Column Editorial Cover Card
   ────────────────────────────────────────────────────────────────────────── */
export const Synclo01Cover: React.FC<DeckSlideProps> = ({
  onGoToSlide,
  onOpenFullSlide,
  onExportPptx,
}) => {
  const { mode } = useSlideAnimation();
  const { dir, primary, secondary, isMixed } = useLanguage();
  const isInteractive = mode !== 'static';
  const ForwardIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <SlideFrame
      slideNumber={1}
      totalSlides={TOTAL}
      theme="emerald"
      bgImage="/images/hero-dome.jpg"
      bgOpacity={0.34}
      scrimClassName={
        dir === 'rtl'
          ? 'bg-gradient-to-l from-[#03140F]/96 via-[#052119]/88 to-[#03140F]/72'
          : 'bg-gradient-to-r from-[#03140F]/96 via-[#052119]/88 to-[#03140F]/72'
      }
      hideChrome
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-center my-auto">
        {/* Column 1: Editorial Title Stack */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <PptFadeIn step={1} className="flex items-center gap-3">
            <StarRosette size={36} color="#C8A24A" filledCore />
            <span
              className={`px-3.5 py-1 rounded-full border border-[#C8A24A]/45 bg-[#C8A24A]/12 text-[#EBD69C] text-[12.5px] font-semibold ${fontFor(
                primary,
                'ui'
              )}`}
            >
              <BiText text={AUDIENCE_LABEL} role="ui" inline secondaryTone="gold" />
            </span>
          </PptFadeIn>

          <PptFadeIn step={1}>
            <BiText
              text={BOOK_TITLE}
              role="display"
              secondaryTone="dark"
              primaryClassName={`font-bold text-[#FAF5E9] ${
                primary === 'ar'
                  ? isMixed
                    ? 'text-[38px] leading-[1.35]'
                    : 'text-[48px] leading-[1.32]'
                  : primary === 'ml'
                    ? isMixed
                      ? 'text-[23px] leading-[1.45]'
                      : 'text-[28px] leading-[1.48]'
                    : isMixed
                      ? 'text-[31px] leading-[1.22]'
                      : 'text-[38px] leading-[1.18]'
              }`}
              secondaryClassName={
                secondary === 'ml'
                  ? 'text-[17px] leading-[1.52] mt-2 font-semibold'
                  : 'text-[21px] leading-[1.3] mt-2 font-medium italic'
              }
            />
          </PptFadeIn>

          <PptFloatIn step={2}>
            <div className="py-4 border-y border-[#C8A24A]/36">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span
                  dir={langDir(primary)}
                  className={`${fontFor(primary, 'display')} font-bold text-gold-metallic ${
                    primary === 'ar'
                      ? 'text-[52px] leading-[1.15]'
                      : primary === 'ml'
                        ? 'text-[36px] leading-[1.25]'
                        : 'text-[46px] leading-[1.12]'
                  }`}
                >
                  {BOOK_TOPIC[primary]}
                </span>
                <span className="text-[#C8A24A]/55 text-2xl">—</span>
                <span
                  dir={langDir(primary)}
                  className={`${fontFor(primary, 'ui')} font-semibold text-[#F1E7D2] ${
                    primary === 'ml' ? 'text-[19px]' : 'text-[22px]'
                  }`}
                >
                  {REF_RANGE[primary]}
                </span>
              </div>

              {isMixed && secondary && (
                <div
                  dir={langDir(secondary)}
                  className={`mt-1.5 flex flex-wrap items-baseline gap-x-2 text-[#EBD69C]/86 ${fontFor(
                    secondary,
                    secondary === 'en' ? 'display' : 'ui'
                  )}`}
                >
                  <span className={secondary === 'ml' ? 'text-[19px] font-bold' : 'text-[25px] italic font-semibold'}>
                    {BOOK_TOPIC[secondary]}
                  </span>
                  <span className="opacity-45">—</span>
                  <span className="text-[15.5px] font-medium opacity-88">{REF_RANGE[secondary]}</span>
                </div>
              )}
            </div>
          </PptFloatIn>

          {isInteractive && (
            <PptAppear step={3} className="flex flex-wrap items-center gap-3 pt-1">
              {onGoToSlide && mode !== 'scroll' && (
                <button
                  type="button"
                  onClick={() => onGoToSlide(2)}
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-l from-[#C8A24A] via-[#DFC072] to-[#A9832F] text-[#041913] font-bold text-[14px] ${fontFor(
                    primary,
                    'ui'
                  )} shadow-[0_10px_26px_rgba(200,162,74,0.3)] hover:brightness-110 transition cursor-pointer`}
                >
                  <span>{UI_COPY.startDeck[primary]}</span>
                  <ForwardIcon className="w-4 h-4" />
                </button>
              )}
              {onExportPptx && (
                <button
                  type="button"
                  onClick={onExportPptx}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#EBD69C]/70 bg-[#0D4635]/90 text-[#FAF2D6] hover:bg-[#125B45] font-bold text-[13px] ${fontFor(
                    primary,
                    'ui'
                  )} shadow-md transition cursor-pointer`}
                >
                  <Download className="w-4 h-4 text-[#EBD69C]" />
                  <span>{UI_COPY.downloadPptx[primary]}</span>
                </button>
              )}
              {onOpenFullSlide && (
                <button
                  type="button"
                  onClick={() => onOpenFullSlide(1)}
                  className={`inline-flex items-center gap-2 px-4.5 py-2.5 rounded-full border border-[#C8A24A]/45 bg-[#082E23]/76 text-[#F3E2AE] hover:bg-[#0D4333] font-semibold text-[12.5px] ${fontFor(
                    primary,
                    'ui'
                  )} transition cursor-pointer`}
                >
                  <BookOpenText className="w-4 h-4 text-[#DEC072]" />
                  <span>{UI_COPY.switchToFull22[primary]}</span>
                </button>
              )}
            </PptAppear>
          )}
        </div>

        {/* Column 2: Arched Architectural Emerald Dome Feature */}
        <div className="lg:col-span-5 flex justify-center">
          <PptZoomIn
            step={3}
            className="relative w-full max-w-[400px] h-[360px] lg:h-[520px] rounded-t-[200px] rounded-b-2xl overflow-hidden border-2 border-[#C8A24A]/58 shadow-[0_26px_64px_rgba(0,0,0,0.55)]"
          >
            <img
              src="/images/hero-dome.jpg"
              alt="Classical Islamic emerald vaulted dome with golden morning light beams"
              className="w-full h-full object-cover object-[35%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#03140F]/86 via-transparent to-[#03140F]/22" />
            <div className="absolute inset-[10px] rounded-t-[190px] rounded-b-xl border border-[#EBD69C]/28 pointer-events-none" />
            <div className="absolute bottom-6 inset-x-6 text-center">
              <SectionDivider color="#EBD69C" width="w-36" className="mx-auto mb-2.5" />
              <div className="font-classical font-bold text-[21px] text-[#F5E7BE]">
                العربية · English · മലയാളം
              </div>
            </div>
          </PptZoomIn>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SYNCLO S2 — Meaning & Vertical Architectural Flowchart (Q60–61)
   ────────────────────────────────────────────────────────────────────────── */
const FLOW_NODES: { label: TriText; syncloTarget: number }[] = [
  {
    label: {
      ar: 'القبر ونعيمه أو عذابه',
      en: 'The Grave: Bliss or Punishment',
      ml: 'ഖബർ: സുഖാനുഗ്രഹമോ ശിക്ഷയോ',
    },
    syncloTarget: 3,
  },
  {
    label: { ar: 'حشر الأجساد', en: 'Resurrection of Bodies', ml: 'ശരീരങ്ങളുടെ പുനരുത്ഥാനം' },
    syncloTarget: 5,
  },
  {
    label: { ar: 'الحساب والميزان', en: 'The Reckoning & The Scale', ml: 'വിചാരണയും തുലാസും' },
    syncloTarget: 6,
  },
  {
    label: { ar: 'الكتاب والصراط', en: 'The Record & The Bridge', ml: 'കർമ്മരേഖയും സ്വിറാത്വും' },
    syncloTarget: 8,
  },
];

export const Synclo02MeaningFlow: React.FC<DeckSlideProps> = ({
  onGoToSlide,
  onOpenFullSlide,
}) => {
  const { primary, secondary, isMixed } = useLanguage();
  const { mode } = useSlideAnimation();
  const isInteractive = mode !== 'static';
  const meta = SYNCLO_META[1];

  return (
    <SlideFrame
      slideNumber={2}
      totalSlides={TOTAL}
      theme="ivory"
      section={meta.section}
      questionBadge={meta.questionLabel}
      headerAction={
        <FullTextJumpBtn fullSlideId={3} theme="ivory" onOpenFullSlide={onOpenFullSlide} />
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-center my-auto">
        {/* Anchor Column: Meaning & Belief */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <PptFadeIn step={1}>
            <span className="inline-block w-12 h-[3px] bg-[#A9832F] mb-3" />
            <BiText
              text={{
                ar: 'اليوم الآخر ومعنى الإيمان به',
                en: 'The Last Day & Meaning of Belief in It',
                ml: 'അന്ത്യദിനവും അതിലുള്ള വിശ്വാസവും',
              }}
              role="display"
              secondaryTone="ivory"
              primaryClassName={`font-bold text-[#082E23] ${
                primary === 'ar'
                  ? 'text-[42px] leading-[1.24]'
                  : primary === 'ml'
                    ? 'text-[24px] leading-[1.42]'
                    : 'text-[36px] leading-[1.15]'
              }`}
              secondaryClassName={
                secondary === 'ml'
                  ? 'text-[16px] leading-[1.45] font-semibold mt-1.5'
                  : 'text-[20px] italic mt-1.5'
              }
            />
          </PptFadeIn>

          <PptFloatIn step={2} className="synclo-framed-col rounded-xl p-5.5 border-s-[4px] border-s-[#A9832F]">
            <span className="inline-block text-[11.5px] font-bold tracking-wider text-[#876319] mb-1.5">
              {qTagShort(60, primary)}
            </span>
            <BiText
              text={Q_CONTENT[60].syncloLead}
              role="body"
              divider
              secondaryTone="ivory"
              primaryClassName={`font-semibold text-[#0B2E23] ${
                primary === 'ar'
                  ? 'text-[26px] leading-[1.68]'
                  : primary === 'ml'
                    ? 'text-[16.5px] leading-[1.68]'
                    : 'text-[20px] leading-[1.52]'
              }`}
              secondaryClassName={
                secondary === 'ml'
                  ? 'text-[14px] leading-[1.62]'
                  : 'text-[16px] leading-[1.48]'
              }
              rich={{
                ar: (
                  <>
                    أما اليوم الآخر فهو{' '}
                    <Kw tone="ivory" step={2}>
                      يوم عظيم الأهوال،
                    </Kw>{' '}
                    تشيب فيه الأطفال.
                  </>
                ),
              }}
            />
          </PptFloatIn>

          <PptWipeRTL step={3} className="px-1">
            <BiText
              text={Q_CONTENT[60].part2}
              role="body"
              divider
              secondaryTone="ivory"
              primaryClassName={`text-[#183C30] ${
                primary === 'ar'
                  ? isMixed
                    ? 'text-[19.5px] leading-[1.72]'
                    : 'text-[22px] leading-[1.8]'
                  : primary === 'ml'
                    ? 'text-[14px] leading-[1.66]'
                    : 'text-[16.5px] leading-[1.55]'
              }`}
              secondaryClassName={
                secondary === 'ml'
                  ? 'text-[12.5px] leading-[1.58]'
                  : 'text-[14px] leading-[1.48]'
              }
            />
          </PptWipeRTL>
        </div>

        {/* Opposite Column: Vertical Architectural Flowchart (Synclo Signature) */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center">
          <div className="w-full max-w-[490px] flex flex-col items-center">
            {FLOW_NODES.map((node, idx) => (
              <React.Fragment key={idx}>
                <PptAppear
                  step={3}
                  delay={mode === 'auto' ? 0.45 + idx * 0.12 : idx * 0.06}
                  className="w-full"
                >
                  <button
                    type="button"
                    disabled={!isInteractive || !onGoToSlide}
                    onClick={() => onGoToSlide?.(node.syncloTarget)}
                    className="w-full synclo-framed-col hover:border-[#A9832F] rounded-xl px-5 py-3 text-center transition cursor-pointer disabled:cursor-default hover:-translate-y-0.5"
                  >
                    <BiText
                      text={node.label}
                      role="display"
                      align="center"
                      secondaryTone="ivory"
                      primaryClassName={`font-bold text-[#082E23] ${
                        primary === 'ar'
                          ? isMixed
                            ? 'text-[21px] leading-[1.32]'
                            : 'text-[24px] leading-[1.35]'
                          : primary === 'ml'
                            ? 'text-[15px] leading-[1.4]'
                            : 'text-[19px] leading-[1.25]'
                      }`}
                      secondaryClassName={
                        secondary === 'ml'
                          ? 'text-[12px] leading-[1.4] mt-0.5'
                          : 'text-[13.5px] italic mt-0.5'
                      }
                    />
                  </button>
                </PptAppear>
                <ArrowDown className="w-4 h-4 text-[#A9832F] my-1.5 shrink-0" />
              </React.Fragment>
            ))}

            {/* Diverging Final Branch: Paradise (lit) & Hellfire */}
            <PptZoomIn step={4} className="w-full grid grid-cols-2 gap-4 mt-0.5">
              <button
                type="button"
                disabled={!isInteractive || !onGoToSlide}
                onClick={() => onGoToSlide?.(10)}
                className="rounded-xl px-4 py-4 bg-gradient-to-br from-[#0B3D2E] via-[#0F503C] to-[#082E23] border-2 border-[#C8A24A] text-center shadow-[0_12px_28px_rgba(8,46,35,0.22)] hover:brightness-110 transition cursor-pointer disabled:cursor-default"
              >
                <BiText
                  text={Q_CONTENT[77].name}
                  role="display"
                  align="center"
                  secondaryTone="gold"
                  primaryClassName={`font-bold text-[#F7ECCE] ${
                    primary === 'ar' ? 'text-[28px] leading-[1.25]' : primary === 'ml' ? 'text-[19px]' : 'text-[24px]'
                  }`}
                  secondaryClassName="text-[13px] mt-0.5 font-semibold"
                />
              </button>

              <button
                type="button"
                disabled={!isInteractive || !onGoToSlide}
                onClick={() => onGoToSlide?.(10)}
                className="rounded-xl px-4 py-4 bg-gradient-to-br from-[#2B1713] to-[#170C0A] border border-[#C68B49]/70 text-center shadow-[0_10px_24px_rgba(24,14,12,0.22)] hover:brightness-110 transition cursor-pointer disabled:cursor-default"
              >
                <BiText
                  text={Q_CONTENT[78].name}
                  role="display"
                  align="center"
                  secondaryTone="ember"
                  primaryClassName={`font-bold text-[#F5DCBA] ${
                    primary === 'ar' ? 'text-[28px] leading-[1.25]' : primary === 'ml' ? 'text-[19px]' : 'text-[24px]'
                  }`}
                  secondaryClassName="text-[13px] mt-0.5 font-semibold"
                />
              </button>
            </PptZoomIn>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SYNCLO S3 — Questioning in the Grave: Side-by-Side Row Tables (Q62–63)
   ────────────────────────────────────────────────────────────────────────── */
export const Synclo03GraveTable: React.FC<DeckSlideProps> = ({ onOpenFullSlide }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = SYNCLO_META[2];
  const rows = Q_CONTENT[62].tableRows;

  const cellTextPrimary =
    primary === 'ar'
      ? isMixed
        ? 'text-[18.5px] leading-[1.45]'
        : 'text-[21px] leading-[1.52]'
      : primary === 'ml'
        ? isMixed
          ? 'text-[12.8px] leading-[1.5]'
          : 'text-[14.2px] leading-[1.55]'
        : isMixed
          ? 'text-[14.5px] leading-[1.35]'
          : 'text-[16px] leading-[1.42]';

  const cellTextSecondary =
    secondary === 'ml' ? 'text-[11.5px] leading-[1.48] mt-0.5' : 'text-[12.8px] leading-[1.35] mt-0.5';

  return (
    <SlideFrame
      slideNumber={3}
      totalSlides={TOTAL}
      theme="ivory"
      section={meta.section}
      questionBadge={meta.questionLabel}
      headerAction={
        <FullTextJumpBtn fullSlideId={5} theme="ivory" onOpenFullSlide={onOpenFullSlide} />
      }
    >
      <div className="flex flex-col flex-1 justify-between gap-4">
        <PptFadeIn step={1}>
          <BiText
            text={{
              ar: 'سؤال القبر ونعيمه وعذابه',
              en: 'Questioning, Bliss & Punishment of the Grave',
              ml: 'ഖബറിലെ ചോദ്യവും സുഖശിക്ഷകളും',
            }}
            role="display"
            secondaryTone="ivory"
            primaryClassName={`font-bold text-[#082E23] ${
              primary === 'ar' ? 'text-[38px] leading-[1.2]' : primary === 'ml' ? 'text-[22px] leading-[1.38]' : 'text-[33px] leading-[1.15]'
            }`}
            secondaryClassName={secondary === 'ml' ? 'text-[14.5px] font-semibold mt-0.5' : 'text-[18px] italic mt-0.5'}
          />
        </PptFadeIn>

        {/* Two framed editorial columns with row-based tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 items-stretch">
          {/* Believer Table */}
          <PptWipeRTL step={2} className="flex">
            <div className="flex-1 synclo-framed-col rounded-2xl overflow-hidden border-t-[4px] border-t-[#0B3D2E] flex flex-col">
              <div className="px-6 py-3.5 bg-[#082E23] text-[#F7ECCE] flex items-center justify-between">
                <BiText
                  text={{ ar: 'المؤمن', en: 'The Believer', ml: 'സത്യവിശ്വാസി' }}
                  role="display"
                  inline
                  secondaryTone="gold"
                  primaryClassName={`font-bold ${
                    primary === 'ar' ? 'text-[26px]' : primary === 'ml' ? 'text-[18px]' : 'text-[23px]'
                  }`}
                />
                <StarRosette size={24} color="#EBD69C" filledCore />
              </div>

              <div className="flex-1 divide-y divide-[#A9832F]/22 px-6 flex flex-col justify-evenly">
                {rows.believer.map((val, i) => (
                  <div key={i} className="grid grid-cols-12 gap-3 py-3.5 items-center">
                    <div className="col-span-4">
                      <BiText
                        text={rows.labels[i]}
                        role="ui"
                        secondaryTone="ivory"
                        primaryClassName="text-[12.5px] font-bold uppercase tracking-wide text-[#876319]"
                        secondaryClassName="text-[11px] opacity-75"
                      />
                    </div>
                    <div className="col-span-8">
                      <BiText
                        text={val}
                        role="body"
                        secondaryTone="ivory"
                        primaryClassName={`font-semibold ${
                          i === 1 ? 'text-[#876319]' : 'text-[#0E2920]'
                        } ${cellTextPrimary}`}
                        secondaryClassName={cellTextSecondary}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </PptWipeRTL>

          {/* Disbeliever / Hypocrite Table */}
          <PptWipeRTL step={3} className="flex">
            <div className="flex-1 synclo-framed-col rounded-2xl overflow-hidden border-t-[4px] border-t-[#3A201A] flex flex-col">
              <div className="px-6 py-3.5 bg-[#261511] text-[#F5DCBA] flex items-center justify-between">
                <BiText
                  text={{
                    ar: 'الكافر أو المنافق',
                    en: 'The Disbeliever or Hypocrite',
                    ml: 'സത്യനിഷേധി അല്ലെങ്കിൽ കപടൻ',
                  }}
                  role="display"
                  inline
                  secondaryTone="ember"
                  primaryClassName={`font-bold ${
                    primary === 'ar' ? 'text-[26px]' : primary === 'ml' ? 'text-[17px]' : 'text-[22px]'
                  }`}
                />
                <StarRosette size={24} color="#C68B49" />
              </div>

              <div className="flex-1 divide-y divide-[#A9832F]/20 px-6 flex flex-col justify-evenly">
                {rows.disbeliever.map((val, i) => (
                  <div key={i} className="grid grid-cols-12 gap-3 py-3.5 items-center">
                    <div className="col-span-4">
                      <BiText
                        text={i === 2 ? rows.disbelieverThirdLabel : rows.labels[i]}
                        role="ui"
                        secondaryTone="ivory"
                        primaryClassName="text-[12.5px] font-bold uppercase tracking-wide text-[#5E382E]"
                        secondaryClassName="text-[11px] opacity-75"
                      />
                    </div>
                    <div className="col-span-8">
                      <BiText
                        text={val}
                        role="body"
                        secondaryTone="ivory"
                        primaryClassName={`font-semibold ${
                          i === 1 ? 'text-[#6B3325]' : 'text-[#1E1412]'
                        } ${cellTextPrimary}`}
                        secondaryClassName={cellTextSecondary}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </PptWipeRTL>
        </div>

        {/* Compact Q63 Universality strip */}
        <PptAppear step={4}>
          <div className="rounded-xl px-5 py-2.5 bg-[#082E23]/8 border-s-[3.5px] border-s-[#A9832F] flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="px-2 py-0.5 rounded bg-[#082E23] text-[#F1DFAA] text-[11px] font-bold shrink-0">
              {qTagShort(63, primary)}
            </span>
            <BiText
              text={{
                ar: 'كل من مات يسأل ثم يعذب أو ينعم — في القبر أو بطن السبع أو قعر البحر — فالله على كل شيء قدير وبكل شيء عليم خبير.',
                en: 'Everyone who dies is questioned—buried, devoured, or lost at sea—for Allah is All-Powerful and All-Knowing.',
                ml: 'മരണപ്പെട്ട എല്ലാവരും ചോദ്യം ചെയ്യപ്പെടും—ഖബറിലായാലും മൃഗത്തിന്റെ വയറ്റിലായാലും കടലിന്റെ ആഴത്തിലായാലും—അല്ലാഹു സർവ്വശക്തനാണ്.',
              }}
              role="ui"
              secondaryTone="ivory"
              className="flex-1 min-w-0"
              primaryClassName={`font-semibold text-[#0B2E23] ${
                primary === 'ar' ? 'text-[14.5px]' : 'text-[12.5px] leading-[1.45]'
              }`}
              secondaryClassName="text-[11.5px] leading-[1.4] mt-0.5"
            />
          </div>
        </PptAppear>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SYNCLO S4 — Sidebar Rail-Grid: Wisdom of the Unseen & Sleeper Analogy
   ────────────────────────────────────────────────────────────────────────── */
export const Synclo04WisdomRail: React.FC<DeckSlideProps> = ({ onOpenFullSlide }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = SYNCLO_META[3];

  return (
    <SlideFrame
      slideNumber={4}
      totalSlides={TOTAL}
      theme="ivory"
      section={meta.section}
      questionBadge={meta.questionLabel}
      headerAction={
        <FullTextJumpBtn fullSlideId={8} theme="ivory" onOpenFullSlide={onOpenFullSlide} />
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 flex-1 items-stretch">
        {/* Sidebar Heading Rail (Synclo data-treatment="sidebar") */}
        <PptFadeIn step={1} className="lg:col-span-4 flex">
          <div className="relative flex-1 rounded-2xl overflow-hidden bg-gradient-to-b from-[#0A392B] via-[#07291F] to-[#041913] border border-[#C8A24A]/55 p-7 flex flex-col justify-between shadow-lg">
            <img
              src="/images/lantern-grave.jpg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-[28%_center] opacity-28 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#03140F]/92 via-[#06231A]/70 to-[#06231A]/72 pointer-events-none" />

            <div className="relative z-10">
              <StarRosette size={38} color="#EBD69C" filledCore className="mb-4" />
              <BiText
                text={{
                  ar: 'حكمة الغيب في القبر',
                  en: 'Wisdom of the Unseen in the Grave',
                  ml: 'ഖബർ മറച്ചുവെച്ചതിലെ യുക്തി',
                }}
                role="display"
                secondaryTone="gold"
                primaryClassName={`font-bold text-[#FAF2D6] ${
                  primary === 'ar'
                    ? 'text-[40px] leading-[1.28]'
                    : primary === 'ml'
                      ? 'text-[23px] leading-[1.45]'
                      : 'text-[34px] leading-[1.18]'
                }`}
                secondaryClassName={
                  secondary === 'ml' ? 'text-[15.5px] leading-[1.5] mt-2 font-semibold' : 'text-[19px] italic mt-2'
                }
              />
            </div>

            <div className="relative z-10 pt-4 border-t border-[#C8A24A]/32">
              <span className="font-sans-ar text-[12px] font-semibold text-[#DEC072]">
                {meta.questionLabel[primary]}
              </span>
            </div>
          </div>
        </PptFadeIn>

        {/* Right/Left Open Editorial Body Column */}
        <div className="lg:col-span-8 flex flex-col justify-center gap-5">
          <PptFloatIn step={2}>
            <BiText
              text={Q_CONTENT[64].headline}
              role="display"
              secondaryTone="ivory"
              primaryClassName={`font-bold text-[#082E23] ${
                primary === 'ar'
                  ? isMixed
                    ? 'text-[30px] leading-[1.38]'
                    : 'text-[37px] leading-[1.35]'
                  : primary === 'ml'
                    ? isMixed
                      ? 'text-[19px] leading-[1.45]'
                      : 'text-[23px] leading-[1.48]'
                    : isMixed
                      ? 'text-[26px] leading-[1.25]'
                      : 'text-[32px] leading-[1.22]'
              }`}
              secondaryClassName={
                secondary === 'ml' ? 'text-[15px] leading-[1.48] font-semibold text-[#876319] mt-1' : 'text-[18.5px] italic text-[#876319] mt-1'
              }
              rich={{
                ar: (
                  <>
                    إن الله{' '}
                    <span className="text-[#A9832F]">يحجب أبصارهم عن ذلك امتحاناً لهم</span>
                  </>
                ),
              }}
            />
          </PptFloatIn>

          <PptWipeRTL step={3}>
            <div className="synclo-framed-col rounded-xl p-5.5 border-s-[4px] border-s-[#0B3D2E]">
              <span className="inline-block px-2.5 py-0.5 rounded bg-[#082E23] text-[#F1DFAA] text-[11.5px] font-bold mb-2">
                {qTagShort(64, primary)}
              </span>
              <BiText
                text={Q_CONTENT[64].syncloBody}
                role="body"
                divider
                secondaryTone="ivory"
                primaryClassName={`text-[#112E24] ${
                  primary === 'ar'
                    ? isMixed
                      ? 'text-[19.5px] leading-[1.72]'
                      : 'text-[22.5px] leading-[1.85]'
                    : primary === 'ml'
                      ? isMixed
                        ? 'text-[13px] leading-[1.58]'
                        : 'text-[15.5px] leading-[1.68]'
                      : isMixed
                        ? 'text-[15.5px] leading-[1.46]'
                        : 'text-[18px] leading-[1.56]'
                }`}
                secondaryClassName={
                  secondary === 'ml' ? 'text-[12px] leading-[1.55]' : 'text-[13.5px] leading-[1.44]'
                }
              />
            </div>
          </PptWipeRTL>

          <PptWipeRTL step={4}>
            <div className="synclo-framed-col rounded-xl p-5.5 border-s-[4px] border-s-[#A9832F]">
              <span className="inline-block px-2.5 py-0.5 rounded bg-[#A9832F] text-[#FCF9F3] text-[11.5px] font-bold mb-2">
                <BiText
                  text={{
                    ar: 'س ٦٥ · المثال',
                    en: 'Q65 · Analogy',
                    ml: 'ചോ 65 · ഉദാഹരണം',
                  }}
                  role="ui"
                  inline
                  secondaryTone="dark"
                  secondaryClassName="text-[#FCF9F3]/90"
                />
              </span>
              <BiText
                text={{
                  ar: `${Q_CONTENT[65].sleeper.ar} ${Q_CONTENT[65].deceased.ar}`,
                  en: `${Q_CONTENT[65].sleeper.en} ${Q_CONTENT[65].deceased.en}`,
                  ml: `${Q_CONTENT[65].sleeper.ml} ${Q_CONTENT[65].deceased.ml}`,
                }}
                role="body"
                divider
                secondaryTone="ivory"
                primaryClassName={`text-[#112E24] ${
                  primary === 'ar'
                    ? isMixed
                      ? 'text-[18px] leading-[1.66]'
                      : 'text-[21px] leading-[1.8]'
                    : primary === 'ml'
                      ? isMixed
                        ? 'text-[12.5px] leading-[1.54]'
                        : 'text-[14.5px] leading-[1.65]'
                      : isMixed
                        ? 'text-[14.5px] leading-[1.44]'
                        : 'text-[17px] leading-[1.54]'
                }`}
                secondaryClassName={
                  secondary === 'ml' ? 'text-[11.8px] leading-[1.52]' : 'text-[13px] leading-[1.42]'
                }
              />
            </div>
          </PptWipeRTL>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SYNCLO S5 — Full-Bleed Horizon Photo with Bottom-Hugged Caption Card (Q66)
   ────────────────────────────────────────────────────────────────────────── */
export const Synclo05Resurrection: React.FC<DeckSlideProps> = ({ onOpenFullSlide }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = SYNCLO_META[4];

  return (
    <SlideFrame
      slideNumber={5}
      totalSlides={TOTAL}
      theme="emerald"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/resurrection-horizon.jpg"
      bgOpacity={0.78}
      bgPosition="center 52%"
      scrimClassName="bg-gradient-to-b from-[#03140F]/82 via-[#041913]/22 to-[#020E0B]/88"
      headerAction={
        <FullTextJumpBtn fullSlideId={10} theme="emerald" onOpenFullSlide={onOpenFullSlide} />
      }
    >
      <div className="flex flex-col flex-1 justify-between">
        <PptFadeIn step={1} className="pt-2">
          <BiText
            text={{
              ar: 'حشر الأجساد: الخلق كما بدىء يُعاد',
              en: 'Resurrection of Bodies: Creation Restored',
              ml: 'ശരീരങ്ങളുടെ പുനരുത്ഥാനം: സൃഷ്ടിപ്പ് ആദ്യം പോലെ ആവർത്തിക്കും',
            }}
            role="display"
            secondaryTone="gold"
            primaryClassName={`font-bold text-gold-metallic drop-shadow-[0_4px_18px_rgba(0,0,0,0.55)] ${
              primary === 'ar'
                ? 'text-[44px] leading-[1.22]'
                : primary === 'ml'
                  ? 'text-[25px] leading-[1.4]'
                  : 'text-[38px] leading-[1.16]'
            }`}
            secondaryClassName={
              secondary === 'ml' ? 'text-[16.5px] font-semibold mt-1' : 'text-[20px] italic mt-1'
            }
          />
        </PptFadeIn>

        {/* Bottom-hugged framed translucent card — signature Synclo s4 composition */}
        <PptFloatIn step={2} className="mt-auto pt-12">
          <div className="max-w-[660px] ms-auto rounded-2xl p-7 bg-[#041913]/84 backdrop-blur-md border border-[#C8A24A]/60 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
            <div className="space-y-3.5">
              <BiText
                text={Q_CONTENT[66].line1}
                role="display"
                secondaryTone="dark"
                primaryClassName={`font-bold text-[#FAF6EC] ${
                  primary === 'ar'
                    ? isMixed
                      ? 'text-[24px] leading-[1.45]'
                      : 'text-[29px] leading-[1.48]'
                    : primary === 'ml'
                      ? 'text-[16.5px] leading-[1.52]'
                      : 'text-[23px] leading-[1.3]'
                }`}
                secondaryClassName={
                  secondary === 'ml' ? 'text-[13px] leading-[1.48]' : 'text-[15px] italic'
                }
              />
              <div className="h-[1px] bg-[#C8A24A]/32" />
              <BiText
                text={Q_CONTENT[66].line2}
                role="display"
                secondaryTone="dark"
                primaryClassName={`font-bold text-[#FAF6EC] ${
                  primary === 'ar'
                    ? isMixed
                      ? 'text-[24px] leading-[1.45]'
                      : 'text-[29px] leading-[1.48]'
                    : primary === 'ml'
                      ? 'text-[16.5px] leading-[1.52]'
                      : 'text-[23px] leading-[1.3]'
                }`}
                secondaryClassName={
                  secondary === 'ml' ? 'text-[13px] leading-[1.48]' : 'text-[15px] italic'
                }
                rich={{
                  ar: (
                    <>
                      فيقومون ويحشرون إلى محل واحد يسمى{' '}
                      <span className="text-[#EBD69C]">الموقف</span>
                    </>
                  ),
                  en: (
                    <>
                      They rise and are gathered to a single place called{' '}
                      <span className="text-[#EBD69C]">al-Mawqif</span>
                    </>
                  ),
                }}
              />
            </div>

            <PptAppear step={3} className="mt-4 pt-3 border-t border-[#C8A24A]/22 flex items-center justify-between text-[12px] text-[#DEC072]">
              <span>{qTagShort(66, primary)}</span>
              <span className="font-serif-en italic tracking-wider">al-Ba‘th wa al-Ḥashr</span>
            </PptAppear>
          </div>
        </PptFloatIn>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SYNCLO S6 — The Day of Reckoning: Oversized Ayah Split Card (Q67)
   ────────────────────────────────────────────────────────────────────────── */
export const Synclo06Reckoning: React.FC<DeckSlideProps> = ({ onOpenFullSlide }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = SYNCLO_META[5];

  return (
    <SlideFrame
      slideNumber={6}
      totalSlides={TOTAL}
      theme="ivory"
      section={meta.section}
      questionBadge={meta.questionLabel}
      headerAction={
        <FullTextJumpBtn fullSlideId={11} theme="ivory" onOpenFullSlide={onOpenFullSlide} />
      }
    >
      <div className="flex flex-col flex-1 justify-center gap-6 my-auto">
        <PptFadeIn step={1}>
          <BiText
            text={{
              ar: 'الحساب وشهادة الجوارح',
              en: 'The Day of Reckoning',
              ml: 'വിചാരണ ദിനം (ഹിസാബ്)',
            }}
            role="display"
            secondaryTone="ivory"
            primaryClassName={`font-bold text-[#082E23] ${
              primary === 'ar' ? 'text-[40px]' : primary === 'ml' ? 'text-[25px]' : 'text-[36px]'
            }`}
            secondaryClassName={secondary === 'ml' ? 'text-[15.5px] font-semibold mt-0.5' : 'text-[19px] italic mt-0.5'}
          />
        </PptFadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Monumental Quranic Ayah Showcase */}
          <PptZoomIn step={2} className="lg:col-span-6">
            <div className="rounded-2xl p-8 bg-gradient-to-br from-[#0A3A2C] to-[#041913] border-2 border-[#C8A24A]/68 shadow-[0_18px_42px_rgba(8,46,35,0.2)] text-center">
              <SectionDivider color="#DEC072" width="w-40" className="mx-auto mb-5" />
              <p
                dir="rtl"
                className="font-classical font-bold text-[30px] sm:text-[34px] leading-[1.78] text-[#FAF0CE]"
              >
                <span className="text-[#C8A24A] ml-1">﴿</span>
                {Q_CONTENT[67].verseAr}
                <span className="text-[#C8A24A] mr-1">﴾</span>
              </p>

              {(primary === 'en' || secondary === 'en') && (
                <p
                  dir="ltr"
                  className="font-serif-en italic text-[19px] leading-[1.48] text-[#F2E5BE] mt-4 pt-3 border-t border-[#C8A24A]/28"
                >
                  {Q_CONTENT[67].verseEn}
                </p>
              )}
              {(primary === 'ml' || secondary === 'ml') && (
                <p
                  dir="ltr"
                  className="font-ml-sans text-[14px] leading-[1.68] text-[#F2E5BE] mt-3 pt-3 border-t border-[#C8A24A]/28"
                >
                  {Q_CONTENT[67].verseMl}
                </p>
              )}

              <div className="mt-5 inline-block px-4 py-1 rounded-full bg-[#C8A24A]/18 border border-[#C8A24A]/45 text-[#EBD69C] text-[12.5px] font-semibold">
                <BiText text={Q_CONTENT[67].surah} role="ui" inline secondaryTone="gold" />
              </div>
            </div>
          </PptZoomIn>

          {/* Framed Q67 Statement Card */}
          <PptWipeRTL step={3} className="lg:col-span-6">
            <div className="synclo-framed-col rounded-2xl p-7 border-t-[4px] border-t-[#A9832F]">
              <span className="inline-block px-3 py-1 rounded-md bg-[#082E23] text-[#F1DFAA] text-[12px] font-bold mb-3.5">
                {qTagShort(67, primary)}
              </span>
              <BiText
                text={Q_CONTENT[67].answer}
                role="body"
                divider
                secondaryTone="ivory"
                primaryClassName={`text-[#0E2920] ${
                  primary === 'ar'
                    ? isMixed
                      ? 'text-[21px] leading-[1.82]'
                      : 'text-[24.5px] leading-[1.92]'
                    : primary === 'ml'
                      ? isMixed
                        ? 'text-[13.5px] leading-[1.62]'
                        : 'text-[16px] leading-[1.72]'
                      : isMixed
                        ? 'text-[16px] leading-[1.5]'
                        : 'text-[19px] leading-[1.62]'
                }`}
                secondaryClassName={
                  secondary === 'ml' ? 'text-[12.5px] leading-[1.58]' : 'text-[14.5px] leading-[1.48]'
                }
              />
            </div>
          </PptWipeRTL>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SYNCLO S7 — The Scale & Records: 3-Column Editorial Spread (Q68)
   ────────────────────────────────────────────────────────────────────────── */
export const Synclo07Scale: React.FC<DeckSlideProps> = ({ onOpenFullSlide }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = SYNCLO_META[6];

  return (
    <SlideFrame
      slideNumber={7}
      totalSlides={TOTAL}
      theme="ivory"
      section={meta.section}
      questionBadge={meta.questionLabel}
      headerAction={
        <FullTextJumpBtn fullSlideId={12} theme="ivory" onOpenFullSlide={onOpenFullSlide} />
      }
    >
      <div className="flex flex-col flex-1 justify-center gap-7 my-auto">
        <PptFadeIn step={1} className="text-center max-w-[840px] mx-auto">
          <BiText
            text={{
              ar: 'الميزان وإعطاء الكتب',
              en: 'The Scale & Records of Deeds',
              ml: 'തുലാസും (മീസാൻ) കർമ്മരേഖ നൽകലും',
            }}
            role="display"
            align="center"
            secondaryTone="ivory"
            primaryClassName={`font-bold text-[#082E23] ${
              primary === 'ar' ? 'text-[44px] leading-[1.2]' : primary === 'ml' ? 'text-[25px] leading-[1.4]' : 'text-[38px]'
            }`}
            secondaryClassName={secondary === 'ml' ? 'text-[16px] font-semibold mt-1' : 'text-[20px] italic mt-1'}
          />
          <SectionDivider color="#A9832F" width="w-48" className="mx-auto my-3" />
          <BiText
            text={Q_CONTENT[68].intro}
            role="body"
            align="center"
            secondaryTone="ivory"
            primaryClassName={`text-[#1F4236] ${
              primary === 'ar' ? 'text-[20px] leading-[1.7]' : primary === 'ml' ? 'text-[13.5px] leading-[1.6]' : 'text-[16.5px] leading-[1.5]'
            }`}
            secondaryClassName="text-[12.5px] leading-[1.48] mt-1"
          />
        </PptFadeIn>

        {/* Exact 3-column spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Good Outweighs */}
          <PptAppear step={3} className="lg:col-span-4">
            <div className="synclo-framed-col rounded-2xl p-6.5 border-t-[4px] border-t-[#0B3D2E] h-full">
              <BiText
                text={Q_CONTENT[68].goodTitle}
                role="display"
                secondaryTone="ivory"
                primaryClassName={`font-bold text-[#082E23] ${
                  primary === 'ar' ? 'text-[29px]' : primary === 'ml' ? 'text-[18.5px]' : 'text-[25px]'
                }`}
                secondaryClassName="text-[13px] font-semibold mt-0.5"
              />
              <ul className="mt-4 space-y-3.5">
                {Q_CONTENT[68].goodBullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-2.5 h-2.5 rotate-45 bg-[#A9832F] mt-2 shrink-0" />
                    <BiText
                      text={b}
                      role="body"
                      secondaryTone="ivory"
                      primaryClassName={`font-semibold ${
                        i === 1 ? 'text-[#876319]' : 'text-[#0E2920]'
                      } ${
                        primary === 'ar'
                          ? isMixed
                            ? 'text-[20px]'
                            : 'text-[23px]'
                          : primary === 'ml'
                            ? 'text-[14.5px] leading-[1.55]'
                            : 'text-[17.5px]'
                      }`}
                      secondaryClassName="text-[12.5px] leading-[1.45] mt-0.5"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </PptAppear>

          {/* Center Geometric Balance */}
          <PptZoomIn step={2} className="lg:col-span-4 flex flex-col items-center justify-center py-4">
            <div className="w-[240px] h-[160px] rounded-full bg-[#A9832F]/8 border border-[#A9832F]/32 flex items-center justify-center p-4">
              <BalanceSymbol className="w-full h-auto" />
            </div>
            <span className="mt-2.5 font-serif-en italic text-[14px] tracking-widest text-[#7B5A16]">
              AL-MĪZĀN · {qTagShort(68, primary)}
            </span>
          </PptZoomIn>

          {/* Evil Outweighs */}
          <PptAppear step={4} className="lg:col-span-4">
            <div className="synclo-framed-col rounded-2xl p-6.5 border-t-[4px] border-t-[#3A201A] h-full">
              <BiText
                text={Q_CONTENT[68].badTitle}
                role="display"
                secondaryTone="ivory"
                primaryClassName={`font-bold text-[#2D1814] ${
                  primary === 'ar' ? 'text-[29px]' : primary === 'ml' ? 'text-[18.5px]' : 'text-[25px]'
                }`}
                secondaryClassName="text-[13px] font-semibold mt-0.5"
              />
              <ul className="mt-4 space-y-3.5">
                {Q_CONTENT[68].badBullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-2.5 h-2.5 rotate-45 bg-[#7B4638] mt-2 shrink-0" />
                    <BiText
                      text={b}
                      role="body"
                      secondaryTone="ivory"
                      primaryClassName={`font-semibold ${
                        i === 1 ? 'text-[#6B3325]' : 'text-[#1E1412]'
                      } ${
                        primary === 'ar'
                          ? isMixed
                            ? 'text-[20px]'
                            : 'text-[23px]'
                          : primary === 'ml'
                            ? 'text-[14.5px] leading-[1.55]'
                            : 'text-[17.5px]'
                      }`}
                      secondaryClassName="text-[12.5px] leading-[1.45] mt-0.5"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </PptAppear>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SYNCLO S8 — As-Sirat: Sidebar Rail + 4 Topline-Text Strips (Q69)
   ────────────────────────────────────────────────────────────────────────── */
export const Synclo08Sirat: React.FC<DeckSlideProps> = ({ onOpenFullSlide }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = SYNCLO_META[7];

  const items = [
    ...Q_CONTENT[69].speeds.map((s, idx) => ({
      title: s.title,
      text: s.syncloText,
      highlight: idx === 0,
      warning: false,
      step: idx < 2 ? 2 : 3,
    })),
    {
      title: Q_CONTENT[69].slipTitle,
      text: Q_CONTENT[69].slip,
      highlight: false,
      warning: true,
      step: 3,
    },
  ];

  return (
    <SlideFrame
      slideNumber={8}
      totalSlides={TOTAL}
      theme="ivory"
      section={meta.section}
      questionBadge={meta.questionLabel}
      headerAction={
        <FullTextJumpBtn fullSlideId={13} theme="ivory" onOpenFullSlide={onOpenFullSlide} />
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 flex-1 items-stretch">
        {/* Sidebar Visual Rail */}
        <PptFadeIn step={1} className="lg:col-span-4 flex">
          <div className="relative flex-1 rounded-2xl overflow-hidden bg-[#062219] border border-[#C8A24A]/55 p-7 flex flex-col justify-between shadow-lg">
            <img
              src="/images/sirat-pathway.jpg"
              alt="Symbolic luminous narrow walkway extending into serene morning light"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-50 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#03140F]/84 via-[#041913]/42 to-[#03140F]/90 pointer-events-none" />

            <div className="relative z-10">
              <span className="inline-block w-10 h-[2.5px] bg-[#EBD69C] mb-3" />
              <BiText
                text={{
                  ar: 'الصراط: جسر على ظهر جهنم',
                  en: 'Aṣ-Ṣirāṭ: A Bridge Over Hellfire',
                  ml: 'സ്വിറാത്വ്: നരകത്തിന് മുകളിലെ പാലം',
                }}
                role="display"
                secondaryTone="gold"
                primaryClassName={`font-bold text-[#FAF2D6] ${
                  primary === 'ar'
                    ? 'text-[36px] leading-[1.3]'
                    : primary === 'ml'
                      ? 'text-[22px] leading-[1.45]'
                      : 'text-[31px] leading-[1.18]'
                }`}
                secondaryClassName={
                  secondary === 'ml' ? 'text-[14.5px] mt-2 font-semibold' : 'text-[17.5px] italic mt-2'
                }
              />
            </div>

            <PptFadeIn step={4} className="relative z-10 pt-3 border-t border-[#EBD69C]/30">
              <BiText
                text={Q_CONTENT[69].maxim}
                role="body"
                secondaryTone="dark"
                primaryClassName={`text-[#F6ECCB] ${
                  primary === 'ar' ? 'text-[16px] leading-[1.65]' : 'text-[12.5px] leading-[1.52] italic'
                }`}
                secondaryClassName="text-[11px] leading-[1.42] mt-1 opacity-80"
              />
            </PptFadeIn>
          </div>
        </PptFadeIn>

        {/* 4 Clean Topline-Text Strips (exact Synclo data-boxes="topline-text") */}
        <div className="lg:col-span-8 flex flex-col justify-between gap-2.5 py-1">
          {items.map((item, idx) => (
            <PptAppear key={idx} step={item.step} className="flex-1 flex flex-col justify-center">
              <div
                className={`border-t-[2.5px] pt-3 pb-2 px-1 grid grid-cols-12 gap-4 items-center ${
                  item.highlight
                    ? 'border-t-[#A9832F]'
                    : item.warning
                      ? 'border-t-[#6E3628]'
                      : 'border-t-[#0B3D2E]/48'
                }`}
              >
                <div className="col-span-4">
                  <BiText
                    text={item.title}
                    role="display"
                    secondaryTone="ivory"
                    primaryClassName={`font-bold ${
                      item.highlight
                        ? 'text-[#A9832F]'
                        : item.warning
                          ? 'text-[#6B3325]'
                          : 'text-[#082E23]'
                    } ${
                      primary === 'ar'
                        ? isMixed
                          ? 'text-[24px]'
                          : 'text-[28px]'
                        : primary === 'ml'
                          ? 'text-[15.5px] leading-[1.4]'
                          : 'text-[21px]'
                    }`}
                    secondaryClassName="text-[12px] font-semibold mt-0.5"
                  />
                </div>
                <div className="col-span-8">
                  <BiText
                    text={item.text}
                    role="body"
                    secondaryTone="ivory"
                    primaryClassName={`text-[#143429] ${
                      primary === 'ar'
                        ? isMixed
                          ? 'text-[18.5px] leading-[1.5]'
                          : 'text-[22px] leading-[1.6]'
                        : primary === 'ml'
                          ? 'text-[13.5px] leading-[1.55]'
                          : 'text-[16.5px] leading-[1.45]'
                    }`}
                    secondaryClassName="text-[12px] leading-[1.45] mt-0.5"
                  />
                </div>
              </div>
            </PptAppear>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SYNCLO S9 — Intercession & Al-Kawthar: 3 Framed Columns (Q70–73)
   ────────────────────────────────────────────────────────────────────────── */
export const Synclo09IntercessionKawthar: React.FC<DeckSlideProps> = ({ onOpenFullSlide }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = SYNCLO_META[8];

  const bodyP =
    primary === 'ar'
      ? isMixed
        ? 'text-[17.5px] leading-[1.68]'
        : 'text-[21px] leading-[1.8]'
      : primary === 'ml'
        ? isMixed
          ? 'text-[12.5px] leading-[1.55]'
          : 'text-[14.5px] leading-[1.65]'
        : isMixed
          ? 'text-[14.5px] leading-[1.45]'
          : 'text-[16.5px] leading-[1.55]';

  return (
    <SlideFrame
      slideNumber={9}
      totalSlides={TOTAL}
      theme="ivory"
      section={meta.section}
      questionBadge={meta.questionLabel}
      headerAction={
        <FullTextJumpBtn fullSlideId={14} theme="ivory" onOpenFullSlide={onOpenFullSlide} />
      }
    >
      <div className="flex flex-col flex-1 justify-between gap-5">
        <PptFadeIn step={1}>
          <BiText
            text={{
              ar: 'الشفاعة والكوثر',
              en: 'Intercession & Al-Kawthar',
              ml: 'ശഫാഅത്തും കൗസർ നദിയും',
            }}
            role="display"
            secondaryTone="ivory"
            primaryClassName={`font-bold text-[#082E23] ${
              primary === 'ar' ? 'text-[40px]' : primary === 'ml' ? 'text-[24px]' : 'text-[35px]'
            }`}
            secondaryClassName={secondary === 'ml' ? 'text-[15.5px] font-semibold mt-0.5' : 'text-[19px] italic mt-0.5'}
          />
        </PptFadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 flex-1 items-stretch">
          {/* Card 1: Who Intercedes (Q70–71) */}
          <PptAppear step={2} className="flex">
            <div className="flex-1 synclo-framed-col rounded-2xl p-6 border-t-[4px] border-t-[#0B3D2E] flex flex-col justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold text-[#876319] tracking-wide">
                  {qTagShort(70, primary)} – {qTagShort(71, primary)}
                </span>
                <BiText
                  text={{ ar: 'من يشفع', en: 'Who Intercedes', ml: 'ശുപാർശ ചെയ്യുന്നവർ' }}
                  role="display"
                  secondaryTone="ivory"
                  className="mt-1 mb-3 pb-2.5 border-b border-[#A9832F]/25"
                  primaryClassName={`font-bold text-[#082E23] ${
                    primary === 'ar' ? 'text-[26px]' : primary === 'ml' ? 'text-[17.5px]' : 'text-[23px]'
                  }`}
                  secondaryClassName="text-[12.5px] font-semibold"
                />
                <BiText
                  text={{
                    ar: 'يشفع الأنبياء والأولياء والعلماء العاملون والشهداء، يشفعون في بعض المؤمنين العاصين.',
                    en: 'The Prophets, righteous saints (Awliyā’), practicing scholars, and martyrs intercede—for some of the disobedient believers.',
                    ml: 'പ്രവാചകന്മാർ, ഔലിയാക്കൾ, അറിവനുസരിച്ച് പ്രവർത്തിക്കുന്ന പണ്ഡിതന്മാർ, ശുഹദാക്കൾ എന്നിവർ വിശ്വാസികളിൽ പെട്ട ചില പാപികൾക്കുവേണ്ടി ശുപാർശ ചെയ്യും.',
                  }}
                  role="body"
                  divider
                  secondaryTone="ivory"
                  primaryClassName={`text-[#0E2920] ${bodyP}`}
                  secondaryClassName="text-[11.8px] leading-[1.48]"
                  rich={{
                    ar: (
                      <>
                        يشفع الأنبياء والأولياء والعلماء العاملون والشهداء،{' '}
                        <span className="text-[#A9832F] font-bold">
                          يشفعون في بعض المؤمنين العاصين.
                        </span>
                      </>
                    ),
                  }}
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {Q_CONTENT[70].groups.map((g, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded-full bg-[#082E23]/8 border border-[#082E23]/18 text-[#082E23] text-[11.5px] font-semibold"
                  >
                    {g[primary].replace(/^و/, '').replace(/\.$/, '')}
                  </span>
                ))}
              </div>
            </div>
          </PptAppear>

          {/* Card 2: No Intercession for Disbelievers (Q72) */}
          <PptAppear step={3} className="flex">
            <div className="flex-1 synclo-framed-col rounded-2xl p-6 border-t-[4px] border-t-[#5B2E22] flex flex-col gap-3">
              <span className="text-[11px] font-bold text-[#6E3628] tracking-wide">
                {qTagShort(72, primary)}
              </span>
              <BiText
                text={{
                  ar: 'لا شفاعة في الكفار',
                  en: 'No Intercession for Disbelievers',
                  ml: 'സത്യനിഷേധികൾക്ക് ശഫാഅത്തില്ല',
                }}
                role="display"
                secondaryTone="ivory"
                className="-mt-1 pb-2.5 border-b border-[#A9832F]/25"
                primaryClassName={`font-bold text-[#2D1814] ${
                  primary === 'ar' ? 'text-[25px]' : primary === 'ml' ? 'text-[16px]' : 'text-[21px]'
                }`}
                secondaryClassName="text-[12px] font-semibold"
              />
              <div className="rounded-xl p-3 bg-[#082E23] text-[#FAF0CE] text-center">
                <p dir="rtl" className="font-classical font-bold text-[18px] leading-[1.65]">
                  ﴿{Q_CONTENT[72].v1Ar}﴾
                </p>
                {primary !== 'ar' && (
                  <p dir="ltr" className={`${fontFor(primary, 'ui')} text-[11.5px] leading-[1.45] text-[#F1E4BC] mt-1`}>
                    {primary === 'en' ? Q_CONTENT[72].v1En : Q_CONTENT[72].v1Ml}
                  </p>
                )}
                {isMixed && secondary && secondary !== 'ar' && (
                  <p dir="ltr" className={`${fontFor(secondary, 'ui')} text-[10.8px] leading-[1.42] text-[#E6D6A8]/85 mt-0.5`}>
                    {secondary === 'en' ? Q_CONTENT[72].v1En : Q_CONTENT[72].v1Ml}
                  </p>
                )}
              </div>
              <div className="rounded-xl p-3 bg-[#082E23] text-[#FAF0CE] text-center">
                <p dir="rtl" className="font-classical font-bold text-[17.5px] leading-[1.65]">
                  ﴿{Q_CONTENT[72].v2Ar}﴾
                </p>
                {primary !== 'ar' && (
                  <p dir="ltr" className={`${fontFor(primary, 'ui')} text-[11.2px] leading-[1.45] text-[#F1E4BC] mt-1`}>
                    {primary === 'en' ? Q_CONTENT[72].v2En : Q_CONTENT[72].v2Ml}
                  </p>
                )}
                {isMixed && secondary && secondary !== 'ar' && (
                  <p dir="ltr" className={`${fontFor(secondary, 'ui')} text-[10.5px] leading-[1.42] text-[#E6D6A8]/85 mt-0.5`}>
                    {secondary === 'en' ? Q_CONTENT[72].v2En : Q_CONTENT[72].v2Ml}
                  </p>
                )}
              </div>
            </div>
          </PptAppear>

          {/* Card 3: Al-Kawthar (Q73) */}
          <PptAppear step={4} className="flex">
            <div className="flex-1 synclo-framed-col rounded-2xl overflow-hidden border-t-[4px] border-t-[#A9832F] flex flex-col">
              <div className="h-[88px] relative overflow-hidden">
                <img
                  src="/images/kawthar-paradise.jpg"
                  alt=""
                  className="w-full h-full object-cover object-[center_72%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05231D]/85 via-[#05231D]/28 to-transparent" />
                <p
                  dir="rtl"
                  className="absolute bottom-2 inset-x-3 text-center font-classical font-bold text-[20px] text-[#FAF0CE]"
                >
                  ﴿{Q_CONTENT[73].verseAr}﴾
                </p>
              </div>
              <div className="p-5 flex-1 flex flex-col gap-2">
                <span className="text-[11px] font-bold text-[#876319] tracking-wide">
                  {qTagShort(73, primary)}
                </span>
                <BiText
                  text={{ ar: 'الكوثر', en: 'Al-Kawthar', ml: 'കൗസർ നദി' }}
                  role="display"
                  secondaryTone="ivory"
                  className="-mt-1 pb-2 border-b border-[#A9832F]/25"
                  primaryClassName={`font-bold text-[#082E23] ${
                    primary === 'ar' ? 'text-[26px]' : primary === 'ml' ? 'text-[17.5px]' : 'text-[23px]'
                  }`}
                  secondaryClassName="text-[12.5px] font-semibold"
                />
                <BiText
                  text={{
                    ar: 'نهر في الجنة ماؤه أبيض من اللبن، وأحلى من العسل، من شرب من مائه شَرْبةً لا يعطش بعدها أبداً.',
                    en: 'A river in Paradise whose water is whiter than milk and sweeter than honey; whoever drinks a single draught from it will never thirst again.',
                    ml: 'സ്വർഗ്ഗത്തിലെ ഒരു നദി; ഇതിന്റെ വെള്ളം പാലിനേക്കാൾ വെളുത്തതും തേനിനേക്കാൾ മധുരമുള്ളതുമാണ്. ഇതിൽ നിന്ന് ഒരിക്കൽ കുടിച്ചവന് പിന്നീടൊരിക്കലും ദാഹിക്കില്ല.',
                  }}
                  role="body"
                  divider
                  secondaryTone="ivory"
                  primaryClassName={`text-[#0E2920] ${bodyP}`}
                  secondaryClassName="text-[11.5px] leading-[1.46]"
                />
              </div>
            </div>
          </PptAppear>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SYNCLO S10 — Final Destiny Split Band Table & Closing (Q74–78)
   ────────────────────────────────────────────────────────────────────────── */
export const Synclo10Destiny: React.FC<DeckSlideProps> = ({
  onGoToSlide,
  onOpenFullSlide,
  onExportPptx,
}) => {
  const { primary, secondary, isMixed } = useLanguage();
  const { mode } = useSlideAnimation();
  const isInteractive = mode !== 'static';
  const meta = SYNCLO_META[9];

  const destinyRows = [
    {
      label: { ar: 'المؤمن الطائع', en: 'Obedient Believer', ml: 'അനുസരണയുള്ള വിശ്വാസി' },
      outcome: Q_CONTENT[74].short,
      accent: 'text-[#EBD69C]',
      dot: 'bg-[#EBD69C]',
    },
    {
      label: { ar: 'الكافر أو المنافق', en: 'Disbeliever / Hypocrite', ml: 'സത്യനിഷേധി / കപടൻ' },
      outcome: Q_CONTENT[75].short,
      accent: 'text-[#EBC38E]',
      dot: 'bg-[#C68B49]',
    },
    {
      label: { ar: 'المؤمن العاصي', en: 'Disobedient Believer', ml: 'പാപിയായ വിശ്വാസി' },
      outcome: Q_CONTENT[76].short,
      accent: 'text-[#FAF3E0]',
      dot: 'bg-[#8FD1B5]',
    },
  ];

  return (
    <SlideFrame
      slideNumber={10}
      totalSlides={TOTAL}
      theme="emerald"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/kawthar-paradise.jpg"
      bgOpacity={0.22}
      scrimClassName="bg-gradient-to-b from-[#041A14]/94 via-[#052119]/88 to-[#03120E]/96"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-center my-auto">
        {/* Bold Display Heading Column */}
        <PptFadeIn step={1} className="lg:col-span-5 flex flex-col gap-4">
          <span className="inline-block self-start px-3.5 py-1 rounded-full bg-[#C8A24A]/18 border border-[#C8A24A]/50 text-[#EBD69C] text-[12.5px] font-bold">
            {meta.questionLabel[primary]}
          </span>
          <BiText
            text={{ ar: 'المصير', en: 'Final Destiny', ml: 'അന്തിമ പര്യവസാനം' }}
            role="display"
            secondaryTone="gold"
            primaryClassName={`font-bold text-gold-metallic ${
              primary === 'ar' ? 'text-[66px] leading-[1.1]' : primary === 'ml' ? 'text-[34px] leading-[1.28]' : 'text-[54px] leading-[1.08]'
            }`}
            secondaryClassName={secondary === 'ml' ? 'text-[20px] font-bold mt-1' : 'text-[26px] italic mt-1'}
          />

          <PptAppear step={3} className="space-y-2.5 mt-2">
            <div className="rounded-xl px-4 py-3 bg-[#0A3A2C]/82 border border-[#C8A24A]/45">
              <BiText
                text={{
                  ar: 'الجنة: دار النعيم المقيم — ما لا عين رأت ولا أذن سمعت.',
                  en: 'Paradise: Abode of everlasting bliss — what no eye has seen nor ear heard.',
                  ml: 'സ്വർഗ്ഗം: ശാശ്വത സുഖാനുഗ്രഹ ഭവനം — കണ്ണുകൾ കണ്ടിട്ടില്ലാത്ത അനുഗ്രഹങ്ങൾ.',
                }}
                role="ui"
                secondaryTone="dark"
                primaryClassName="text-[13.5px] font-semibold text-[#F6EAC6] leading-[1.55]"
                secondaryClassName="text-[11.5px] leading-[1.42] mt-0.5"
              />
            </div>
            <div className="rounded-xl px-4 py-3 bg-[#241310]/86 border border-[#C68B49]/42">
              <BiText
                text={{
                  ar: 'جهنم: دار العذاب المقيم — جميع أنواع الآلام التي لا تخطر على الأفهام.',
                  en: 'Hellfire: Abode of everlasting punishment — pains beyond imagination.',
                  ml: 'നരകം: ശാശ്വത ശിക്ഷാ ഭവനം — ബുദ്ധിക്ക് സങ്കൽപ്പിക്കാനാവാത്ത വേദനകൾ.',
                }}
                role="ui"
                secondaryTone="ember"
                primaryClassName="text-[13.5px] font-semibold text-[#F5DCBA] leading-[1.55]"
                secondaryClassName="text-[11.5px] leading-[1.42] mt-0.5"
              />
            </div>
          </PptAppear>
        </PptFadeIn>

        {/* Clean Ruled Final Judgments Table Column */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <PptWipeRTL step={2}>
            <div className="emerald-glass-card rounded-2xl overflow-hidden divide-y divide-[#C8A24A]/28">
              {destinyRows.map((row, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-4 px-7 py-5.5 items-center">
                  <div className="col-span-5 flex items-center gap-3">
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${row.dot}`} />
                    <BiText
                      text={row.label}
                      role="display"
                      secondaryTone="dark"
                      primaryClassName={`font-bold text-[#FAF5EA] ${
                        primary === 'ar'
                          ? isMixed
                            ? 'text-[22px]'
                            : 'text-[26px]'
                          : primary === 'ml'
                            ? 'text-[14.5px] leading-[1.4]'
                            : 'text-[20px]'
                      }`}
                      secondaryClassName="text-[12px] mt-0.5"
                    />
                  </div>
                  <div className="col-span-7">
                    <BiText
                      text={row.outcome}
                      role="body"
                      secondaryTone="dark"
                      primaryClassName={`font-bold ${row.accent} ${
                        primary === 'ar'
                          ? isMixed
                            ? 'text-[21px]'
                            : 'text-[25px]'
                          : primary === 'ml'
                            ? 'text-[14.5px] leading-[1.45]'
                            : 'text-[19px]'
                      }`}
                      secondaryClassName="text-[12.5px] mt-0.5"
                    />
                  </div>
                </div>
              ))}
            </div>
          </PptWipeRTL>

          {isInteractive && (
            <PptFadeIn step={4} className="flex flex-wrap items-center gap-2.5">
              {onExportPptx && (
                <button
                  type="button"
                  onClick={onExportPptx}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-l from-[#C8A24A] via-[#DFC072] to-[#A9832F] text-[#041913] font-bold text-[13px] ${fontFor(
                    primary,
                    'ui'
                  )} shadow-md hover:brightness-110 transition cursor-pointer`}
                >
                  <Download className="w-4 h-4" />
                  <span>{UI_COPY.downloadPptx[primary]}</span>
                </button>
              )}
              {onOpenFullSlide && (
                <button
                  type="button"
                  onClick={() => onOpenFullSlide(1)}
                  className={`inline-flex items-center gap-2 px-4.5 py-2.5 rounded-full border border-[#C8A24A]/55 bg-[#082E23]/85 text-[#F3E2AE] hover:bg-[#0D4333] font-semibold text-[12.5px] ${fontFor(
                    primary,
                    'ui'
                  )} transition cursor-pointer`}
                >
                  <BookOpenText className="w-4 h-4 text-[#DEC072]" />
                  <span>{UI_COPY.modelFull[primary]}</span>
                </button>
              )}
              {onGoToSlide && mode !== 'scroll' && (
                <button
                  type="button"
                  onClick={() => onGoToSlide(1)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#C8A24A]/50 bg-[#082E23]/80 text-[#F3E2AE] hover:bg-[#0D4333] font-semibold text-[12.5px] ${fontFor(
                    primary,
                    'ui'
                  )} transition cursor-pointer`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{UI_COPY.restartDeck[primary]}</span>
                </button>
              )}
            </PptFadeIn>
          )}
        </div>
      </div>
    </SlideFrame>
  );
};
