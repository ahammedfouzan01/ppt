import React from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  Droplets,
  Eye,
  EyeOff,
  Flame,
  Landmark,
  Maximize2,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trees,
  Waves,
  Zap,
} from 'lucide-react';
import { BalanceSymbol, QuranVerseFrame, StarRosette } from '../components/IslamicOrnaments';
import {
  ProQuestionStrip,
  ProSectionHeader,
  ProSlideCanvas,
} from '../components/ProSlideCanvas';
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
  PRO_CHAPTERS,
  PRO_META,
  Q_CONTENT,
  REF_RANGE,
} from '../data/content';
import {
  aPrefix,
  BiText,
  fontFor,
  formatDigits,
  langDir,
  qPrefix,
  qTagShort,
  UI_COPY,
  useLanguage,
  type BaseLang,
  type TriText,
} from '../i18n/LanguageContext';

const TOTAL = 15;

export interface ProSlideProps {
  onGoToSlide?: (slideId: number) => void;
  onExportPptx?: () => void;
  onEnterFullscreen?: () => void;
}

function pBody(isMixed: boolean, primary: BaseLang, dense = false) {
  if (primary === 'ar') {
    if (dense) return isMixed ? 'text-[16.8px] leading-[1.64]' : 'text-[19.8px] leading-[1.82]';
    return isMixed ? 'text-[18.8px] leading-[1.68]' : 'text-[22px] leading-[1.86]';
  }
  if (primary === 'ml') {
    if (dense) return isMixed ? 'text-[11.5px] leading-[1.48]' : 'text-[13.2px] leading-[1.58]';
    return isMixed ? 'text-[12.4px] leading-[1.52]' : 'text-[14.4px] leading-[1.64]';
  }
  if (dense) return isMixed ? 'text-[13px] leading-[1.42]' : 'text-[15px] leading-[1.52]';
  return isMixed ? 'text-[14.4px] leading-[1.46]' : 'text-[16.8px] leading-[1.56]';
}

function sBody(secondary?: BaseLang, dense = false) {
  if (secondary === 'ml') return dense ? 'text-[10.8px] leading-[1.44]' : 'text-[11.6px] leading-[1.5]';
  if (secondary === 'en') return dense ? 'text-[12.2px] leading-[1.38]' : 'text-[13.2px] leading-[1.44]';
  return dense ? 'text-[14.5px] leading-[1.56]' : 'text-[16px] leading-[1.62]';
}

/* ──────────────────────────────────────────────────────────────────────────
   PRO 01 — Executive Asymmetric Keynote Cover
   ────────────────────────────────────────────────────────────────────────── */
export const Pro01Cover: React.FC<ProSlideProps> = ({
  onGoToSlide,
  onExportPptx,
  onEnterFullscreen,
}) => {
  const { mode } = useSlideAnimation();
  const { dir, primary, secondary, isMixed } = useLanguage();
  const isInteractive = mode !== 'static';
  const ForwardIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const metrics: { value: string; label: TriText }[] = [
    { value: formatDigits(19, primary), label: { ar: 'سؤالاً مقرراً', en: 'Source Q&As', ml: 'ചോദ്യങ്ങൾ' } },
    { value: formatDigits(5, primary), label: { ar: 'محاور منهجية', en: 'Chapters', ml: 'അധ്യായങ്ങൾ' } },
    { value: formatDigits(4, primary), label: { ar: 'آيات قرآنية', en: 'Qur’anic Verses', ml: 'ആയത്തുകൾ' } },
  ];

  return (
    <ProSlideCanvas slideNumber={1} totalSlides={TOTAL} surface="dark" hideChrome fullBleed>
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full h-full flex-1">
        {/* Leading 7-Column Matte Emerald Editorial Column */}
        <div className="lg:col-span-7 flex flex-col justify-between px-9 sm:px-14 py-10 sm:py-12 relative">
          {/* Thin gold vertical accent datum along start margin */}
          <div className="hidden sm:block absolute top-10 bottom-10 start-7 w-[1.5px] bg-gradient-to-b from-[#D4B363] via-[#D4B363]/35 to-transparent pointer-events-none" />

          {/* Top classification eyebrow */}
          <PptFadeIn step={1} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rotate-45 bg-[#D4B363]" />
              <span
                className={`${fontFor(primary, 'ui')} text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#DFC072]`}
              >
                {AUDIENCE_LABEL[primary]}
              </span>
            </div>
            <span className="font-serif-en text-[13px] tracking-[0.18em] text-[#E8DFCC]/65 border border-[#D4B363]/35 px-2.5 py-0.5 rounded">
              {REF_RANGE[primary]}
            </span>
          </PptFadeIn>

          {/* Center Monumental Title Stack */}
          <div className="my-auto py-6 flex flex-col gap-4">
            <PptFadeIn step={1}>
              <BiText
                text={BOOK_TITLE}
                role="display"
                secondaryTone="dark"
                primaryClassName={`font-semibold text-[#EAE2D0]/92 ${
                  primary === 'ar'
                    ? 'text-[27px] leading-[1.42]'
                    : primary === 'ml'
                      ? 'text-[17px] leading-[1.5]'
                      : 'text-[22px] leading-[1.3]'
                }`}
                secondaryClassName={
                  secondary === 'ml' ? 'text-[13.5px] mt-1 font-medium' : 'text-[16.5px] italic mt-1'
                }
              />
            </PptFadeIn>

            <PptFloatIn step={2}>
              <BiText
                text={BOOK_TOPIC}
                role="display"
                secondaryTone="gold"
                primaryClassName={`font-bold text-gold-metallic ${
                  primary === 'ar'
                    ? isMixed
                      ? 'text-[68px] leading-[1.1]'
                      : 'text-[84px] leading-[1.06]'
                    : primary === 'ml'
                      ? isMixed
                        ? 'text-[40px] leading-[1.22]'
                        : 'text-[50px] leading-[1.2]'
                      : isMixed
                        ? 'text-[56px] leading-[1.05]'
                        : 'text-[68px] leading-[1.04]'
                }`}
                secondaryClassName={
                  secondary === 'ml'
                    ? 'text-[24px] font-bold text-[#EBD69C] mt-1.5'
                    : 'text-[29px] italic tracking-[0.1em] text-[#EBD69C]/90 mt-1'
                }
              />
              {!isMixed && (
                <p className="font-serif-en italic text-[17px] tracking-[0.16em] text-[#E8DFCC]/58 mt-2">
                  {primary === 'ar'
                    ? 'The Hereafter  ·  Professional Academic Edition'
                    : primary === 'ml'
                      ? 'Al-Yawm al-Ākhir  ·  Professional Academic Edition'
                      : 'Al-Yawm al-Ākhir  ·  Professional Academic Edition'}
                </p>
              )}
            </PptFloatIn>

            {/* Precision 3-Column KPI Strip */}
            <PptAppear step={3} className="grid grid-cols-3 gap-4 pt-5 mt-3 border-t border-[#D4B363]/28">
              {metrics.map((m, idx) => (
                <div
                  key={idx}
                  className={idx > 0 ? 'border-s border-[#D4B363]/20 ps-4' : ''}
                >
                  <div className="font-serif-en font-bold text-[34px] leading-none text-[#F1DFAA] tabular-nums">
                    {m.value}
                  </div>
                  <div className="text-[11.5px] font-medium text-[#E8DFCC]/72 mt-1.5">
                    {m.label[primary]}
                  </div>
                </div>
              ))}
            </PptAppear>
          </div>

          {/* Bottom Interactive Action Bar */}
          <PptZoomIn step={4} className="flex flex-wrap items-center gap-3">
            {isInteractive && onGoToSlide && mode !== 'scroll' && (
              <button
                type="button"
                onClick={() => onGoToSlide(2)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-[#D4B363] text-[#041E17] font-bold text-[13.5px] hover:bg-[#E3C67C] transition cursor-pointer shadow-lg"
              >
                <span>{UI_COPY.startDeck[primary]}</span>
                <ForwardIcon className="w-4 h-4" />
              </button>
            )}
            {isInteractive && onEnterFullscreen && (
              <button
                type="button"
                onClick={onEnterFullscreen}
                className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded border border-[#D4B363]/60 bg-[#0A3428]/85 text-[#FAF0CE] hover:bg-[#0F4938] font-semibold text-[13px] transition cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 text-[#DFC072]" />
                <span>{UI_COPY.fullscreen[primary]}</span>
              </button>
            )}
            {isInteractive && onExportPptx && (
              <button
                type="button"
                onClick={onExportPptx}
                className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded border border-[#D4B363]/45 bg-[#06241B]/80 text-[#F6E9C6] hover:bg-[#0C3F30] font-semibold text-[13px] transition cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#DFC072]" />
                <span>{UI_COPY.downloadPptx[primary]}</span>
              </button>
            )}
          </PptZoomIn>
        </div>

        {/* Trailing 5-Column Full-Height Bleed Mosque Dome Photography */}
        <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full overflow-hidden border-t lg:border-t-0 lg:border-s border-[#D4B363]/45">
          <img
            src="/images/hero-dome.jpg"
            alt="Classical emerald mosque vaulted dome with golden morning light"
            className="w-full h-full object-cover object-[38%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03140F]/90 via-[#03140F]/18 to-[#03140F]/30" />
          <div className="absolute bottom-7 inset-x-7 px-5 py-3.5 rounded-lg bg-[#041E17]/78 backdrop-blur-md border border-[#D4B363]/38 flex items-center justify-between gap-3">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#DFC072]">
                {UI_COPY.modelPro[primary]}
              </div>
              <div className="font-classical text-[17px] text-[#FAF4E6] mt-0.5">
                العربية · English · മലയാളം
              </div>
            </div>
            <StarRosette size={30} color="#DFC072" filledCore />
          </div>
        </div>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 02 — Executive Agenda & 5-Chapter Architecture
   ────────────────────────────────────────────────────────────────────────── */
export const Pro02Agenda: React.FC<ProSlideProps> = ({ onGoToSlide }) => {
  const { mode } = useSlideAnimation();
  const { dir, primary, secondary, isMixed } = useLanguage();
  const isInteractive = mode !== 'static';
  const StepArrow = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const meta = PRO_META[1];

  return (
    <ProSlideCanvas
      slideNumber={2}
      surface="light"
      questionBadge={meta.questionLabel}
      onGoToSlide={onGoToSlide}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-stretch">
        {/* Leading 4-col monograph index sidebar */}
        <PptFadeIn step={1} className="lg:col-span-4 flex flex-col justify-between pe-2">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-7 h-[2px] bg-[#B8923A]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#876319]">
                {meta.section[primary]}
              </span>
            </div>
            <BiText
              text={{
                ar: 'البنية المنهجية لدرس اليوم الآخر',
                en: 'Lecture Architecture & Chapters',
                ml: 'പാഠഭാഗത്തിന്റെ ഘടനയും അധ്യായങ്ങളും',
              }}
              role="display"
              secondaryTone="ivory"
              primaryClassName={`font-bold text-[#06281F] ${
                primary === 'ar'
                  ? 'text-[36px] leading-[1.24]'
                  : primary === 'ml'
                    ? 'text-[22px] leading-[1.42]'
                    : 'text-[31px] leading-[1.14]'
              }`}
              secondaryClassName={secondary === 'ml' ? 'text-[14px] font-semibold mt-1.5' : 'text-[17px] italic mt-1.5'}
            />
            <p className="text-[13px] leading-[1.7] text-[#284D40]/85 mt-3">
              {primary === 'ar'
                ? 'توزيع متوازن للأسئلة المقررة (٦٠ – ٧٨) من كتاب الجواهر الكلامية عبر خمسة فصول متسلسلة تحفظ النص الأصلي وآياته.'
                : primary === 'ml'
                  ? 'അൽ-ജവാഹിറുൽ കലാമിയ്യയിലെ ചോദ്യം 60 മുതൽ 78 വരെയുള്ള പാഠഭാഗങ്ങൾ അഞ്ച് ക്രമീകൃത അധ്യായങ്ങളായി.'
                  : 'All 19 primary textbook questions (60–78) structured into five sequential academic chapters preserving exact wording and Qur’anic citations.'}
            </p>
          </div>

          <div className="rounded-lg bg-[#05251C] text-[#FAF5E9] p-5 mt-5 border-s-[3px] border-s-[#D4B363]">
            <div className="relative h-[86px] rounded overflow-hidden mb-3.5 border border-[#D4B363]/28">
              <img src="/images/manuscript-intro.jpg" alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-[#041E17]/30" />
            </div>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#DFC072]">
              {primary === 'ar' ? 'المصدر المعتمد حصرياً' : primary === 'ml' ? 'അടിസ്ഥാന ഗ്രന്ഥം' : 'Sole Primary Source'}
            </div>
            <div className="font-classical font-bold text-[18px] text-[#FAF0CE] mt-0.5 leading-snug">
              الجواهر الكلامية · س ٦٠ – ٧٨
            </div>
          </div>
        </PptFadeIn>

        {/* Trailing 8-col crisp numbered chapter list */}
        <div className="lg:col-span-8 flex flex-col justify-between divide-y divide-[#06281F]/12 border-y border-[#06281F]/15">
          {PRO_CHAPTERS.map((ch, idx) => (
            <PptAppear
              key={ch.index}
              step={idx < 3 ? 2 : 3}
              delay={mode === 'auto' ? 0.34 + idx * 0.09 : idx * 0.05}
              className="flex-1 flex"
            >
              <button
                type="button"
                disabled={!isInteractive || !onGoToSlide}
                onClick={() => onGoToSlide?.(ch.startSlideId)}
                className="group w-full flex items-center gap-5 px-3 py-3 transition hover:bg-[#06281F]/[0.035] cursor-pointer disabled:cursor-default"
              >
                <span className="font-serif-en font-bold text-[30px] text-[#B8923A] group-hover:text-[#06281F] transition-colors w-11 text-center shrink-0 tabular-nums">
                  {String(ch.index).padStart(2, '0')}
                </span>
                <div className="flex-1 min-w-0">
                  <BiText
                    text={ch.title}
                    role="display"
                    secondaryTone="ivory"
                    primaryClassName={`font-bold text-[#06281F] group-hover:text-[#7A5610] transition-colors ${
                      primary === 'ar' ? (isMixed ? 'text-[21px]' : 'text-[24px]') : primary === 'ml' ? 'text-[14.5px]' : 'text-[19px]'
                    }`}
                    secondaryClassName="text-[11.5px] mt-0.5"
                  />
                  <p className="text-[12px] text-[#2F5548]/78 mt-0.5 truncate">
                    {ch.subtitle[primary]}
                  </p>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded bg-[#06281F]/7 text-[#06281F] font-bold text-[11px] border border-[#06281F]/12">
                  {ch.qRange[primary]}
                </span>
                {isInteractive && (
                  <StepArrow className="w-4 h-4 text-[#B8923A] opacity-55 group-hover:opacity-100 shrink-0" />
                )}
              </button>
            </PptAppear>
          ))}
        </div>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 03 — Chapter I: Meaning & Belief in the Last Day (Q60)
   ────────────────────────────────────────────────────────────────────────── */
export const Pro03Q60: React.FC<ProSlideProps> = ({ onGoToSlide }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = PRO_META[2];

  const tags: TriText[] = [
    { ar: 'يوم عظيم الأهوال', en: 'Tremendous Terrors', ml: 'അതിഭയങ്കര ദിവസം' },
    { ar: 'صعيدٌ واحدٌ للحساب', en: 'Single Plain for Reckoning', ml: 'ഒരൊറ്റ വിചാരണ മൈതാനം' },
    { ar: 'النعيم أو العذاب', en: 'Bliss or Punishment', ml: 'സുഖാനുഗ്രഹം അല്ലെങ്കിൽ ശിക്ഷ' },
  ];

  return (
    <ProSlideCanvas
      slideNumber={3}
      surface="light"
      chapterIndex={1}
      questionBadge={meta.questionLabel}
      onGoToSlide={onGoToSlide}
    >
      <div className="flex flex-col flex-1 justify-between gap-4">
        <PptFadeIn step={1} className="space-y-3">
          <ProSectionHeader index={3} eyebrow={meta.section} title={meta.title} surface="light" />
          <ProQuestionStrip number={60} text={Q_CONTENT[60].q} surface="light" />
        </PptFadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-stretch">
          {/* Pillar A: Reality of the Last Day (Alabaster Swiss card) */}
          <PptWipeRTL step={2} className="lg:col-span-7 flex">
            <div className="flex-1 bg-white rounded-lg border border-[#06281F]/14 border-t-[3px] border-t-[#06281F] p-6.5 flex flex-col justify-between gap-4 shadow-[0_6px_24px_rgba(6,40,31,0.04)]">
              <div>
                <div className="flex items-center justify-between border-b border-[#06281F]/10 pb-2.5 mb-4">
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#876319]">
                    {aPrefix(primary)}{' '}
                    {primary === 'ar'
                      ? 'القسم الأول · حقيقة اليوم الآخر'
                      : primary === 'ml'
                        ? 'ഭാഗം 01 · അന്ത്യദിനത്തിന്റെ യാഥാർത്ഥ്യം'
                        : 'Part 01 · Reality of the Last Day'}
                  </span>
                  <span className="font-serif-en font-bold text-[16px] text-[#06281F]/35">A</span>
                </div>

                <BiText
                  text={Q_CONTENT[60].part1}
                  role="body"
                  divider
                  secondaryTone="ivory"
                  primaryClassName={`text-[#0D261E] ${pBody(isMixed, primary)}`}
                  secondaryClassName={sBody(secondary)}
                  rich={{
                    ar: (
                      <>
                        أما اليوم الآخر فهو <Kw tone="ivory" step={2} subtlePill>يوم عظيم الأهوال،</Kw> تشيب فيه الأطفال. تقوم الناس فيه من قبورهم، ويحشرون إلى{' '}
                        <Kw tone="ivory" step={2}>صعيدٍ واحدٍ للحساب،</Kw> ثم يؤول أمرهم إلى{' '}
                        <Kw tone="ivory" step={2} subtlePill>النعيم أو العذاب.</Kw>
                      </>
                    ),
                  }}
                />
              </div>

              <PptAppear step={4} className="grid grid-cols-3 gap-2.5 pt-3 border-t border-[#06281F]/10">
                {tags.map((tg, i) => (
                  <div
                    key={i}
                    className="px-3 py-2 rounded bg-[#F5F1E8] text-center border border-[#B8923A]/25"
                  >
                    <span className="text-[11.5px] font-bold text-[#06281F] leading-snug block">
                      {tg[primary]}
                    </span>
                  </div>
                ))}
              </PptAppear>
            </div>
          </PptWipeRTL>

          {/* Pillar B: Essence of Belief (Deep Emerald Monolith) */}
          <PptWipeRTL step={3} className="lg:col-span-5 flex">
            <div className="flex-1 bg-[#05251C] text-[#FAF5EA] rounded-lg border-t-[3px] border-t-[#D4B363] p-6.5 flex flex-col justify-between gap-4 relative overflow-hidden">
              <img
                src="/images/mosque-dusk.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-[68%_center] opacity-18 pointer-events-none"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-[#D4B363]/25 pb-2.5 mb-4">
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#DFC072]">
                    {primary === 'ar'
                      ? 'القسم الثاني · معنى الإيمان به'
                      : primary === 'ml'
                        ? 'ഭാഗം 02 · വിശ്വാസത്തിന്റെ അർത്ഥം'
                        : 'Part 02 · Meaning of Belief'}
                  </span>
                  <span className="font-serif-en font-bold text-[16px] text-[#DFC072]/45">B</span>
                </div>

                <BiText
                  text={Q_CONTENT[60].part2}
                  role="body"
                  divider
                  secondaryTone="dark"
                  primaryClassName={`text-[#FAF6EC] ${pBody(isMixed, primary)}`}
                  secondaryClassName={sBody(secondary)}
                  rich={{
                    ar: (
                      <>
                        وأما الإيمان به فهو <Kw step={3} subtlePill>التصديق</Kw> بأنه لا بُدَّ أن يأتي وأن يظهر فيه جميع ما وَرَدَ في{' '}
                        <Kw step={3}>القرآن والحديث</Kw> في شأنه.
                      </>
                    ),
                  }}
                />
              </div>

              <div className="relative z-10 pt-3 border-t border-[#D4B363]/24 flex items-center justify-between text-[11.5px] text-[#DFC072]">
                <span>{primary === 'ar' ? 'المصدر: القرآن والحديث' : primary === 'ml' ? 'ഖുർആനും ഹദീസും' : 'Source: Qur’an & Hadith'}</span>
                <span className="font-serif-en italic">al-Taṣdīq al-Jāzim</span>
              </div>
            </div>
          </PptWipeRTL>
        </div>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 04 — Chapter I: Horizontal 7-Node Architectural Timeline (Q61)
   ────────────────────────────────────────────────────────────────────────── */
export const Pro04Q61Timeline: React.FC<ProSlideProps> = ({ onGoToSlide }) => {
  const { mode } = useSlideAnimation();
  const { primary, secondary, isMixed } = useLanguage();
  const meta = PRO_META[3];

  return (
    <ProSlideCanvas
      slideNumber={4}
      surface="dark"
      chapterIndex={1}
      questionBadge={meta.questionLabel}
      onGoToSlide={onGoToSlide}
    >
      <div className="flex flex-col flex-1 justify-between gap-4">
        <PptFadeIn step={1} className="space-y-3">
          <ProSectionHeader index={4} eyebrow={meta.section} title={meta.title} surface="dark" />
          <ProQuestionStrip number={61} text={Q_CONTENT[61].q} surface="dark" />
        </PptFadeIn>

        {/* Precision Horizontal 6-Step Connected Rail */}
        <div className="relative my-auto py-2">
          <div className="hidden lg:block absolute top-[21px] inset-x-8 h-[2px] bg-gradient-to-r from-[#D4B363]/35 via-[#D4B363] to-[#D4B363]/35 pointer-events-none" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
            {Q_CONTENT[61].steps.map((st, idx) => (
              <PptAppear
                key={idx}
                step={idx < 3 ? 2 : 3}
                delay={mode === 'auto' ? 0.36 + idx * 0.1 : idx * 0.06}
                className="flex flex-col"
              >
                <div className="flex items-center gap-2 lg:flex-col lg:items-center mb-2.5">
                  <div className="w-[42px] h-[42px] rounded-full bg-[#041E17] border-2 border-[#D4B363] flex items-center justify-center font-serif-en font-bold text-[15px] text-[#F4E3B4] relative z-10 shadow-[0_0_0_4px_#041E17]">
                    {formatDigits(idx + 1, primary, true)}
                  </div>
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#DFC072]/82">
                    {st.label[primary]}
                  </span>
                </div>
                <div className="flex-1 rounded-lg bg-[#082E23]/82 border border-[#D4B363]/28 p-3.5 flex flex-col justify-center">
                  <BiText
                    text={st.text}
                    role="body"
                    align="center"
                    secondaryTone="dark"
                    primaryClassName={`font-semibold text-[#FAF6EC] ${
                      primary === 'ar'
                        ? isMixed
                          ? 'text-[15.5px] leading-[1.48]'
                          : 'text-[18.5px] leading-[1.6]'
                        : primary === 'ml'
                          ? 'text-[11px] leading-[1.48]'
                          : 'text-[12.8px] leading-[1.38]'
                    }`}
                    secondaryClassName="text-[10px] leading-[1.36] mt-1.5 pt-1 border-t border-[#D4B363]/18"
                  />
                </div>
              </PptAppear>
            ))}
          </div>
        </div>

        {/* Stage 07 Terminal Capstone Band */}
        <PptZoomIn step={4}>
          <div className="rounded-lg bg-gradient-to-r from-[#0C4131] via-[#0A3629] to-[#261410] border border-[#D4B363]/65 px-6 py-4 flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-[#D4B363] text-[#041E17] font-serif-en font-bold text-[16px] flex items-center justify-center shrink-0">
              {formatDigits(7, primary, true)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#EBD69C] mb-0.5">
                {Q_CONTENT[61].finalStage.label[primary]}
              </div>
              <BiText
                text={Q_CONTENT[61].finalStage.text}
                role="body"
                secondaryTone="dark"
                primaryClassName={`text-[#FAF6EC] font-semibold ${
                  primary === 'ar' ? (isMixed ? 'text-[18.5px]' : 'text-[22px]') : 'text-[14.5px] leading-[1.48]'
                }`}
                secondaryClassName={secondary === 'ml' ? 'text-[11.2px] mt-0.5' : 'text-[12.5px] mt-0.5'}
                rich={{
                  ar: (
                    <>
                      ثم بدخول المؤمنين <Kw step={4} subtlePill>الجنة دار النعيم.</Kw> ودخول الكافرين{' '}
                      <Kw step={4} tone="ember" subtlePill>جهنم دار العذاب الأليم.</Kw>
                    </>
                  ),
                }}
              />
            </div>
          </div>
        </PptZoomIn>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 05 — Chapter II: Questioning in the Grave (Q62 · Part 1) — 4/8 Split
   ────────────────────────────────────────────────────────────────────────── */
export const Pro05Q62Part1: React.FC<ProSlideProps> = ({ onGoToSlide }) => {
  const { mode } = useSlideAnimation();
  const { primary, secondary, isMixed } = useLanguage();
  const meta = PRO_META[4];

  return (
    <ProSlideCanvas
      slideNumber={5}
      surface="light"
      chapterIndex={2}
      questionBadge={meta.questionLabel}
      onGoToSlide={onGoToSlide}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 flex-1 items-stretch">
        {/* 4-col Crisp Architectural Lantern Panel */}
        <PptFadeIn step={1} className="lg:col-span-4 relative rounded-lg overflow-hidden bg-[#041E17] border border-[#06281F]/18 min-h-[200px] flex flex-col justify-end p-6">
          <img
            src="/images/lantern-grave.jpg"
            alt="Pierced brass hanging Islamic lantern glowing softly in stone alcove"
            className="absolute inset-0 w-full h-full object-cover object-[28%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03140F]/94 via-[#03140F]/28 to-[#03140F]/24" />
          <div className="relative z-10 border-t border-[#D4B363]/45 pt-3.5">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#DFC072]">
              {primary === 'ar' ? 'سؤال ٦٢ · الجزء ١ من ٢' : primary === 'ml' ? 'ചോദ്യം 62 · ഭാഗം 1 / 2' : 'Q62 · Part 1 of 2'}
            </span>
            <BiText
              text={{ ar: 'سؤال القبر', en: 'Questioning in the Grave', ml: 'ഖബറിലെ ചോദ്യം' }}
              role="display"
              secondaryTone="gold"
              primaryClassName={`font-bold text-[#FAF2D6] mt-0.5 ${
                primary === 'ar' ? 'text-[30px]' : primary === 'ml' ? 'text-[19px]' : 'text-[26px]'
              }`}
              secondaryClassName="text-[13px]"
            />
          </div>
        </PptFadeIn>

        {/* 8-col Analytical Breakdown */}
        <div className="lg:col-span-8 flex flex-col justify-between gap-3.5">
          <PptFadeIn step={1}>
            <ProSectionHeader index={5} eyebrow={meta.section} title={meta.title} surface="light" />
          </PptFadeIn>

          <PptFloatIn step={2}>
            <ProQuestionStrip number={62} text={Q_CONTENT[62].q} surface="light" />
          </PptFloatIn>

          {/* Step 01: Return of Soul */}
          <PptWipeRTL step={3}>
            <div className="bg-white rounded-lg border border-[#06281F]/14 p-5 flex items-start gap-4">
              <span className="font-serif-en font-bold text-[24px] text-[#B8923A] leading-none pt-0.5 shrink-0">
                01
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#876319] mb-1">
                  {aPrefix(primary)}{' '}
                  {primary === 'ar'
                    ? 'عودة الروح إلى الجسد'
                    : primary === 'ml'
                      ? 'ആത്മാവിന്റെ മടക്കം'
                      : 'Return of the Soul to the Body'}
                </div>
                <BiText
                  text={Q_CONTENT[62].soulReturn}
                  role="body"
                  divider
                  secondaryTone="ivory"
                  primaryClassName={`text-[#0D261E] ${pBody(isMixed, primary, true)}`}
                  secondaryClassName={sBody(secondary, true)}
                  rich={{
                    ar: (
                      <>
                        أعتقد أن الميت إذا وضع في قبره <Kw tone="ivory" step={3} subtlePill>تُعَادُ رُوحُه إلى جسده</Kw> بقدرِ ما{' '}
                        <Kw tone="ivory" step={3}>يَفْهمُ الخطاب، ويرد الجواب</Kw>
                      </>
                    ),
                  }}
                />
              </div>
            </div>
          </PptWipeRTL>

          {/* Step 02: Four Questions Matrix */}
          <div className="bg-[#05251C] text-[#FAF6EC] rounded-lg p-5 flex-1 flex flex-col justify-center gap-3">
            <div className="flex items-center gap-3">
              <span className="font-serif-en font-bold text-[22px] text-[#DFC072] leading-none">
                02
              </span>
              <BiText
                text={Q_CONTENT[62].angelsIntro}
                role="ui"
                inline
                secondaryTone="gold"
                primaryClassName="text-[14px] font-bold text-[#FAF2D6]"
                secondaryClassName="text-[12px]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {Q_CONTENT[62].topics.map((tp, idx) => (
                <PptAppear key={idx} step={4} delay={mode === 'auto' ? 0.65 + idx * 0.09 : idx * 0.06}>
                  <div className="h-full rounded bg-[#0A3629] border border-[#D4B363]/32 px-4 py-2.5 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-sm bg-[#D4B363] text-[#041E17] font-bold text-[12px] flex items-center justify-center shrink-0">
                      {formatDigits(idx + 1, primary)}
                    </span>
                    <BiText
                      text={tp}
                      role="body"
                      secondaryTone="dark"
                      primaryClassName={`font-semibold text-[#FAF6EC] ${
                        primary === 'ar' ? 'text-[17px] leading-snug' : 'text-[12.8px] leading-snug'
                      }`}
                      secondaryClassName="text-[10.8px] leading-snug"
                    />
                  </div>
                </PptAppear>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 06 — Chapter II: Blessings vs. Punishment in the Grave (Q62 · Part 2)
   ────────────────────────────────────────────────────────────────────────── */
export const Pro06Q62Part2: React.FC<ProSlideProps> = ({ onGoToSlide }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = PRO_META[5];

  return (
    <ProSlideCanvas
      slideNumber={6}
      surface="light"
      chapterIndex={2}
      questionBadge={meta.questionLabel}
      onGoToSlide={onGoToSlide}
    >
      <div className="flex flex-col flex-1 gap-4">
        <PptFadeIn step={1}>
          <ProSectionHeader index={6} eyebrow={meta.section} title={meta.title} surface="light" />
        </PptFadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 items-stretch">
          {/* Believer Diptych Card */}
          <PptWipeRTL step={2} className="flex">
            <div className="flex-1 rounded-lg overflow-hidden bg-[#05251C] text-[#FAF6EC] border-t-[4px] border-t-[#D4B363] p-6.5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between border-b border-[#D4B363]/28 pb-3 mb-4">
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#DFC072]">
                      {primary === 'ar' ? 'الفريق الأول · أهل الصلاح' : primary === 'ml' ? 'വിഭാഗം 01 · സത്യവിശ്വാസി' : 'Outcome A · The Believer'}
                    </span>
                    <BiText
                      text={{ ar: 'نعيم القبر', en: 'Bliss of the Grave', ml: 'ഖബറിലെ സുഖാനുഗ്രഹം' }}
                      role="display"
                      inline
                      secondaryTone="gold"
                      primaryClassName={`font-bold text-[#FAF0CE] ${primary === 'ar' ? 'text-[26px]' : 'text-[19px]'}`}
                      secondaryClassName="text-[12.5px]"
                    />
                  </div>
                  <StarRosette size={28} color="#DFC072" filledCore />
                </div>

                <BiText
                  text={Q_CONTENT[62].believerBody}
                  role="body"
                  divider
                  secondaryTone="dark"
                  primaryClassName={`text-[#F7F3EA] ${pBody(isMixed, primary, true)}`}
                  secondaryClassName={sBody(secondary, true)}
                  rich={{
                    ar: (
                      <>
                        فإن كان الميت من الذين <Kw step={2}>آمنوا وعملوا الصالحات</Kw> أجاب عن السؤال{' '}
                        <Kw step={2}>بتوفيق الله تعالى</Kw> أحسن جواب، من غير خوف منهما ولا اضطراب فيكشف الله عن بصره ويفتح له{' '}
                        <Kw step={2}>باباً من أبواب الجنة</Kw> فيحظى <Kw step={2} subtlePill>بالنعيم العظيم</Kw> ويُقال له :
                      </>
                    ),
                  }}
                />
              </div>

              <div className="border-s-[3px] border-s-[#D4B363] bg-[#0B3B2D] px-4.5 py-3 rounded-e-md">
                <BiText
                  text={Q_CONTENT[62].believerQuote}
                  role="display"
                  secondaryTone="gold"
                  primaryClassName={`font-bold text-[#FAF0CE] ${primary === 'ar' ? 'text-[19.5px]' : 'text-[13.5px] italic'}`}
                  secondaryClassName="text-[11px] mt-1"
                />
              </div>
            </div>
          </PptWipeRTL>

          {/* Disbeliever / Hypocrite Diptych Card */}
          <PptWipeRTL step={3} className="flex">
            <div className="flex-1 rounded-lg overflow-hidden bg-[#190F0D] text-[#FAF2E8] border-t-[4px] border-t-[#C68B49] p-6.5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between border-b border-[#C68B49]/28 pb-3 mb-4">
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#DEB078]">
                      {primary === 'ar' ? 'الفريق الثاني · الكافر أو المنافق' : primary === 'ml' ? 'വിഭാഗം 02 · നിഷേധി / കപടൻ' : 'Outcome B · Disbeliever / Hypocrite'}
                    </span>
                    <BiText
                      text={{ ar: 'عذاب القبر', en: 'Punishment of the Grave', ml: 'ഖബറിലെ ശിക്ഷ' }}
                      role="display"
                      inline
                      secondaryTone="ember"
                      primaryClassName={`font-bold text-[#F5DCBA] ${primary === 'ar' ? 'text-[26px]' : 'text-[19px]'}`}
                      secondaryClassName="text-[12.5px]"
                    />
                  </div>
                  <StarRosette size={28} color="#C68B49" />
                </div>

                <BiText
                  text={Q_CONTENT[62].disbelieverBody}
                  role="body"
                  divider
                  secondaryTone="ember"
                  primaryClassName={`text-[#FAF2E8] ${pBody(isMixed, primary, true)}`}
                  secondaryClassName={sBody(secondary, true)}
                  rich={{
                    ar: (
                      <>
                        وإن كان الميت <Kw step={3} tone="ember">كافراً أو منافقاً</Kw> يدهش ولا يدري ما يقول في الجواب فيعذبانه حينئذ{' '}
                        <Kw step={3} tone="ember" subtlePill>أشدَّ العذاب.</Kw> ويُكشف عن بصره فيفتح له{' '}
                        <Kw step={3} tone="ember">باب من أبواب جهنم.</Kw> وتنوع له أنواع العذاب والألم ويقولان له:
                      </>
                    ),
                  }}
                />
              </div>

              <div className="border-s-[3px] border-s-[#C68B49] bg-[#291713] px-4.5 py-3 rounded-e-md">
                <BiText
                  text={Q_CONTENT[62].disbelieverQuote}
                  role="display"
                  secondaryTone="ember"
                  primaryClassName={`font-bold text-[#F6DBB7] ${primary === 'ar' ? 'text-[19.5px]' : 'text-[13.5px] italic'}`}
                  secondaryClassName="text-[11px] mt-1"
                />
              </div>
            </div>
          </PptWipeRTL>
        </div>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 07 — Chapter II: Universality of Questioning (Q63)
   ────────────────────────────────────────────────────────────────────────── */
const CASE_ICONS = [Landmark, Compass, Waves];

export const Pro07Q63: React.FC<ProSlideProps> = ({ onGoToSlide }) => {
  const { mode } = useSlideAnimation();
  const { primary, secondary, isMixed } = useLanguage();
  const meta = PRO_META[6];

  return (
    <ProSlideCanvas
      slideNumber={7}
      surface="light"
      chapterIndex={2}
      questionBadge={meta.questionLabel}
      onGoToSlide={onGoToSlide}
    >
      <div className="flex flex-col flex-1 justify-between gap-4">
        <PptFadeIn step={1} className="space-y-3">
          <ProSectionHeader index={7} eyebrow={meta.section} title={meta.title} surface="light" />
          <ProQuestionStrip number={63} text={Q_CONTENT[63].q} surface="light" />
        </PptFadeIn>

        <PptWipeRTL step={2}>
          <div className="bg-white rounded-lg border border-[#06281F]/14 px-6 py-4 flex items-center gap-4">
            <span className="px-3 py-1 rounded bg-[#06281F] text-[#F1DFAA] font-bold text-[14px] shrink-0">
              {primary === 'ar' ? 'نعم' : primary === 'ml' ? 'അതെ' : 'Yes'}
            </span>
            <BiText
              text={Q_CONTENT[63].intro}
              role="display"
              secondaryTone="ivory"
              className="flex-1"
              primaryClassName={`font-bold text-[#06281F] ${
                primary === 'ar' ? (isMixed ? 'text-[22px]' : 'text-[26px]') : 'text-[16.5px] leading-[1.45]'
              }`}
              secondaryClassName="text-[12.5px] mt-0.5"
            />
          </div>
        </PptWipeRTL>

        {/* Crisp 3-column equality triptych */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {Q_CONTENT[63].cases.map((cs, idx) => {
            const Icon = CASE_ICONS[idx];
            return (
              <PptAppear
                key={idx}
                step={3}
                delay={mode === 'auto' ? 0.56 + idx * 0.12 : idx * 0.08}
                className="relative"
              >
                <div className="h-full bg-white rounded-lg border border-[#06281F]/14 border-b-[3px] border-b-[#B8923A] px-6 py-7 flex flex-col items-center text-center justify-center gap-3 shadow-[0_6px_22px_rgba(6,40,31,0.04)]">
                  <div className="w-12 h-12 rounded bg-[#06281F]/7 border border-[#B8923A]/38 flex items-center justify-center text-[#06281F]">
                    <Icon className="w-5.5 h-5.5 stroke-[1.65]" />
                  </div>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#876319]">
                    {cs.tag[primary]}
                  </span>
                  <BiText
                    text={cs.text}
                    role="display"
                    align="center"
                    secondaryTone="ivory"
                    primaryClassName={`font-bold text-[#06281F] ${
                      primary === 'ar' ? 'text-[23px]' : primary === 'ml' ? 'text-[14.5px]' : 'text-[18.5px]'
                    }`}
                    secondaryClassName="text-[12px] mt-0.5"
                  />
                </div>
                {idx < 2 && (
                  <span
                    aria-hidden="true"
                    className="hidden md:flex absolute top-1/2 -end-[18px] -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-[#B8923A] text-white font-bold text-[13px] items-center justify-center shadow"
                  >
                    =
                  </span>
                )}
              </PptAppear>
            );
          })}
        </div>

        <PptZoomIn step={4}>
          <div className="rounded-lg bg-[#05251C] border-s-[4px] border-s-[#D4B363] px-8 py-4.5 text-center">
            <BiText
              text={Q_CONTENT[63].closing}
              role="display"
              align="center"
              secondaryTone="gold"
              primaryClassName={`font-bold text-[#FAF0CE] ${
                primary === 'ar' ? 'text-[27px]' : primary === 'ml' ? 'text-[15.5px] leading-[1.48]' : 'text-[21px]'
              }`}
              secondaryClassName={secondary === 'ml' ? 'text-[12px] mt-1' : 'text-[13.5px] mt-1'}
            />
          </div>
        </PptZoomIn>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 08 — Chapter II: Wisdom of Veiling & Sleeper Analogy (Q64–65)
   ────────────────────────────────────────────────────────────────────────── */
export const Pro08Q64Q65: React.FC<ProSlideProps> = ({ onGoToSlide }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = PRO_META[7];

  const pairs: TriText[] = [
    { ar: 'الإيمان بالغيب  ≠  الشك والرَّيْبِ', en: 'Belief in Unseen  ≠  Doubt', ml: 'വിശ്വാസം  ≠  സംശയം' },
    { ar: 'الطيب  ≠  الخبيث', en: 'Pure  ≠  Impure', ml: 'ശുദ്ധം  ≠  അശുദ്ധം' },
    { ar: 'الجيد  ≠  الردىء', en: 'Good  ≠  Bad', ml: 'നല്ലത്  ≠  ചീത്ത' },
  ];

  return (
    <ProSlideCanvas
      slideNumber={8}
      surface="light"
      chapterIndex={2}
      questionBadge={meta.questionLabel}
      onGoToSlide={onGoToSlide}
    >
      <div className="flex flex-col flex-1 justify-between gap-3.5">
        <PptFadeIn step={1}>
          <ProSectionHeader index={8} eyebrow={meta.section} title={meta.title} surface="light" />
        </PptFadeIn>

        {/* Tier 1: Q64 Wisdom of Veiling */}
        <PptWipeRTL step={2}>
          <div className="bg-white rounded-lg border border-[#06281F]/14 border-s-[4px] border-s-[#06281F] p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#06281F] text-[#F1DFAA] text-[11px] font-bold">
                  {qTagShort(64, primary)}
                </span>
                <span className="font-bold text-[13.5px] text-[#06281F]">
                  {Q_CONTENT[64].q[primary]}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[#876319]">
                <EyeOff className="w-4 h-4" />
                <Eye className="w-4 h-4 opacity-40" />
              </div>
            </div>

            <BiText
              text={{
                ar: `${Q_CONTENT[64].part1.ar} ${Q_CONTENT[64].part2.ar}`,
                en: `${Q_CONTENT[64].part1.en} ${Q_CONTENT[64].part2.en}`,
                ml: `${Q_CONTENT[64].part1.ml} ${Q_CONTENT[64].part2.ml}`,
              }}
              role="body"
              divider
              secondaryTone="ivory"
              primaryClassName={`text-[#0D261E] ${pBody(isMixed, primary, true)}`}
              secondaryClassName={sBody(secondary, true)}
              rich={{
                ar: (
                  <>
                    إن الله يحجب أبصارهم عن ذلك <Kw tone="ivory" step={2} subtlePill>امتحاناً لهم</Kw> ليظهر من{' '}
                    <Kw tone="ivory" step={2}>يؤمن بالغيب،</Kw> ومن لا يؤمن به من ذوي الشك والرَّيْبِ، ولو رأى الناس ذلك لآمنوا كلهم، ولم يصر فرق بين الناس ولم يتميز الخبيث من الطيب والردىء من الجيد.
                  </>
                ),
              }}
            />

            <PptAppear step={3} className="grid grid-cols-3 gap-2.5">
              {pairs.map((pr, i) => (
                <div
                  key={i}
                  className="text-center py-1.5 px-2.5 rounded bg-[#F5F1E8] border border-[#B8923A]/28 text-[11.5px] font-bold text-[#06281F]"
                >
                  {pr[primary]}
                </div>
              ))}
            </PptAppear>
          </div>
        </PptWipeRTL>

        {/* Tier 2: Q65 Parallel Analogy (Sleeper ↔ Deceased) */}
        <PptWipeRTL step={4} className="flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded bg-[#B8923A] text-white text-[11px] font-bold">
              {qTagShort(65, primary)}
            </span>
            <span className="text-[12.5px] font-bold text-[#06281F]">{Q_CONTENT[65].q[primary]}</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 flex-1 items-stretch">
            <div className="bg-white rounded-lg border border-[#06281F]/14 border-t-[3px] border-t-[#B8923A] p-5 flex flex-col justify-center gap-2">
              <div className="flex items-center justify-between text-[#876319]">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em]">
                  {primary === 'ar' ? 'المثال المشاهَد · النائم' : primary === 'ml' ? 'ഉദാഹരണം · ഉറങ്ങുന്നവൻ' : 'Analogy · The Sleeper'}
                </span>
                <Moon className="w-4 h-4" />
              </div>
              <BiText
                text={Q_CONTENT[65].sleeper}
                role="body"
                divider
                secondaryTone="ivory"
                primaryClassName={`text-[#0D261E] ${pBody(isMixed, primary, true)}`}
                secondaryClassName={sBody(secondary, true)}
              />
            </div>

            <div className="bg-[#05251C] text-[#FAF6EC] rounded-lg border-t-[3px] border-t-[#D4B363] p-5 flex flex-col justify-center gap-2">
              <div className="flex items-center justify-between text-[#DFC072]">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em]">
                  {primary === 'ar' ? 'الممثَّل به · الميت في قبره' : primary === 'ml' ? 'യാഥാർത്ഥ്യം · ഖബറിലുള്ളയാൾ' : 'Parallel · The Deceased'}
                </span>
                <StarRosette size={18} color="#DFC072" filledCore />
              </div>
              <BiText
                text={Q_CONTENT[65].deceased}
                role="body"
                divider
                secondaryTone="dark"
                primaryClassName={`text-[#FAF6EC] ${pBody(isMixed, primary, true)}`}
                secondaryClassName={sBody(secondary, true)}
              />
            </div>
          </div>
        </PptWipeRTL>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 09 — Chapter III: Resurrection of Bodies (Q66) — Full-Bleed Horizon
   ────────────────────────────────────────────────────────────────────────── */
export const Pro09Q66: React.FC<ProSlideProps> = ({ onGoToSlide }) => {
  const { mode } = useSlideAnimation();
  const { primary, secondary, isMixed } = useLanguage();
  const meta = PRO_META[8];

  return (
    <ProSlideCanvas
      slideNumber={9}
      surface="dark"
      chapterIndex={3}
      questionBadge={meta.questionLabel}
      bgImage="/images/resurrection-horizon.jpg"
      bgOpacity={0.62}
      bgPosition="center 52%"
      scrimClassName="bg-gradient-to-b from-[#031611]/90 via-[#041E17]/38 to-[#02110D]/95"
      onGoToSlide={onGoToSlide}
    >
      <div className="flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-3">
          <PptFadeIn step={1}>
            <ProSectionHeader index={9} eyebrow={meta.section} title={meta.title} surface="dark" />
          </PptFadeIn>
          <PptFloatIn step={2} className="max-w-[880px]">
            <ProQuestionStrip number={66} text={Q_CONTENT[66].q} surface="dark" />
          </PptFloatIn>
        </div>

        {/* Lower glass datum block */}
        <div className="mt-auto space-y-3.5 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Q_CONTENT[66].stages.map((st, idx) => (
              <PptAppear
                key={idx}
                step={3}
                delay={mode === 'auto' ? 0.56 + idx * 0.12 : idx * 0.08}
              >
                <div className="rounded-lg bg-[#041E17]/84 backdrop-blur-md border border-[#D4B363]/42 px-4.5 py-3.5 flex items-baseline gap-3">
                  <span className="font-serif-en font-bold text-[24px] text-[#DFC072] leading-none shrink-0">
                    {formatDigits(idx + 1, primary, true)}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#EBD69C]">
                      {st.title[primary]}
                    </div>
                    <div className="text-[13px] font-medium text-[#FAF5EA] leading-snug mt-0.5">
                      {st.phrase[primary]}
                    </div>
                  </div>
                </div>
              </PptAppear>
            ))}
          </div>

          <PptWipeRTL step={4}>
            <div className="rounded-lg bg-[#041E17]/90 backdrop-blur-md border-s-[4px] border-s-[#D4B363] border border-[#D4B363]/35 px-7 py-5">
              <BiText
                text={Q_CONTENT[66].answer}
                role="body"
                divider
                secondaryTone="dark"
                primaryClassName={`text-[#FAF6EC] ${pBody(isMixed, primary)}`}
                secondaryClassName={sBody(secondary)}
                rich={{
                  ar: (
                    <>
                      <span className="font-classical font-bold text-[#EBD69C] me-1.5">ج :</span>
                      هو أن نعتقد أن الناس بعد موتهم جميعاً ينشئهم الله <Kw step={4} subtlePill>نشأة أخرى</Kw> تشاكل النشأة الأولى، فيقومون من قبورهم ويحشرون إلى محل واحد يسمى{' '}
                      <Kw step={4} subtlePill>الموقف.</Kw>
                    </>
                  ),
                }}
              />
            </div>
          </PptWipeRTL>
        </div>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 10 — Chapter III: The Day of Reckoning (Q67) — 5/7 Monolith Split
   ────────────────────────────────────────────────────────────────────────── */
export const Pro10Q67: React.FC<ProSlideProps> = ({ onGoToSlide }) => {
  const { mode } = useSlideAnimation();
  const { primary, secondary, isMixed } = useLanguage();
  const meta = PRO_META[9];

  return (
    <ProSlideCanvas
      slideNumber={10}
      surface="light"
      chapterIndex={3}
      questionBadge={meta.questionLabel}
      onGoToSlide={onGoToSlide}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 flex-1 items-stretch">
        {/* 5-col Monumental Qur'anic Evidence Monolith */}
        <PptZoomIn step={1} className="lg:col-span-5 relative rounded-lg overflow-hidden bg-[#041E17] border-t-[4px] border-t-[#D4B363] p-7 flex flex-col justify-between text-center">
          <img
            src="/images/balance-hall.jpg"
            alt="Vaulted architectural marble hall lit by a single crisp golden light ray"
            className="absolute inset-0 w-full h-full object-cover opacity-32 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#041E17]/86 via-[#05251C]/72 to-[#031611]/94 pointer-events-none" />

          <div className="relative z-10 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#DFC072]">
            {Q_CONTENT[67].surah[primary]}
          </div>

          <div className="relative z-10 my-auto py-4">
            <p
              dir="rtl"
              className="font-classical font-bold text-[29px] sm:text-[32px] leading-[1.82] text-[#FAF0CE]"
            >
              <span className="text-[#D4B363] ml-1">﴿</span>
              {Q_CONTENT[67].verseAr}
              <span className="text-[#D4B363] mr-1">﴾</span>
            </p>
            {(primary === 'en' || secondary === 'en') && (
              <p
                dir="ltr"
                className="font-serif-en italic text-[17.5px] leading-[1.48] text-[#F1E4BC] mt-4 pt-3.5 border-t border-[#D4B363]/28"
              >
                {Q_CONTENT[67].verseEn}
              </p>
            )}
            {(primary === 'ml' || secondary === 'ml') && (
              <p
                dir="ltr"
                className="font-ml-sans text-[13px] leading-[1.64] text-[#F1E4BC] mt-3 pt-3 border-t border-[#D4B363]/24"
              >
                {Q_CONTENT[67].verseMl}
              </p>
            )}
          </div>

          <div className="relative z-10 flex items-center justify-center">
            <StarRosette size={24} color="#DFC072" filledCore />
          </div>
        </PptZoomIn>

        {/* 7-col Detailed Explanation & Pillars */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <PptFadeIn step={2} className="space-y-3">
            <ProSectionHeader index={10} eyebrow={meta.section} title={meta.title} surface="light" />
            <ProQuestionStrip number={67} text={Q_CONTENT[67].q} surface="light" />
          </PptFadeIn>

          <PptWipeRTL step={3}>
            <div className="bg-white rounded-lg border border-[#06281F]/14 p-5.5">
              <BiText
                text={Q_CONTENT[67].answer}
                role="body"
                divider
                secondaryTone="ivory"
                primaryClassName={`text-[#0D261E] ${pBody(isMixed, primary, true)}`}
                secondaryClassName={sBody(secondary, true)}
                rich={{
                  ar: (
                    <>
                      <span className="font-classical font-bold text-[#876319] me-1.5">ج :</span>
                      أعتقد أن الله سبحانه وتعالى بعد أن يجمع الناس إلى المحشر{' '}
                      <Kw tone="ivory" step={3} subtlePill>يحاسب كل واحد</Kw> ويقرره على ما فعل من خير أو شر وتشهد على الجاحدين{' '}
                      <Kw tone="ivory" step={3} subtlePill>جوارحهم</Kw> وتظهر للكل فضائحهم، وتقوم عليهم الحجة، ولا يبقى لهم العذر من محجة
                    </>
                  ),
                }}
              />
            </div>
          </PptWipeRTL>

          <div className="space-y-2">
            {Q_CONTENT[67].pillars.map((pl, idx) => (
              <PptAppear key={idx} step={4} delay={mode === 'auto' ? 0.68 + idx * 0.1 : idx * 0.06}>
                <div className="flex items-center gap-3.5 px-4 py-2.5 rounded-lg bg-[#F2EEE4] border border-[#06281F]/10">
                  <span className="font-serif-en font-bold text-[15px] text-[#876319] w-6 shrink-0">
                    {formatDigits(idx + 1, primary, true)}
                  </span>
                  <span
                    dir={langDir(primary)}
                    className={`${fontFor(primary, 'ui')} text-[13px] font-semibold text-[#06281F]`}
                  >
                    {pl[primary]}
                  </span>
                </div>
              </PptAppear>
            ))}
          </div>
        </div>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 11 — Chapter III: The Scale & Records of Deeds (Q68)
   ────────────────────────────────────────────────────────────────────────── */
export const Pro11Q68: React.FC<ProSlideProps> = ({ onGoToSlide }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = PRO_META[10];

  return (
    <ProSlideCanvas
      slideNumber={11}
      surface="light"
      chapterIndex={3}
      questionBadge={meta.questionLabel}
      onGoToSlide={onGoToSlide}
    >
      <div className="flex flex-col flex-1 justify-between gap-3">
        <PptFadeIn step={1} className="space-y-2.5">
          <ProSectionHeader index={11} eyebrow={meta.section} title={meta.title} surface="light" />
          <ProQuestionStrip number={68} text={Q_CONTENT[68].q} surface="light" />
        </PptFadeIn>

        <PptWipeRTL step={2}>
          <div className="bg-white rounded-lg border border-[#06281F]/12 px-7 py-3.5 text-center">
            <BiText
              text={Q_CONTENT[68].intro}
              role="body"
              align="center"
              divider
              secondaryTone="ivory"
              primaryClassName={`text-[#0D261E] ${pBody(isMixed, primary, true)}`}
              secondaryClassName={sBody(secondary, true)}
            />
          </div>
        </PptWipeRTL>

        <PptZoomIn step={3} className="flex items-center justify-center gap-6 my-0.5">
          <span className="h-[1px] flex-1 max-w-[200px] bg-gradient-to-r from-transparent to-[#B8923A]/60" />
          <BalanceSymbol className="w-[200px] h-[66px]" />
          <span className="h-[1px] flex-1 max-w-[200px] bg-gradient-to-l from-transparent to-[#B8923A]/60" />
        </PptZoomIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PptAppear step={4}>
            <div className="h-full rounded-lg bg-[#05251C] text-[#FAF6EC] border-s-[4px] border-s-[#D4B363] p-6 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <BiText
                  text={{ ar: 'أصحاب اليمين · من رجح خيره', en: 'Right Hand · Good Outweighs', ml: 'വലതുപക്ഷം · നന്മ ഭാരം തൂങ്ങിയവർ' }}
                  role="display"
                  secondaryTone="gold"
                  primaryClassName={`font-bold text-[#FAF0CE] ${primary === 'ar' ? 'text-[23px]' : 'text-[16.5px]'}`}
                  secondaryClassName="text-[11.5px]"
                />
                <BookOpenCheck className="w-5 h-5 text-[#DFC072] shrink-0" />
              </div>
              <BiText
                text={Q_CONTENT[68].goodFull}
                role="body"
                divider
                secondaryTone="dark"
                primaryClassName={`text-[#FAF6EC] ${pBody(isMixed, primary, true)}`}
                secondaryClassName={sBody(secondary, true)}
                rich={{
                  ar: (
                    <>
                      فمن <Kw step={4}>رجح خيره على شره</Kw> أعطي كتابه{' '}
                      <Kw step={4} subtlePill>بيمينه</Kw> وفاز <Kw step={4}>فوزاً عظيماً،</Kw>
                    </>
                  ),
                }}
              />
            </div>
          </PptAppear>

          <PptAppear step={4}>
            <div className="h-full rounded-lg bg-[#190F0D] text-[#FAF2E8] border-s-[4px] border-s-[#C68B49] p-6 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <BiText
                  text={{ ar: 'أصحاب الشمال · من رجح شره', en: 'Left Hand · Evil Outweighs', ml: 'ഇടതുപക്ഷം · തിന്മ ഭാരം തൂങ്ങിയവർ' }}
                  role="display"
                  secondaryTone="ember"
                  primaryClassName={`font-bold text-[#F5DCBA] ${primary === 'ar' ? 'text-[23px]' : 'text-[16.5px]'}`}
                  secondaryClassName="text-[11.5px]"
                />
                <StarRosette size={20} color="#C68B49" />
              </div>
              <BiText
                text={Q_CONTENT[68].badFull}
                role="body"
                divider
                secondaryTone="ember"
                primaryClassName={`text-[#FAF2E8] ${pBody(isMixed, primary, true)}`}
                secondaryClassName={sBody(secondary, true)}
                rich={{
                  ar: (
                    <>
                      ومن <Kw step={4} tone="ember">رجح شره على خيره</Kw> أُعطي كتابه{' '}
                      <Kw step={4} tone="ember" subtlePill>بشماله</Kw> وخسِرَ{' '}
                      <Kw step={4} tone="ember">خسراناً مبيناً.</Kw>
                    </>
                  ),
                }}
              />
            </div>
          </PptAppear>
        </div>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 12 — Chapter IV: The Bridge (aṣ-Ṣirāṭ) (Q69) — Panorama + Cadence Grid
   ────────────────────────────────────────────────────────────────────────── */
export const Pro12Q69: React.FC<ProSlideProps> = ({ onGoToSlide }) => {
  const { mode } = useSlideAnimation();
  const { primary, isMixed } = useLanguage();
  const meta = PRO_META[11];

  const columns = [
    {
      num: 'I',
      title: Q_CONTENT[69].speeds[0].title,
      body: Q_CONTENT[69].speeds[0].text,
      meterPct: 100,
      isWarn: false,
    },
    {
      num: 'II',
      title: Q_CONTENT[69].speeds[1].title,
      body: Q_CONTENT[69].speeds[1].text,
      meterPct: 68,
      isWarn: false,
    },
    {
      num: 'III',
      title: Q_CONTENT[69].speeds[2].title,
      body: Q_CONTENT[69].speeds[2].text,
      meterPct: 36,
      isWarn: false,
    },
    {
      num: 'IV',
      title: Q_CONTENT[69].slipTitle,
      body: Q_CONTENT[69].slip,
      meterPct: 100,
      isWarn: true,
    },
  ];

  return (
    <ProSlideCanvas
      slideNumber={12}
      surface="dark"
      chapterIndex={4}
      questionBadge={meta.questionLabel}
      onGoToSlide={onGoToSlide}
    >
      <div className="flex flex-col flex-1 justify-between gap-3">
        <PptFadeIn step={1} className="space-y-2.5">
          <ProSectionHeader index={12} eyebrow={meta.section} title={meta.title} surface="dark" />
          <ProQuestionStrip number={69} text={Q_CONTENT[69].q} surface="dark" />
        </PptFadeIn>

        {/* Wide Framed Panoramic Horizon Strip with Definition Overlay */}
        <PptWipeRTL step={2}>
          <div className="relative h-[132px] rounded-lg overflow-hidden border border-[#D4B363]/45 flex items-center justify-center px-8 text-center">
            <img
              src="/images/sirat-pathway.jpg"
              alt="Symbolic illuminated narrow pathway stretching into quiet mist"
              className="absolute inset-0 w-full h-full object-cover object-[center_45%]"
            />
            <div className="absolute inset-0 bg-[#041E17]/68" />
            <div className="relative z-10 max-w-[920px]">
              <BiText
                text={{
                  ar: `${Q_CONTENT[69].def.ar} ${Q_CONTENT[69].believersLead.ar}`,
                  en: `${Q_CONTENT[69].def.en} ${Q_CONTENT[69].believersLead.en}`,
                  ml: `${Q_CONTENT[69].def.ml} ${Q_CONTENT[69].believersLead.ml}`,
                }}
                role="display"
                align="center"
                secondaryTone="gold"
                primaryClassName={`font-bold text-[#FAF5E9] ${
                  primary === 'ar' ? (isMixed ? 'text-[19px]' : 'text-[23px]') : 'text-[14.5px] leading-[1.45]'
                }`}
                secondaryClassName="text-[11.5px] mt-1"
              />
            </div>
          </div>
        </PptWipeRTL>

        {/* 4-Column Cadence Spectrum */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 flex-1">
          {columns.map((col, idx) => (
            <PptAppear
              key={col.num}
              step={3}
              delay={mode === 'auto' ? 0.56 + idx * 0.1 : idx * 0.06}
              className="flex"
            >
              <div
                className={`flex-1 rounded-lg p-4.5 border flex flex-col justify-between gap-2.5 ${
                  col.isWarn
                    ? 'bg-[#221310] border-[#C68B49]/50'
                    : 'bg-[#082E23]/88 border-[#D4B363]/32'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-serif-en font-bold text-[14px] text-[#DFC072]">
                      {col.num}
                    </span>
                    {idx === 0 && <Zap className="w-3.5 h-3.5 text-[#DFC072]" />}
                  </div>
                  <div className="h-[3px] w-full rounded-full bg-white/10 overflow-hidden mb-3">
                    <div
                      className={`h-full rounded-full ${col.isWarn ? 'bg-[#C68B49]' : 'bg-[#D4B363]'}`}
                      style={{ width: `${col.meterPct}%` }}
                    />
                  </div>
                  <BiText
                    text={col.title}
                    role="display"
                    secondaryTone={col.isWarn ? 'ember' : 'gold'}
                    primaryClassName={`font-bold ${
                      col.isWarn ? 'text-[#F5DCBA]' : 'text-[#FAF0CE]'
                    } ${primary === 'ar' ? 'text-[22px]' : 'text-[15px]'}`}
                    secondaryClassName="text-[11px]"
                  />
                </div>
                <BiText
                  text={col.body}
                  role="body"
                  secondaryTone={col.isWarn ? 'ember' : 'dark'}
                  primaryClassName={`text-[#F2ECE0] ${
                    primary === 'ar' ? (isMixed ? 'text-[15.5px]' : 'text-[18px]') : 'text-[12px] leading-[1.45]'
                  }`}
                  secondaryClassName="text-[10.4px] leading-[1.35] mt-1"
                />
              </div>
            </PptAppear>
          ))}
        </div>

        {/* Closing Maxim Strip */}
        <PptZoomIn step={4}>
          <div className="border-t border-[#D4B363]/38 pt-2.5 text-center">
            <BiText
              text={Q_CONTENT[69].maxim}
              role="display"
              align="center"
              secondaryTone="gold"
              primaryClassName={`font-bold text-[#F5E7BE] ${
                primary === 'ar' ? 'text-[21px]' : 'text-[14px] italic'
              }`}
              secondaryClassName="text-[11.5px] mt-0.5"
            />
          </div>
        </PptZoomIn>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 13 — Chapter IV: Intercession & Al-Kawthar Dossier (Q70–73) — 8/4 Grid
   ────────────────────────────────────────────────────────────────────────── */
export const Pro13Q70to73: React.FC<ProSlideProps> = ({ onGoToSlide }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = PRO_META[12];

  return (
    <ProSlideCanvas
      slideNumber={13}
      surface="light"
      chapterIndex={4}
      questionBadge={meta.questionLabel}
      onGoToSlide={onGoToSlide}
    >
      <div className="flex flex-col flex-1 gap-3.5">
        <PptFadeIn step={1}>
          <ProSectionHeader index={13} eyebrow={meta.section} title={meta.title} surface="light" />
        </PptFadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
          {/* 8-col Intercession Briefing (Q70–72) */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-3.5">
            {/* Q70 + Q71 */}
            <PptAppear step={2}>
              <div className="bg-white rounded-lg border border-[#06281F]/14 p-4.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12px] font-bold text-[#06281F]">
                    <span className="px-2 py-0.5 rounded bg-[#06281F] text-[#F1DFAA] text-[10.5px] me-2">
                      {qTagShort(70, primary)}
                    </span>
                    {Q_CONTENT[70].q[primary]}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {Q_CONTENT[70].groups.map((g, i) => (
                    <div
                      key={i}
                      className="rounded bg-[#F5F1E8] border border-[#B8923A]/35 px-3 py-2.5 text-center"
                    >
                      <span className="font-serif-en font-bold text-[12px] text-[#876319] block">
                        {formatDigits(i + 1, primary, true)}
                      </span>
                      <BiText
                        text={g}
                        role="display"
                        align="center"
                        secondaryTone="ivory"
                        primaryClassName={`font-bold text-[#06281F] ${
                          primary === 'ar' ? 'text-[18.5px]' : 'text-[12.2px]'
                        }`}
                        secondaryClassName="text-[10px]"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 px-4 py-2 rounded bg-[#05251C] text-[#FAF2D6]">
                  <span className="text-[10.5px] font-bold text-[#DFC072] shrink-0">
                    {qTagShort(71, primary)}
                  </span>
                  <BiText
                    text={Q_CONTENT[71].a}
                    role="ui"
                    inline
                    secondaryTone="gold"
                    primaryClassName="text-[13.5px] font-bold text-[#FAF0CE]"
                    secondaryClassName="text-[11.5px]"
                  />
                </div>
              </div>
            </PptAppear>

            {/* Q72 No Intercession for Disbelievers + both Qur'anic verses */}
            <PptWipeRTL step={3} className="flex-1 flex">
              <div className="flex-1 bg-white rounded-lg border border-[#06281F]/14 border-s-[4px] border-s-[#6B3325] p-4.5 flex flex-col justify-between gap-2.5">
                <div>
                  <span className="px-2 py-0.5 rounded bg-[#2A1713] text-[#F5DCBA] text-[10.5px] font-bold me-2">
                    {qTagShort(72, primary)}
                  </span>
                  <span className="text-[12.5px] font-bold text-[#2A1713]">
                    {Q_CONTENT[72].q[primary]}
                  </span>
                </div>
                <BiText
                  text={Q_CONTENT[72].a}
                  role="body"
                  secondaryTone="ivory"
                  primaryClassName={`text-[#142D24] ${pBody(isMixed, primary, true)}`}
                  secondaryClassName={sBody(secondary, true)}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <QuranVerseFrame
                    verseAr={Q_CONTENT[72].v1Ar}
                    verseEn={Q_CONTENT[72].v1En}
                    verseMl={Q_CONTENT[72].v1Ml}
                    size="sm"
                    theme="ivory"
                  />
                  <QuranVerseFrame
                    verseAr={Q_CONTENT[72].v2Ar}
                    verseEn={Q_CONTENT[72].v2En}
                    verseMl={Q_CONTENT[72].v2Ml}
                    size="sm"
                    theme="ivory"
                  />
                </div>
              </div>
            </PptWipeRTL>
          </div>

          {/* 4-col Al-Kawthar Monograph Card (Q73) */}
          <PptZoomIn step={4} className="lg:col-span-4 flex">
            <div className="flex-1 rounded-lg overflow-hidden bg-[#05251C] text-[#FAF6EC] border-t-[4px] border-t-[#D4B363] flex flex-col">
              <div className="relative h-[132px] overflow-hidden shrink-0">
                <img
                  src="/images/kawthar-paradise.jpg"
                  alt="Tranquil luminous palace garden reflecting canal"
                  className="w-full h-full object-cover object-[center_70%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05251C] via-[#05251C]/30 to-transparent" />
                <p
                  dir="rtl"
                  className="absolute bottom-2.5 inset-x-4 text-center font-classical font-bold text-[22px] text-[#FAF0CE]"
                >
                  ﴿{Q_CONTENT[73].verseAr}﴾
                </p>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between text-[#DFC072] mb-1">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.14em]">
                      {qTagShort(73, primary)}
                    </span>
                    <Droplets className="w-4 h-4" />
                  </div>
                  <BiText
                    text={Q_CONTENT[73].def}
                    role="display"
                    secondaryTone="gold"
                    primaryClassName={`font-bold text-[#FAF0CE] ${
                      primary === 'ar' ? 'text-[23px]' : 'text-[16.5px]'
                    }`}
                    secondaryClassName="text-[12px]"
                  />
                </div>

                <div className="space-y-2">
                  {Q_CONTENT[73].traits.map((tr, i) => (
                    <div
                      key={i}
                      className="rounded bg-[#0A3629] border border-[#D4B363]/28 px-3.5 py-2.5"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#DFC072] block">
                        {formatDigits(i + 1, primary)}. {tr.label[primary]}
                      </span>
                      <BiText
                        text={tr.text}
                        role="body"
                        secondaryTone="dark"
                        primaryClassName={`font-semibold text-[#FAF6EC] ${
                          primary === 'ar' ? 'text-[16.5px] leading-snug' : 'text-[12px] leading-snug'
                        }`}
                        secondaryClassName="text-[10.2px] leading-snug"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </PptZoomIn>
        </div>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 14 — Chapter V: Three Final Judgments (Q74–76) with Branch Diagram
   ────────────────────────────────────────────────────────────────────────── */
export const Pro14Q74to76: React.FC<ProSlideProps> = ({ onGoToSlide }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = PRO_META[13];

  return (
    <ProSlideCanvas
      slideNumber={14}
      surface="light"
      chapterIndex={5}
      questionBadge={meta.questionLabel}
      onGoToSlide={onGoToSlide}
    >
      <div className="flex flex-col flex-1 justify-between gap-3.5">
        <PptFadeIn step={1}>
          <ProSectionHeader index={14} eyebrow={meta.section} title={meta.title} surface="light" />
        </PptFadeIn>

        {/* Top Row: Definitive Eternal Judgments (Q74 & Q75) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <PptWipeRTL step={2}>
            <div className="h-full rounded-lg bg-[#05251C] text-[#FAF6EC] border-s-[4px] border-s-[#D4B363] p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#DFC072]">{qPrefix(74, primary)}</span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#D4B363]/20 text-[#FAF0CE]">
                  {Q_CONTENT[74].short[primary]}
                </span>
              </div>
              <BiText
                text={Q_CONTENT[74].q}
                role="display"
                secondaryTone="gold"
                primaryClassName={`font-bold text-[#FAF0CE] ${primary === 'ar' ? 'text-[19px]' : 'text-[14px]'}`}
                secondaryClassName="text-[11px]"
              />
              <BiText
                text={Q_CONTENT[74].a}
                role="body"
                divider
                secondaryTone="dark"
                primaryClassName={`text-[#F6F1E6] ${pBody(isMixed, primary, true)}`}
                secondaryClassName={sBody(secondary, true)}
              />
            </div>
          </PptWipeRTL>

          <PptWipeRTL step={2}>
            <div className="h-full rounded-lg bg-[#190F0D] text-[#FAF2E8] border-s-[4px] border-s-[#C68B49] p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#DEB078]">{qPrefix(75, primary)}</span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#C68B49]/20 text-[#F5DCBA]">
                  {Q_CONTENT[75].short[primary]}
                </span>
              </div>
              <BiText
                text={Q_CONTENT[75].q}
                role="display"
                secondaryTone="ember"
                primaryClassName={`font-bold text-[#F5DCBA] ${primary === 'ar' ? 'text-[19px]' : 'text-[14px]'}`}
                secondaryClassName="text-[11px]"
              />
              <BiText
                text={Q_CONTENT[75].a}
                role="body"
                divider
                secondaryTone="ember"
                primaryClassName={`text-[#FAF2E8] ${pBody(isMixed, primary, true)}`}
                secondaryClassName={sBody(secondary, true)}
              />
            </div>
          </PptWipeRTL>
        </div>

        {/* Bottom Panel: Q76 Disobedient Believer 2-Path Decision Flow */}
        <div className="bg-white rounded-lg border border-[#06281F]/16 border-t-[3px] border-t-[#B8923A] p-5 flex-1 flex flex-col justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-[#B8923A] text-white text-[11px] font-bold">
              {qTagShort(76, primary)}
            </span>
            <BiText
              text={Q_CONTENT[76].q}
              role="display"
              inline
              secondaryTone="ivory"
              primaryClassName={`font-bold text-[#06281F] ${primary === 'ar' ? 'text-[19px]' : 'text-[14.5px]'}`}
              secondaryClassName="text-[11.5px]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <PptAppear step={3}>
              <div className="h-full rounded bg-[#F3F7F5] border border-[#0B3D2E]/25 px-4.5 py-3 flex items-start gap-3">
                <ShieldCheck className="w-4.5 h-4.5 text-[#0B3D2E] shrink-0 mt-1" />
                <BiText
                  text={Q_CONTENT[76].branch1}
                  role="body"
                  secondaryTone="ivory"
                  primaryClassName={`text-[#082E23] font-medium ${pBody(isMixed, primary, true)}`}
                  secondaryClassName={sBody(secondary, true)}
                />
              </div>
            </PptAppear>
            <PptAppear step={3}>
              <div className="h-full rounded bg-[#FAF4F0] border border-[#7A4435]/28 px-4.5 py-3 flex items-start gap-3">
                <Sparkles className="w-4.5 h-4.5 text-[#7A4435] shrink-0 mt-1" />
                <BiText
                  text={Q_CONTENT[76].branch2}
                  role="body"
                  secondaryTone="ivory"
                  primaryClassName={`text-[#2D1814] font-medium ${pBody(isMixed, primary, true)}`}
                  secondaryClassName={sBody(secondary, true)}
                />
              </div>
            </PptAppear>
          </div>

          <PptZoomIn step={4} className="flex flex-col items-center">
            <ArrowDown className="w-4 h-4 text-[#B8923A] mb-1" />
            <div className="w-full rounded bg-[#0B3D2E] text-[#FAF0CE] px-6 py-2.5 text-center border border-[#D4B363]/55">
              <BiText
                text={Q_CONTENT[76].final}
                role="display"
                align="center"
                inline
                secondaryTone="gold"
                primaryClassName={`font-bold ${primary === 'ar' ? 'text-[21px]' : 'text-[14.5px]'}`}
                secondaryClassName="text-[12px]"
              />
            </div>
          </PptZoomIn>
        </div>
      </div>
    </ProSlideCanvas>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   PRO 15 — Chapter V: Eternal Abodes (Q77–78) & Executive Key Lesson Closing
   ────────────────────────────────────────────────────────────────────────── */
export const Pro15AbodesClosing: React.FC<ProSlideProps> = ({ onGoToSlide, onExportPptx }) => {
  const { mode } = useSlideAnimation();
  const { primary, secondary, isMixed } = useLanguage();
  const isInteractive = mode !== 'static';
  const meta = PRO_META[14];

  return (
    <ProSlideCanvas
      slideNumber={15}
      surface="dark"
      chapterIndex={5}
      questionBadge={meta.questionLabel}
      onGoToSlide={onGoToSlide}
    >
      <div className="flex flex-col flex-1 justify-between gap-4">
        <PptFadeIn step={1}>
          <ProSectionHeader index={15} eyebrow={meta.section} title={meta.title} surface="dark" />
        </PptFadeIn>

        {/* Dual Photographic Diptych: Paradise (Q77) vs Hellfire (Q78) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 items-stretch">
          <PptWipeRTL step={2} className="flex">
            <div className="flex-1 relative rounded-lg overflow-hidden border border-[#D4B363]/55 p-6.5 flex flex-col justify-between gap-3">
              <img
                src="/images/kawthar-paradise.jpg"
                alt="Serene sunlit palace courtyard reflecting garden canal"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#031812]/95 via-[#05241B]/72 to-[#041E17]/70" />
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#D4B363] text-[#041E17]">
                  {qTagShort(77, primary)} · {Q_CONTENT[77].q[primary]}
                </span>
                <Trees className="w-5 h-5 text-[#EBD69C]" />
              </div>
              <div className="relative z-10 space-y-2 mt-auto">
                <BiText
                  text={Q_CONTENT[77].name}
                  role="display"
                  inline
                  secondaryTone="gold"
                  primaryClassName={`font-bold text-gold-metallic ${
                    primary === 'ar' ? 'text-[40px] leading-tight' : 'text-[28px]'
                  }`}
                  secondaryClassName="text-[16px]"
                />
                <BiText
                  text={{
                    ar: `${Q_CONTENT[77].line1.ar} ${Q_CONTENT[77].line2.ar} ${Q_CONTENT[77].line3.ar}`,
                    en: `${Q_CONTENT[77].line1.en} ${Q_CONTENT[77].line2.en} ${Q_CONTENT[77].line3.en}`,
                    ml: `${Q_CONTENT[77].line1.ml} ${Q_CONTENT[77].line2.ml} ${Q_CONTENT[77].line3.ml}`,
                  }}
                  role="body"
                  divider
                  secondaryTone="dark"
                  primaryClassName={`text-[#FAF6EC] ${pBody(isMixed, primary, true)}`}
                  secondaryClassName={sBody(secondary, true)}
                />
              </div>
            </div>
          </PptWipeRTL>

          <PptWipeRTL step={3} className="flex">
            <div className="flex-1 relative rounded-lg overflow-hidden border border-[#C68B49]/50 p-6.5 flex flex-col justify-between gap-3">
              <img
                src="/images/jahannam-solemn.jpg"
                alt="Solemn dark basalt chasm backdrop with muted distant bronze light"
                className="absolute inset-0 w-full h-full object-cover object-[center_58%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0807]/96 via-[#170D0B]/74 to-[#120A08]/72" />
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#C68B49]/25 border border-[#C68B49]/55 text-[#F5DCBA]">
                  {qTagShort(78, primary)} · {Q_CONTENT[78].q[primary]}
                </span>
                <Flame className="w-5 h-5 text-[#DEB078]" />
              </div>
              <div className="relative z-10 space-y-2 mt-auto">
                <BiText
                  text={Q_CONTENT[78].name}
                  role="display"
                  inline
                  secondaryTone="ember"
                  primaryClassName={`font-bold text-[#F3CFA1] ${
                    primary === 'ar' ? 'text-[40px] leading-tight' : 'text-[28px]'
                  }`}
                  secondaryClassName="text-[16px]"
                />
                <BiText
                  text={{
                    ar: `${Q_CONTENT[78].line1.ar} ${Q_CONTENT[78].line2.ar}`,
                    en: `${Q_CONTENT[78].line1.en} ${Q_CONTENT[78].line2.en}`,
                    ml: `${Q_CONTENT[78].line1.ml} ${Q_CONTENT[78].line2.ml}`,
                  }}
                  role="body"
                  divider
                  secondaryTone="ember"
                  primaryClassName={`text-[#FAF2E8] ${pBody(isMixed, primary, true)}`}
                  secondaryClassName={sBody(secondary, true)}
                />
              </div>
            </div>
          </PptWipeRTL>
        </div>

        {/* Executive Key Lesson Capstone Bar */}
        <PptZoomIn step={4}>
          <div className="rounded-lg bg-[#082E23] border border-[#D4B363]/55 px-6 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#DFC072]">
                  {primary === 'ar' ? 'الدرس المستفاد · تمَّ بحمد الله تعالى' : primary === 'ml' ? 'പ്രധാന പാഠം' : 'Key Lesson · Closing'}
                </span>
              </div>
              <BiText
                text={{
                  ar: 'الإيمان باليوم الآخر يثمر الاستقامة على الصراط المستقيم، وأداء الفرائض، ومراقبة الأعمال طمعاً في رحمة الله.',
                  en: 'Belief in the Hereafter nurtures uprightness on the straight path, fulfilling obligations, and mindfulness of every deed.',
                  ml: 'അന്ത്യദിന വിശ്വാസം നേർമാർഗ്ഗത്തിലെ സ്ഥിരതയ്ക്കും കടമകൾ പാലിക്കുന്നതിനും കർമ്മങ്ങളിലെ സൂക്ഷ്മതയ്ക്കും പ്രേരണയാകുന്നു.',
                }}
                role="ui"
                secondaryTone="dark"
                primaryClassName="text-[13.5px] font-semibold text-[#FAF5EA] leading-snug"
                secondaryClassName="text-[11.2px] leading-snug mt-0.5"
              />
            </div>

            {isInteractive && (
              <div className="flex items-center gap-2.5 shrink-0">
                {onExportPptx && (
                  <button
                    type="button"
                    onClick={onExportPptx}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#D4B363] text-[#041E17] font-bold text-[12.5px] hover:bg-[#E3C67C] transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{UI_COPY.downloadPptx[primary]}</span>
                  </button>
                )}
                {onGoToSlide && mode !== 'scroll' && (
                  <button
                    type="button"
                    onClick={() => onGoToSlide(1)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[#D4B363]/50 text-[#F5E7BE] hover:bg-white/8 text-[12px] font-semibold transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{UI_COPY.restartDeck[primary]}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </PptZoomIn>
      </div>
    </ProSlideCanvas>
  );
};
