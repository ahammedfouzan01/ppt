import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  Landmark,
  Moon,
  Scale,
  Sparkles,
  Waves,
} from 'lucide-react';
import {
  QuestionBanner,
  QuranVerseFrame,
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
  ACADEMIC_BADGE,
  BOOK_TITLE,
  BOOK_TOPIC,
  FULL_META,
  Q_CONTENT,
  REF_RANGE,
} from '../data/content';
import {
  aPrefix,
  BiText,
  fontFor,
  formatDigits,
  langDir,
  UI_COPY,
  useLanguage,
  type TriText,
} from '../i18n/LanguageContext';

const TOTAL = 22;

export interface SlideActionProps {
  onGoToSlide?: (slideId: number) => void;
  onSwitchToSynclo?: (syncloSlideId: number) => void;
}

function useHeadingSize(isMixed: boolean, primary: 'ar' | 'en' | 'ml') {
  if (primary === 'ar') return isMixed ? 'text-[27px] leading-[1.28]' : 'text-[34px] leading-[1.22]';
  if (primary === 'ml') return isMixed ? 'text-[17.5px] leading-[1.4]' : 'text-[21px] leading-[1.42]';
  return isMixed ? 'text-[24px] leading-[1.18]' : 'text-[30px] leading-[1.16]';
}

function useSecHeadingSize(secondary?: 'ar' | 'en' | 'ml') {
  if (secondary === 'ml') return 'text-[13px] leading-[1.42] font-semibold mt-0.5';
  if (secondary === 'en') return 'text-[16px] leading-[1.25] italic mt-0.5';
  return 'text-[18px] leading-[1.35] mt-0.5';
}

function useBodySize(isMixed: boolean, primary: 'ar' | 'en' | 'ml', dense = false) {
  if (primary === 'ar') {
    if (dense) return isMixed ? 'text-[17.5px] leading-[1.68]' : 'text-[20.5px] leading-[1.88]';
    return isMixed ? 'text-[19.5px] leading-[1.72]' : 'text-[22.5px] leading-[1.9]';
  }
  if (primary === 'ml') {
    if (dense) return isMixed ? 'text-[12px] leading-[1.52]' : 'text-[13.8px] leading-[1.62]';
    return isMixed ? 'text-[12.8px] leading-[1.56]' : 'text-[15px] leading-[1.68]';
  }
  if (dense) return isMixed ? 'text-[13.5px] leading-[1.44]' : 'text-[15.5px] leading-[1.52]';
  return isMixed ? 'text-[14.8px] leading-[1.46]' : 'text-[17.5px] leading-[1.58]';
}

function useSecBodySize(secondary?: 'ar' | 'en' | 'ml', dense = false) {
  if (secondary === 'ml') {
    return dense ? 'text-[11.2px] leading-[1.48]' : 'text-[12px] leading-[1.54]';
  }
  if (secondary === 'en') {
    return dense ? 'text-[12.6px] leading-[1.4]' : 'text-[13.8px] leading-[1.45]';
  }
  return dense ? 'text-[15px] leading-[1.6]' : 'text-[16.5px] leading-[1.65]';
}

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 1 — Opening Title Slide (Full 22-Slide Academic Model)
   ────────────────────────────────────────────────────────────────────────── */
export const Slide01Cover: React.FC<SlideActionProps> = ({ onGoToSlide, onSwitchToSynclo }) => {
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
      bgOpacity={0.5}
      scrimClassName="bg-gradient-to-l from-[#03140F]/92 via-[#052119]/78 to-[#03140F]/86"
      hideChrome
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <StarRosette
          size={580}
          color="#C8A24A"
          strokeWidth={0.45}
          className="opacity-[0.11] animate-slow-orbit"
        />
        <StarRosette
          size={430}
          color="#EBD69C"
          strokeWidth={0.4}
          className="absolute opacity-[0.09] animate-slow-orbit-reverse"
        />
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center my-auto">
        <div className="relative w-full max-w-[940px] px-8 sm:px-14 py-9 sm:py-11 rounded-2xl border border-[#C8A24A]/38 bg-[#041913]/56 backdrop-blur-[3px] shadow-[0_28px_72px_rgba(0,0,0,0.48)]">
          <div className="absolute inset-[8px] rounded-xl border border-[#C8A24A]/18 pointer-events-none" />

          <PptFadeIn step={1} className="flex flex-col items-center">
            <StarRosette size={56} color="#DEC072" strokeWidth={1.3} filledCore className="mb-3" />
            <span className="font-sans-ar text-[12.5px] font-semibold tracking-wider text-[#EBD69C]/92 mb-2.5 px-5 py-1 rounded-full border border-[#C8A24A]/40 bg-[#C8A24A]/12">
              <BiText text={ACADEMIC_BADGE} role="ui" align="center" inline secondaryTone="gold" />
            </span>
            <BiText
              text={BOOK_TITLE}
              role="display"
              align="center"
              secondaryTone="dark"
              primaryClassName={`font-bold text-[#FAF5E9] mt-1 ${
                primary === 'ar'
                  ? 'text-[31px] leading-[1.42]'
                  : primary === 'ml'
                    ? 'text-[19px] leading-[1.48]'
                    : 'text-[27px] leading-[1.25]'
              }`}
              secondaryClassName={
                secondary === 'ml' ? 'text-[14.5px] font-semibold mt-1' : 'text-[18px] italic mt-1'
              }
            />
          </PptFadeIn>

          <PptFloatIn step={2} distance={24} className="my-4">
            <BiText
              text={BOOK_TOPIC}
              role="display"
              align="center"
              secondaryTone="gold"
              primaryClassName={`font-bold text-gold-metallic pb-1 ${
                primary === 'ar'
                  ? isMixed
                    ? 'text-[68px] leading-[1.12]'
                    : 'text-[82px] leading-[1.1]'
                  : primary === 'ml'
                    ? isMixed
                      ? 'text-[42px] leading-[1.25]'
                      : 'text-[52px] leading-[1.25]'
                    : isMixed
                      ? 'text-[58px] leading-[1.08]'
                      : 'text-[70px] leading-[1.08]'
              }`}
              secondaryClassName={
                secondary === 'ml'
                  ? 'text-[24px] font-bold mt-1 text-[#EBD69C]'
                  : 'text-[28px] italic tracking-[0.14em] mt-1 text-[#EBD69C]/88'
              }
            />
            {!isMixed && primary === 'ar' && (
              <span className="font-serif-en italic text-[22px] tracking-[0.2em] text-[#EBD69C]/80 block">
                The Hereafter · അന്ത്യദിനം
              </span>
            )}
          </PptFloatIn>

          <PptWipeRTL step={3} className="flex justify-center my-3.5">
            <SectionDivider color="#D8B45E" width="w-[380px]" />
          </PptWipeRTL>

          <PptAppear step={4} className="flex flex-col items-center gap-4 mt-2">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-[#C8A24A]/48 bg-[#082E23]/85 text-[#F6E9C3] shadow-md">
              <BiText
                text={REF_RANGE}
                role="ui"
                align="center"
                inline
                secondaryTone="gold"
                primaryClassName="font-bold text-[17px] text-[#F1DFAA]"
                secondaryClassName="text-[13.5px]"
              />
            </div>

            {isInteractive && (
              <div className="flex flex-wrap items-center justify-center gap-3">
                {onGoToSlide && mode !== 'scroll' && (
                  <button
                    type="button"
                    onClick={() => onGoToSlide(2)}
                    className={`group inline-flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-l from-[#C8A24A] via-[#DFC072] to-[#A9832F] text-[#041913] ${fontFor(
                      primary,
                      'ui'
                    )} font-bold text-[14px] shadow-[0_8px_24px_rgba(200,162,74,0.34)] hover:brightness-110 transition cursor-pointer`}
                  >
                    <span>{UI_COPY.startDeck[primary]}</span>
                    <ForwardIcon className="w-4 h-4" />
                  </button>
                )}
                {onSwitchToSynclo && (
                  <button
                    type="button"
                    onClick={() => onSwitchToSynclo(1)}
                    className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full border border-[#C8A24A]/48 bg-[#082E23]/78 text-[#F2E0A6] hover:bg-[#0D4333] text-[12.5px] font-semibold transition cursor-pointer"
                  >
                    {UI_COPY.switchToSynclo10[primary]}
                  </button>
                )}
              </div>
            )}
          </PptAppear>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 2 — Introduction & Interactive Structural Roadmap
   ────────────────────────────────────────────────────────────────────────── */
const ROADMAP_ITEMS: { num: number; title: TriText; q: TriText; target: number }[] = [
  { num: 1, title: { ar: 'معنى اليوم الآخر والإيمان به', en: 'Meaning & Belief in the Last Day', ml: 'അന്ത്യദിനത്തിന്റെ അർത്ഥവും വിശ്വാസവും' }, q: { ar: 'س ٦٠ – ٦١', en: 'Q60–61', ml: 'ചോ 60–61' }, target: 3 },
  { num: 2, title: { ar: 'سؤال القبر', en: 'Questioning in the Grave', ml: 'ഖബറിലെ ചോദ്യം' }, q: { ar: 'س ٦٢ (١/٢)', en: 'Q62 (1/2)', ml: 'ചോ 62 (1/2)' }, target: 5 },
  { num: 3, title: { ar: 'نعيم القبر وعذابه', en: 'Blessings & Punishment of Grave', ml: 'ഖബറിലെ സുഖവും ശിക്ഷയും' }, q: { ar: 'س ٦٢ (٢/٢)', en: 'Q62 (2/2)', ml: 'ചോ 62 (2/2)' }, target: 6 },
  { num: 4, title: { ar: 'عموم السؤال وحجب الغيب ومثاله', en: 'Scope, Wisdom & Analogy', ml: 'വ്യാപ്തി, യുക്തി, ഉദാഹരണം' }, q: { ar: 'س ٦٣ – ٦٥', en: 'Q63–65', ml: 'ചോ 63–65' }, target: 7 },
  { num: 5, title: { ar: 'حشر الأجساد', en: 'Resurrection of Bodies', ml: 'ശരീരങ്ങളുടെ പുനരുത്ഥാനം' }, q: { ar: 'س ٦٦', en: 'Q66', ml: 'ചോ 66' }, target: 10 },
  { num: 6, title: { ar: 'الحساب وشهادة الجوارح', en: 'The Day of Reckoning', ml: 'വിചാരണ ദിനം (ഹിസാബ്)' }, q: { ar: 'س ٦٧', en: 'Q67', ml: 'ചോ 67' }, target: 11 },
  { num: 7, title: { ar: 'الميزان وإعطاء الكتب', en: 'The Scale & Records of Deeds', ml: 'തുലാസും കർമ്മരേഖയും' }, q: { ar: 'س ٦٨', en: 'Q68', ml: 'ചോ 68' }, target: 12 },
  { num: 8, title: { ar: 'الصراط وأحوال العبور', en: 'The Bridge (aṣ-Ṣirāṭ)', ml: 'സ്വിറാത്വ് പാലം' }, q: { ar: 'س ٦٩', en: 'Q69', ml: 'ചോ 69' }, target: 13 },
  { num: 9, title: { ar: 'الشفاعة وأحكامها', en: 'Intercession & Its Rulings', ml: 'ശഫാഅത്തും വിധികളും' }, q: { ar: 'س ٧٠ – ٧٢', en: 'Q70–72', ml: 'ചോ 70–72' }, target: 14 },
  { num: 10, title: { ar: 'الكوثر والمآل: الجنة وجهنم', en: 'Al-Kawthar, Paradise & Hellfire', ml: 'കൗസർ, സ്വർഗ്ഗം, നരകം' }, q: { ar: 'س ٧٣ – ٧٨', en: 'Q73–78', ml: 'ചോ 73–78' }, target: 16 },
];

export const Slide02Intro: React.FC<SlideActionProps> = ({ onGoToSlide }) => {
  const { mode } = useSlideAnimation();
  const { dir, primary, secondary, isMixed } = useLanguage();
  const isInteractive = mode !== 'static';
  const StepChevron = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const meta = FULL_META[1];

  const renderCol = (items: typeof ROADMAP_ITEMS, step: number) => (
    <div className="flex flex-col gap-2.5">
      {items.map((item, idx) => (
        <PptAppear key={item.num} step={step} delay={mode === 'auto' ? 0.45 + idx * 0.08 : idx * 0.05}>
          <button
            type="button"
            disabled={!isInteractive}
            onClick={() => onGoToSlide?.(item.target)}
            className="w-full ivory-card rounded-xl px-4 py-2.5 flex items-center gap-3.5 group transition hover:border-[#A9832F] hover:-translate-y-0.5 cursor-pointer disabled:cursor-default"
          >
            <div className="w-9 h-9 shrink-0 rounded-lg bg-gradient-to-br from-[#0B3D2E] to-[#06241B] border border-[#C8A24A]/65 flex items-center justify-center font-bold text-[17px] text-[#F1DFAA]">
              {formatDigits(item.num, primary)}
            </div>
            <div className="flex-1 min-w-0">
              <BiText
                text={item.title}
                role="display"
                secondaryTone="ivory"
                primaryClassName={`font-bold text-[#082E23] group-hover:text-[#73510D] transition-colors ${
                  primary === 'ar' ? 'text-[18.5px] leading-snug' : primary === 'ml' ? 'text-[13px] leading-snug' : 'text-[16.5px] leading-snug'
                }`}
                secondaryClassName="text-[11px] leading-snug"
              />
            </div>
            <div className="shrink-0 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C8A24A]/14 border border-[#A9832F]/35 text-[#6D4D0E] text-[11.5px] font-semibold">
              <span>{item.q[primary]}</span>
              {isInteractive && <StepChevron className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />}
            </div>
          </button>
        </PptAppear>
      ))}
    </div>
  );

  return (
    <SlideFrame slideNumber={2} totalSlides={TOTAL} theme="ivory" section={meta.section} questionBadge={REF_RANGE}>
      <PptFadeIn step={1} className="flex items-end justify-between gap-4 mb-3">
        <div className="min-w-0">
          <BiText
            text={{
              ar: 'مقدمة في اليوم الآخر ومحاور الدرس',
              en: 'Introduction & Complete Lesson Roadmap',
              ml: 'അന്ത്യദിനം — ആമുഖവും പാഠഭാഗ രൂപരേഖയും',
            }}
            role="display"
            secondaryTone="ivory"
            primaryClassName={`font-bold text-[#082E23] ${useHeadingSize(isMixed, primary)}`}
            secondaryClassName={useSecHeadingSize(secondary)}
          />
        </div>
        <div className="shrink-0 px-4 py-1.5 rounded-lg bg-[#082E23] text-[#F4E6BE] border border-[#C8A24A]/55 text-center">
          <div className="font-bold text-[18px] leading-none">
            {primary === 'ar' ? '١٩ سؤالاً' : primary === 'ml' ? '19 ചോദ്യം' : '19 Q&As'}
          </div>
          <div className="text-[10.5px] text-[#E8DEC8]/75 mt-1">{REF_RANGE[primary]}</div>
        </div>
      </PptFadeIn>

      <PptWipeRTL step={2} className="mb-4">
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-lg bg-[#0B3D2E]/8 border-s-[3px] border-s-[#A9832F] text-[#0B3D2E]">
          <Sparkles className="w-4 h-4 text-[#8A6418] shrink-0" />
          <BiText
            text={{
              ar: 'يعرض هذا القسم كل سؤال وجواب من ٦٠ إلى ٧٨ بلفظه الأصلي وضبطه وآياته الكريمة.',
              en: 'Every question from 60 to 78 is presented verbatim with its complete ruling and Qur’anic evidence.',
              ml: 'ചോദ്യം 60 മുതൽ 78 വരെയുള്ള എല്ലാ ചോദ്യോത്തരങ്ങളും ആയത്തുകളും പൂർണ്ണമായി ഈ വിഭാഗത്തിൽ ഉൾക്കൊള്ളിച്ചിരിക്കുന്നു.',
            }}
            role="ui"
            inline
            secondaryTone="ivory"
            primaryClassName="text-[13px] font-medium"
            secondaryClassName="text-[11.5px]"
          />
        </div>
      </PptWipeRTL>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-5 gap-y-2.5 flex-1 content-start">
        {renderCol(ROADMAP_ITEMS.slice(0, 5), 3)}
        {renderCol(ROADMAP_ITEMS.slice(5, 10), 4)}
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 3 — Question 60: Meaning & Belief in the Hereafter
   ────────────────────────────────────────────────────────────────────────── */
export const Slide03Q60: React.FC = () => {
  const { dir, primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[2];

  return (
    <SlideFrame
      slideNumber={3}
      totalSlides={TOTAL}
      theme="emerald"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/mosque-dusk.jpg"
      bgOpacity={0.22}
      scrimClassName={
        dir === 'rtl'
          ? 'bg-gradient-to-l from-[#041913]/96 via-[#06241B]/88 to-[#041913]/72'
          : 'bg-gradient-to-r from-[#041913]/96 via-[#06241B]/88 to-[#041913]/72'
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-stretch">
        <div className="lg:col-span-8 flex flex-col justify-center gap-3.5">
          <PptFadeIn step={1}>
            <BiText
              text={meta.title}
              role="display"
              secondaryTone="gold"
              primaryClassName={`font-bold text-gold-metallic ${useHeadingSize(isMixed, primary)}`}
              secondaryClassName={useSecHeadingSize(secondary)}
            />
          </PptFadeIn>

          <PptFloatIn step={2}>
            <QuestionBanner number={60} text={Q_CONTENT[60].q} compact />
          </PptFloatIn>

          <PptWipeRTL step={3}>
            <div className="emerald-glass-card rounded-xl p-5 relative overflow-hidden">
              <div className="absolute top-0 start-0 w-1 h-full bg-gradient-to-b from-[#EBD69C] to-[#A9832F]" />
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 rounded bg-[#C8A24A]/20 border border-[#C8A24A]/55 text-[#F1DFAA] font-bold text-[13px] flex items-center justify-center">
                  {formatDigits(1, primary)}
                </span>
                <BiText
                  text={{
                    ar: 'ج : أولاً — تعريف اليوم الآخر',
                    en: 'A: First — Definition of the Last Day',
                    ml: 'ഉ: ഒന്ന് — അന്ത്യദിനത്തിന്റെ നിർവചനം',
                  }}
                  role="ui"
                  inline
                  secondaryTone="gold"
                  primaryClassName="font-bold text-[13.5px] text-[#EBD69C]"
                  secondaryClassName="text-[11.5px]"
                />
              </div>
              <BiText
                text={Q_CONTENT[60].part1}
                role="body"
                divider
                secondaryTone="dark"
                primaryClassName={`text-[#FAF5EA] ${useBodySize(isMixed, primary, true)}`}
                secondaryClassName={useSecBodySize(secondary, true)}
                rich={{
                  ar: (
                    <>
                      أما اليوم الآخر فهو <Kw step={3} subtlePill>يوم عظيم الأهوال،</Kw> تشيب فيه الأطفال. تقوم الناس فيه من قبورهم، ويحشرون إلى{' '}
                      <Kw step={3}>صعيدٍ واحدٍ للحساب،</Kw> ثم يؤول أمرهم إلى{' '}
                      <Kw step={3} subtlePill>النعيم أو العذاب.</Kw>
                    </>
                  ),
                }}
              />
            </div>
          </PptWipeRTL>

          <PptWipeRTL step={4}>
            <div className="emerald-glass-card rounded-xl p-5 relative overflow-hidden">
              <div className="absolute top-0 start-0 w-1 h-full bg-gradient-to-b from-[#DEC072] to-[#876319]" />
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 rounded bg-[#C8A24A]/20 border border-[#C8A24A]/55 text-[#F1DFAA] font-bold text-[13px] flex items-center justify-center">
                  {formatDigits(2, primary)}
                </span>
                <BiText
                  text={{
                    ar: 'ثانياً — معنى الإيمان به',
                    en: 'Second — Meaning of Believing in It',
                    ml: 'രണ്ട് — വിശ്വാസത്തിന്റെ അർത്ഥം',
                  }}
                  role="ui"
                  inline
                  secondaryTone="gold"
                  primaryClassName="font-bold text-[13.5px] text-[#EBD69C]"
                  secondaryClassName="text-[11.5px]"
                />
              </div>
              <BiText
                text={Q_CONTENT[60].part2}
                role="body"
                divider
                secondaryTone="dark"
                primaryClassName={`text-[#FAF5EA] ${useBodySize(isMixed, primary, true)}`}
                secondaryClassName={useSecBodySize(secondary, true)}
                rich={{
                  ar: (
                    <>
                      وأما الإيمان به فهو <Kw step={4} subtlePill>التصديق</Kw> بأنه لا بُدَّ أن يأتي وأن يظهر فيه جميع ما وَرَدَ في{' '}
                      <Kw step={4}>القرآن والحديث</Kw> في شأنه.
                    </>
                  ),
                }}
              />
            </div>
          </PptWipeRTL>
        </div>

        <div className="hidden lg:flex lg:col-span-4 flex-col justify-center">
          <PptZoomIn step={2} className="relative h-[510px] rounded-t-[190px] rounded-b-2xl overflow-hidden border-2 border-[#C8A24A]/55 shadow-[0_24px_54px_rgba(0,0,0,0.46)]">
            <img
              src="/images/mosque-dusk.jpg"
              alt="Mosque silhouette at emerald dusk"
              className="w-full h-full object-cover object-[66%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#03140F] via-[#03140F]/22 to-[#03140F]/28" />
            <div className="absolute inset-[10px] rounded-t-[180px] rounded-b-xl border border-[#EBD69C]/30 pointer-events-none" />
            <div className="absolute bottom-6 inset-x-5 text-center">
              <SectionDivider color="#EBD69C" width="w-36" className="mx-auto mb-2.5" />
              <BiText
                text={{
                  ar: 'الركن الأساس',
                  en: 'Core Foundation',
                  ml: 'അടിസ്ഥാന തത്വം',
                }}
                role="display"
                align="center"
                secondaryTone="gold"
                primaryClassName="font-bold text-[22px] text-[#F5E7BE]"
                secondaryClassName="text-[13px]"
              />
            </div>
          </PptZoomIn>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 4 — Question 61: Complete Sequence of Beliefs
   ────────────────────────────────────────────────────────────────────────── */
export const Slide04Q61: React.FC = () => {
  const { mode } = useSlideAnimation();
  const { dir, primary, secondary, isMixed } = useLanguage();
  const StepChevron = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const meta = FULL_META[3];

  const renderRow = (items: readonly { label: TriText; text: TriText }[], startIdx: number, step: number, borderCls: string, badgeCls: string) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3 relative">
      {items.map((item, idx) => {
        const n = startIdx + idx + 1;
        return (
          <PptAppear key={n} step={step} delay={mode === 'auto' ? 0.5 + idx * 0.1 : idx * 0.06} className="relative">
            <div className={`ivory-card rounded-xl p-4 h-full flex flex-col justify-between gap-2 border-t-[3.5px] ${borderCls}`}>
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-semibold text-[#7A5610]">{item.label[primary]}</span>
                <span className={`w-7 h-7 rounded-full font-bold text-[15px] flex items-center justify-center ${badgeCls}`}>
                  {formatDigits(n, primary)}
                </span>
              </div>
              <BiText
                text={item.text}
                role="body"
                secondaryTone="ivory"
                primaryClassName={`font-medium text-[#0E2920] ${
                  primary === 'ar'
                    ? isMixed
                      ? 'text-[17.5px] leading-[1.45]'
                      : 'text-[20.5px] leading-[1.58]'
                    : primary === 'ml'
                      ? isMixed
                        ? 'text-[11.8px] leading-[1.45]'
                        : 'text-[13.5px] leading-[1.52]'
                      : isMixed
                        ? 'text-[13.2px] leading-[1.35]'
                        : 'text-[15.5px] leading-[1.42]'
                }`}
                secondaryClassName="text-[11px] leading-[1.38] mt-1"
              />
            </div>
            {idx < 2 && (
              <div className="hidden md:flex absolute top-1/2 -end-[14px] -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-[#C8A24A] text-[#041913] items-center justify-center shadow">
                <StepChevron className="w-3.5 h-3.5 stroke-[2.5]" />
              </div>
            )}
          </PptAppear>
        );
      })}
    </div>
  );

  return (
    <SlideFrame slideNumber={4} totalSlides={TOTAL} theme="ivory" section={meta.section} questionBadge={meta.questionLabel}>
      <PptFadeIn step={1} className="mb-2.5">
        <BiText
          text={meta.title}
          role="display"
          secondaryTone="ivory"
          primaryClassName={`font-bold text-[#082E23] ${useHeadingSize(isMixed, primary)}`}
          secondaryClassName={useSecHeadingSize(secondary)}
        />
      </PptFadeIn>

      <PptFloatIn step={2} className="mb-3.5">
        <QuestionBanner theme="ivory" number={61} text={Q_CONTENT[61].q} compact />
      </PptFloatIn>

      {renderRow(Q_CONTENT[61].steps.slice(0, 3), 0, 3, 'border-t-[#0B3D2E]', 'bg-[#082E23] text-[#F1DFAA] border border-[#C8A24A]/65')}
      {renderRow(Q_CONTENT[61].steps.slice(3, 6), 3, 4, 'border-t-[#A9832F]', 'bg-[#8A6418] text-[#FCF9F3] border border-[#EBD69C]/75')}

      <PptWipeRTL step={5}>
        <div className="rounded-xl px-6 py-4 bg-gradient-to-r from-[#082E23] via-[#0B3D2E] to-[#1D120F] border border-[#C8A24A]/65 shadow-[0_14px_34px_rgba(8,46,35,0.2)] flex items-center gap-4">
          <span className="w-10 h-10 shrink-0 rounded-full bg-[#C8A24A] text-[#041913] font-bold text-[20px] flex items-center justify-center shadow-md">
            {formatDigits(7, primary)}
          </span>
          <div className="flex-1">
            <div className="text-[11.5px] font-semibold text-[#EBD69C] mb-0.5">
              {Q_CONTENT[61].finalStage.label[primary]}
            </div>
            <BiText
              text={Q_CONTENT[61].finalStage.text}
              role="body"
              secondaryTone="dark"
              primaryClassName={`text-[#FCF9F3] ${
                primary === 'ar'
                  ? isMixed
                    ? 'text-[19px] leading-[1.52]'
                    : 'text-[22.5px] leading-[1.62]'
                  : primary === 'ml'
                    ? 'text-[13px] leading-[1.52]'
                    : 'text-[16px] leading-[1.42]'
              }`}
              secondaryClassName="text-[12px] leading-[1.42] mt-1"
              rich={{
                ar: (
                  <>
                    ثم بدخول المؤمنين <Kw step={5} subtlePill>الجنة دار النعيم.</Kw> ودخول الكافرين{' '}
                    <Kw step={5} tone="ember" subtlePill>جهنم دار العذاب الأليم.</Kw>
                  </>
                ),
              }}
            />
          </div>
        </div>
      </PptWipeRTL>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 5 — Question 62 (Part 1 of 2): Questioning in the Grave
   ────────────────────────────────────────────────────────────────────────── */
export const Slide05Q62Part1: React.FC<SlideActionProps> = ({ onGoToSlide }) => {
  const { mode } = useSlideAnimation();
  const { dir, primary, secondary, isMixed } = useLanguage();
  const isInteractive = mode !== 'static';
  const ForwardIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const meta = FULL_META[4];

  return (
    <SlideFrame
      slideNumber={5}
      totalSlides={TOTAL}
      theme="emerald"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/lantern-grave.jpg"
      bgOpacity={0.22}
      scrimClassName={
        dir === 'rtl'
          ? 'bg-gradient-to-l from-[#03140F]/96 via-[#052017]/90 to-[#03140F]/72'
          : 'bg-gradient-to-r from-[#03140F]/96 via-[#052017]/90 to-[#03140F]/72'
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-stretch">
        <div className="lg:col-span-8 flex flex-col justify-between gap-3">
          <PptFadeIn step={1}>
            <BiText
              text={meta.title}
              role="display"
              secondaryTone="gold"
              primaryClassName={`font-bold text-gold-metallic ${useHeadingSize(isMixed, primary)}`}
              secondaryClassName={useSecHeadingSize(secondary)}
            />
          </PptFadeIn>

          <PptFloatIn step={2}>
            <QuestionBanner
              number={62}
              text={Q_CONTENT[62].q}
              compact
              suffixLabel={{ ar: 'الجزء ١ / ٢', en: 'Part 1 / 2', ml: 'ഭാഗം 1 / 2' }}
            />
          </PptFloatIn>

          <PptWipeRTL step={3}>
            <div className="emerald-glass-card rounded-xl px-5 py-3.5 border-s-[3.5px] border-s-[#DEC072]">
              <div className="text-[12px] font-semibold text-[#EBD69C] mb-1">
                {aPrefix(primary)}{' '}
                {primary === 'ar'
                  ? 'أولاً — عودة الروح إلى الجسد'
                  : primary === 'ml'
                    ? 'ഒന്ന് — ആത്മാവിന്റെ മടക്കം'
                    : 'First — Return of the Soul'}
              </div>
              <BiText
                text={Q_CONTENT[62].soulReturn}
                role="body"
                divider
                secondaryTone="dark"
                primaryClassName={`text-[#FAF5EA] ${useBodySize(isMixed, primary, true)}`}
                secondaryClassName={useSecBodySize(secondary, true)}
                rich={{
                  ar: (
                    <>
                      أعتقد أن الميت إذا وضع في قبره{' '}
                      <Kw step={3} subtlePill>تُعَادُ رُوحُه إلى جسده</Kw> بقدرِ ما{' '}
                      <Kw step={3}>يَفْهمُ الخطاب، ويرد الجواب</Kw>
                    </>
                  ),
                }}
              />
            </div>
          </PptWipeRTL>

          <div className="emerald-glass-card rounded-xl px-5 py-3.5 border-s-[3.5px] border-s-[#B58D36]">
            <PptAppear step={4} className="mb-2.5">
              <BiText
                text={Q_CONTENT[62].angelsIntro}
                role="body"
                inline
                secondaryTone="dark"
                primaryClassName="text-[#FAF5EA] font-semibold text-[16.5px]"
                secondaryClassName="text-[12.5px]"
              />
            </PptAppear>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {Q_CONTENT[62].topics.map((topic, idx) => (
                <PptAppear key={idx} step={4} delay={mode === 'auto' ? 0.72 + idx * 0.1 : idx * 0.06}>
                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#041913]/80 border border-[#C8A24A]/38">
                    <span className="w-6 h-6 shrink-0 rounded bg-gradient-to-br from-[#DFC072] to-[#9E7726] text-[#041913] font-bold text-[14px] flex items-center justify-center">
                      {formatDigits(idx + 1, primary)}
                    </span>
                    <BiText
                      text={topic}
                      role="body"
                      secondaryTone="dark"
                      primaryClassName={`font-semibold text-[#F8F1E2] ${
                        primary === 'ar' ? 'text-[17px] leading-snug' : 'text-[13px] leading-snug'
                      }`}
                      secondaryClassName="text-[11px] leading-snug"
                    />
                  </div>
                </PptAppear>
              ))}
            </div>
          </div>

          <PptFadeIn step={5}>
            <button
              type="button"
              disabled={!isInteractive || mode === 'scroll'}
              onClick={() => onGoToSlide?.(6)}
              className="w-full flex items-center justify-between px-4 py-2 rounded-lg bg-[#C8A24A]/14 border border-[#C8A24A]/42 text-[#F3E2AE] hover:bg-[#C8A24A]/22 transition cursor-pointer disabled:cursor-default text-[12.5px] font-semibold"
            >
              <span>
                {primary === 'ar'
                  ? 'يُتبع نص الجواب في الشريحة التالية: نعيم القبر وعذابه'
                  : primary === 'ml'
                    ? 'തുടർച്ച അടുത്ത സ്ലൈഡിൽ: ഖബറിലെ സുഖാനുഗ്രഹവും ശിക്ഷയും'
                    : 'Continued on next slide: Blessings & Punishment of the Grave'}
              </span>
              <ForwardIcon className="w-4 h-4 shrink-0" />
            </button>
          </PptFadeIn>
        </div>

        <div className="hidden lg:flex lg:col-span-4 items-center">
          <PptZoomIn step={2} className="relative w-full h-[510px] rounded-2xl overflow-hidden border border-[#C8A24A]/50 shadow-[0_24px_56px_rgba(0,0,0,0.52)]">
            <img
              src="/images/lantern-grave.jpg"
              alt="Glowing pierced brass Islamic hanging lantern"
              className="w-full h-full object-cover object-[30%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#03140F]/92 via-transparent to-[#03140F]/35" />
            <div className="absolute inset-[10px] rounded-xl border border-[#C8A24A]/25 pointer-events-none" />
          </PptZoomIn>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 6 — Question 62 (Part 2 of 2): Blessings & Punishment of the Grave
   ────────────────────────────────────────────────────────────────────────── */
export const Slide06Q62Part2: React.FC = () => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[5];

  return (
    <SlideFrame
      slideNumber={6}
      totalSlides={TOTAL}
      theme="emerald"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/lantern-grave.jpg"
      bgOpacity={0.14}
      scrimClassName="bg-gradient-to-l from-[#05241A]/94 via-[#061D17]/94 to-[#1B0F0C]/95"
    >
      <div className="flex flex-col flex-1 gap-3">
        <PptFadeIn step={1}>
          <BiText
            text={meta.title}
            role="display"
            secondaryTone="gold"
            primaryClassName={`font-bold text-gold-metallic ${useHeadingSize(isMixed, primary)}`}
            secondaryClassName={useSecHeadingSize(secondary)}
          />
        </PptFadeIn>

        <PptFloatIn step={2}>
          <QuestionBanner
            number={62}
            text={Q_CONTENT[62].q}
            compact
            suffixLabel={{ ar: 'تتمة · ٢ / ٢', en: 'Cont. · 2 / 2', ml: 'തുടർച്ച · 2 / 2' }}
          />
        </PptFloatIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 flex-1 items-stretch">
          <PptWipeRTL step={3} className="flex">
            <div className="flex-1 rounded-2xl overflow-hidden border border-[#C8A24A]/58 bg-gradient-to-b from-[#0D4635]/92 via-[#082E23]/94 to-[#051F17]/96 shadow-[0_20px_48px_rgba(0,0,0,0.38)] flex flex-col">
              <div className="px-5 py-2.5 bg-gradient-to-l from-[#C8A24A]/24 to-[#0B3D2E]/40 border-b border-[#C8A24A]/42 flex items-center justify-between">
                <BiText
                  text={{ ar: 'نعيم القبر · المؤمن', en: 'Bliss of the Grave · Believer', ml: 'ഖബറിലെ സുഖാനുഗ്രഹം · വിശ്വാസി' }}
                  role="display"
                  inline
                  secondaryTone="gold"
                  primaryClassName={`font-bold text-[#F5E7BE] ${
                    primary === 'ar' ? 'text-[22px]' : 'text-[16px]'
                  }`}
                  secondaryClassName="text-[12px]"
                />
                <StarRosette size={28} color="#EBD69C" filledCore />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <BiText
                  text={Q_CONTENT[62].believerBody}
                  role="body"
                  divider
                  secondaryTone="dark"
                  primaryClassName={`text-[#FAF6EC] ${useBodySize(isMixed, primary, true)}`}
                  secondaryClassName={useSecBodySize(secondary, true)}
                  rich={{
                    ar: (
                      <>
                        فإن كان الميت من الذين <Kw step={3}>آمنوا وعملوا الصالحات</Kw> أجاب عن السؤال{' '}
                        <Kw step={3}>بتوفيق الله تعالى</Kw> أحسن جواب، من غير خوف منهما ولا اضطراب فيكشف الله عن بصره ويفتح له{' '}
                        <Kw step={3}>باباً من أبواب الجنة</Kw> فيحظى{' '}
                        <Kw step={3} subtlePill>بالنعيم العظيم</Kw> ويُقال له :
                      </>
                    ),
                  }}
                />
                <div className="rounded-xl px-4 py-2.5 bg-[#C8A24A]/16 border border-[#DEC072]/60 text-center">
                  <BiText
                    text={Q_CONTENT[62].believerQuote}
                    role="display"
                    align="center"
                    secondaryTone="gold"
                    primaryClassName={`font-bold text-[#FAF0CF] ${
                      primary === 'ar' ? 'text-[20px]' : 'text-[13.5px]'
                    }`}
                    secondaryClassName="text-[11.5px] mt-0.5"
                  />
                </div>
              </div>
            </div>
          </PptWipeRTL>

          <PptWipeRTL step={4} className="flex">
            <div className="flex-1 rounded-2xl overflow-hidden border border-[#C68B49]/52 bg-gradient-to-b from-[#2A1713]/92 via-[#1C100D]/95 to-[#120A08]/97 shadow-[0_20px_48px_rgba(0,0,0,0.46)] flex flex-col">
              <div className="px-5 py-2.5 bg-gradient-to-l from-[#C68B49]/22 to-[#271612]/40 border-b border-[#C68B49]/38 flex items-center justify-between">
                <BiText
                  text={{
                    ar: 'عذاب القبر · الكافر أو المنافق',
                    en: 'Punishment · Disbeliever / Hypocrite',
                    ml: 'ഖബറിലെ ശിക്ഷ · നിഷേധി / കപടൻ',
                  }}
                  role="display"
                  inline
                  secondaryTone="ember"
                  primaryClassName={`font-bold text-[#F1CEA0] ${
                    primary === 'ar' ? 'text-[22px]' : 'text-[16px]'
                  }`}
                  secondaryClassName="text-[12px]"
                />
                <StarRosette size={28} color="#C68B49" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <BiText
                  text={Q_CONTENT[62].disbelieverBody}
                  role="body"
                  divider
                  secondaryTone="ember"
                  primaryClassName={`text-[#FAF2E8] ${useBodySize(isMixed, primary, true)}`}
                  secondaryClassName={useSecBodySize(secondary, true)}
                  rich={{
                    ar: (
                      <>
                        وإن كان الميت <Kw step={4} tone="ember">كافراً أو منافقاً</Kw> يدهش ولا يدري ما يقول في الجواب فيعذبانه حينئذ{' '}
                        <Kw step={4} tone="ember" subtlePill>أشدَّ العذاب.</Kw> ويُكشف عن بصره فيفتح له{' '}
                        <Kw step={4} tone="ember">باب من أبواب جهنم.</Kw> وتنوع له أنواع العذاب والألم ويقولان له:
                      </>
                    ),
                  }}
                />
                <div className="rounded-xl px-4 py-2.5 bg-[#C68B49]/15 border border-[#C68B49]/55 text-center">
                  <BiText
                    text={Q_CONTENT[62].disbelieverQuote}
                    role="display"
                    align="center"
                    secondaryTone="ember"
                    primaryClassName={`font-bold text-[#F6DBB7] ${
                      primary === 'ar' ? 'text-[20px]' : 'text-[13.5px]'
                    }`}
                    secondaryClassName="text-[11.5px] mt-0.5"
                  />
                </div>
              </div>
            </div>
          </PptWipeRTL>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 7 — Question 63: Universality of Grave Questioning
   ────────────────────────────────────────────────────────────────────────── */
const Q63_ICONS = [Landmark, Compass, Waves];

export const Slide07Q63: React.FC = () => {
  const { mode } = useSlideAnimation();
  const { primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[6];

  return (
    <SlideFrame slideNumber={7} totalSlides={TOTAL} theme="ivory" section={meta.section} questionBadge={meta.questionLabel}>
      <div className="flex flex-col flex-1 justify-between gap-3.5">
        <PptFadeIn step={1}>
          <BiText
            text={meta.title}
            role="display"
            secondaryTone="ivory"
            primaryClassName={`font-bold text-[#082E23] ${useHeadingSize(isMixed, primary)}`}
            secondaryClassName={useSecHeadingSize(secondary)}
          />
        </PptFadeIn>

        <PptFloatIn step={2}>
          <QuestionBanner theme="ivory" number={63} text={Q_CONTENT[63].q} compact />
        </PptFloatIn>

        <PptWipeRTL step={3}>
          <div className="ivory-card rounded-xl px-6 py-3.5 border-s-[4px] border-s-[#0B3D2E] flex items-center justify-between gap-5">
            <BiText
              text={Q_CONTENT[63].intro}
              role="display"
              divider
              secondaryTone="ivory"
              className="flex-1"
              primaryClassName={`font-bold text-[#082E23] ${
                primary === 'ar' ? (isMixed ? 'text-[23px]' : 'text-[28px]') : primary === 'ml' ? 'text-[15px] leading-[1.5]' : 'text-[21px]'
              }`}
              secondaryClassName="text-[13px] mt-1"
              rich={{
                ar: (
                  <>
                    <span className="text-[#876319] ml-1.5">ج :</span>
                    <Kw tone="ivory" step={3} subtlePill>نعم</Kw> كل من مات يسأل ثم يعذب أو ينعم، ولا فرق بين:
                  </>
                ),
              }}
            />
            <div className="w-[136px] h-[64px] shrink-0 rounded-lg overflow-hidden border border-[#A9832F]/40 hidden md:block">
              <img src="/images/manuscript-intro.jpg" alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </PptWipeRTL>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {Q_CONTENT[63].cases.map((item, idx) => {
            const Icon = Q63_ICONS[idx];
            return (
              <PptAppear key={idx} step={4} delay={mode === 'auto' ? 0.72 + idx * 0.12 : idx * 0.08}>
                <div className="ivory-card rounded-2xl px-5 py-5 text-center flex flex-col items-center gap-2.5 border-b-[3px] border-b-[#A9832F] h-full justify-center">
                  <div className="w-11 h-11 rounded-full bg-[#082E23] border border-[#C8A24A]/65 flex items-center justify-center text-[#EBD69C]">
                    <Icon className="w-5 h-5 stroke-[1.6]" />
                  </div>
                  <span className="text-[11.5px] font-semibold text-[#7A5610]">{item.tag[primary]}</span>
                  <BiText
                    text={item.text}
                    role="display"
                    align="center"
                    secondaryTone="ivory"
                    primaryClassName={`font-bold text-[#082E23] ${
                      primary === 'ar' ? 'text-[23px]' : primary === 'ml' ? 'text-[14.5px]' : 'text-[19px]'
                    }`}
                    secondaryClassName="text-[12px] mt-0.5"
                  />
                </div>
              </PptAppear>
            );
          })}
        </div>

        <PptZoomIn step={5}>
          <div className="rounded-xl px-7 py-4 bg-gradient-to-l from-[#07291F] via-[#0B3D2E] to-[#07291F] border border-[#C8A24A]/70 text-center shadow-[0_14px_34px_rgba(8,46,35,0.22)]">
            <BiText
              text={Q_CONTENT[63].closing}
              role="display"
              align="center"
              secondaryTone="gold"
              primaryClassName={`font-bold text-[#FAF0CE] ${
                primary === 'ar' ? 'text-[27px]' : primary === 'ml' ? 'text-[15.5px] leading-[1.5]' : 'text-[22px]'
              }`}
              secondaryClassName="text-[13px] mt-1"
              rich={{
                ar: (
                  <>
                    فالله <Kw step={5}>على كل شيء قدير</Kw> وبكل شيء{' '}
                    <Kw step={5}>عليم خبير.</Kw>
                  </>
                ),
              }}
            />
          </div>
        </PptZoomIn>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 8 — Question 64: Wisdom of Veiling the Unseen
   ────────────────────────────────────────────────────────────────────────── */
export const Slide08Q64: React.FC = () => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[7];

  return (
    <SlideFrame
      slideNumber={8}
      totalSlides={TOTAL}
      theme="emerald"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/lantern-grave.jpg"
      bgOpacity={0.18}
      scrimClassName="bg-gradient-to-b from-[#041913]/92 via-[#062219]/88 to-[#03140F]/95"
    >
      <div className="flex flex-col flex-1 justify-between gap-4">
        <PptFadeIn step={1}>
          <BiText
            text={meta.title}
            role="display"
            secondaryTone="gold"
            primaryClassName={`font-bold text-gold-metallic ${useHeadingSize(isMixed, primary)}`}
            secondaryClassName={useSecHeadingSize(secondary)}
          />
        </PptFadeIn>

        <PptFloatIn step={2}>
          <QuestionBanner number={64} text={Q_CONTENT[64].q} compact />
        </PptFloatIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 items-stretch">
          <PptWipeRTL step={3} className="flex">
            <div className="emerald-glass-card rounded-2xl p-6 flex-1 flex flex-col justify-between gap-4 border-t-[3.5px] border-t-[#EBD69C]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#C8A24A]/18 border border-[#C8A24A]/55 flex items-center justify-center text-[#F1DFAA]">
                  <EyeOff className="w-5 h-5" />
                </div>
                <BiText
                  text={{ ar: 'الامتحان والإيمان بالغيب', en: 'Test & Faith in the Unseen', ml: 'പരീക്ഷണവും അദൃശ്യവിശ്വാസവും' }}
                  role="display"
                  secondaryTone="gold"
                  primaryClassName={`font-bold text-[#FCF9F3] ${primary === 'ar' ? 'text-[23px]' : 'text-[17px]'}`}
                  secondaryClassName="text-[12px]"
                />
              </div>
              <BiText
                text={Q_CONTENT[64].part1}
                role="body"
                divider
                secondaryTone="dark"
                primaryClassName={`text-[#FAF5EA] ${useBodySize(isMixed, primary)}`}
                secondaryClassName={useSecBodySize(secondary)}
                rich={{
                  ar: (
                    <>
                      إن الله يحجب أبصارهم عن ذلك <Kw step={3} subtlePill>امتحاناً لهم</Kw> ليظهر من{' '}
                      <Kw step={3}>يؤمن بالغيب،</Kw> ومن لا يؤمن به من ذوي{' '}
                      <Kw step={3}>الشك والرَّيْبِ،</Kw>
                    </>
                  ),
                }}
              />
            </div>
          </PptWipeRTL>

          <PptAppear step={4} className="flex">
            <div className="emerald-glass-card rounded-2xl p-6 flex-1 flex flex-col justify-between gap-4 border-t-[3.5px] border-t-[#A9832F]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#C8A24A]/12 border border-[#C8A24A]/40 flex items-center justify-center text-[#DEC072]">
                  <Eye className="w-5 h-5" />
                </div>
                <BiText
                  text={{ ar: 'لو انكشف الغيب', en: 'If It Were Seen Directly', ml: 'നേരിൽ കണ്ടിരുന്നെങ്കിൽ' }}
                  role="display"
                  secondaryTone="gold"
                  primaryClassName={`font-bold text-[#FCF9F3] ${primary === 'ar' ? 'text-[23px]' : 'text-[17px]'}`}
                  secondaryClassName="text-[12px]"
                />
              </div>
              <BiText
                text={Q_CONTENT[64].part2}
                role="body"
                divider
                secondaryTone="dark"
                primaryClassName={`text-[#FAF5EA] ${useBodySize(isMixed, primary)}`}
                secondaryClassName={useSecBodySize(secondary)}
                rich={{
                  ar: (
                    <>
                      ولو رأى الناس ذلك <Kw step={4}>لآمنوا كلهم،</Kw> ولم يصر فرق بين الناس ولم يتميز{' '}
                      <Kw step={4} subtlePill>الخبيث من الطيب</Kw> و
                      <Kw step={4} subtlePill>الردىء من الجيد.</Kw>
                    </>
                  ),
                }}
              />
            </div>
          </PptAppear>
        </div>

        <PptFadeIn step={4}>
          <div className="grid grid-cols-3 gap-3 px-5 py-2.5 rounded-xl bg-[#041913]/82 border border-[#C8A24A]/36 text-center text-[#F1DFAA] text-[13.5px] font-semibold">
            <div>{primary === 'ar' ? 'الإيمان بالغيب ✦ الشك والريب' : primary === 'ml' ? 'വിശ്വാസം ✦ സംശയം' : 'Faith ✦ Doubt'}</div>
            <div className="border-x border-[#C8A24A]/25">{primary === 'ar' ? 'الطيب ✦ الخبيث' : primary === 'ml' ? 'ശുദ്ധം ✦ അശുദ്ധം' : 'Pure ✦ Impure'}</div>
            <div>{primary === 'ar' ? 'الجيد ✦ الردىء' : primary === 'ml' ? 'നല്ലത് ✦ ചീത്ത' : 'Good ✦ Bad'}</div>
          </div>
        </PptFadeIn>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 9 — Question 65: Analogy of the Sleeper
   ────────────────────────────────────────────────────────────────────────── */
export const Slide09Q65: React.FC = () => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[8];

  return (
    <SlideFrame slideNumber={9} totalSlides={TOTAL} theme="ivory" section={meta.section} questionBadge={meta.questionLabel}>
      <div className="flex flex-col flex-1 justify-between gap-4">
        <PptFadeIn step={1}>
          <BiText
            text={meta.title}
            role="display"
            secondaryTone="ivory"
            primaryClassName={`font-bold text-[#082E23] ${useHeadingSize(isMixed, primary)}`}
            secondaryClassName={useSecHeadingSize(secondary)}
          />
        </PptFadeIn>

        <PptFloatIn step={2}>
          <QuestionBanner theme="ivory" number={65} text={Q_CONTENT[65].q} compact />
        </PptFloatIn>

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1 items-stretch">
          <PptZoomIn step={4} className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="w-[74px] h-[74px] rounded-full bg-gradient-to-br from-[#0B3D2E] to-[#051F17] border-2 border-[#C8A24A] shadow-xl flex items-center justify-center text-[#F3E2AE] font-bold text-[15px] text-center px-1">
              {primary === 'ar' ? 'وكذلك' : primary === 'ml' ? 'അതുപോലെ' : 'Likewise'}
            </div>
          </PptZoomIn>

          <PptWipeRTL step={3} className="flex">
            <div className="ivory-card rounded-2xl p-6.5 flex-1 flex flex-col justify-between gap-3 border-t-[4px] border-t-[#A9832F]">
              <div className="flex items-center justify-between">
                <BiText
                  text={{ ar: 'حالة النائم بجوار جليسه', en: 'The Sleeper & Companion', ml: 'ഉറങ്ങുന്നയാളും അടുത്തിരിക്കുന്നയാളും' }}
                  role="display"
                  secondaryTone="ivory"
                  primaryClassName={`font-bold text-[#082E23] ${primary === 'ar' ? 'text-[24px]' : 'text-[17px]'}`}
                  secondaryClassName="text-[12px]"
                />
                <div className="w-10 h-10 rounded-full bg-[#C8A24A]/18 border border-[#A9832F]/45 flex items-center justify-center text-[#73510D]">
                  <Moon className="w-5 h-5" />
                </div>
              </div>
              <BiText
                text={Q_CONTENT[65].sleeper}
                role="body"
                divider
                secondaryTone="ivory"
                primaryClassName={`text-[#112E24] ${useBodySize(isMixed, primary, true)}`}
                secondaryClassName={useSecBodySize(secondary, true)}
                rich={{
                  ar: (
                    <>
                      <span className="font-classical font-bold text-[#7A5610] ml-1">ج :</span>
                      نعم، مثال ذلك <Kw tone="ivory" step={3} subtlePill>النائم</Kw> الذي يرى في منامه أشياء{' '}
                      <Kw tone="ivory" step={3}>يُسَرُّ بها ويتنعم،</Kw> أو أشياء{' '}
                      <Kw tone="ivory" step={3}>يحزن بها ويتألم،</Kw> والذي يكون قاعداً لجنبه مشاهداً له{' '}
                      <Kw tone="ivory" step={3}>لا يدري بذلك، ولا يشعر بما هنالك.</Kw>
                    </>
                  ),
                }}
              />
            </div>
          </PptWipeRTL>

          <PptWipeRTL step={4} className="flex">
            <div className="rounded-2xl p-6.5 flex-1 flex flex-col justify-between gap-3 bg-gradient-to-b from-[#0A3A2C] to-[#051F17] border border-[#C8A24A]/60 text-[#FAF5EA] shadow-[0_18px_42px_rgba(8,46,35,0.22)] border-t-[4px] border-t-[#EBD69C]">
              <div className="flex items-center justify-between">
                <BiText
                  text={{ ar: 'حالة الميت في قبره', en: 'The Deceased in the Grave', ml: 'ഖബറിലെ മരണപ്പെട്ടയാൾ' }}
                  role="display"
                  secondaryTone="gold"
                  primaryClassName={`font-bold text-[#FAF0CE] ${primary === 'ar' ? 'text-[24px]' : 'text-[17px]'}`}
                  secondaryClassName="text-[12px]"
                />
                <StarRosette size={36} color="#DEC072" filledCore />
              </div>
              <BiText
                text={Q_CONTENT[65].deceased}
                role="body"
                divider
                secondaryTone="dark"
                primaryClassName={`text-[#FAF5EA] ${useBodySize(isMixed, primary)}`}
                secondaryClassName={useSecBodySize(secondary)}
                rich={{
                  ar: (
                    <>
                      وكذلك <Kw step={4} subtlePill>الميت</Kw> يُسأل في قبره ويجيب{' '}
                      <Kw step={4}>ويتنعم أو يتألم،</Kw> ولا يدري به{' '}
                      <Kw step={4}>أحد من الأحياء ولا يعلم.</Kw>
                    </>
                  ),
                }}
              />
            </div>
          </PptWipeRTL>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 10 — Question 66: Resurrection of Bodies
   ────────────────────────────────────────────────────────────────────────── */
export const Slide10Q66: React.FC = () => {
  const { mode } = useSlideAnimation();
  const { dir, primary, secondary, isMixed } = useLanguage();
  const StepChevron = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const meta = FULL_META[9];

  return (
    <SlideFrame
      slideNumber={10}
      totalSlides={TOTAL}
      theme="emerald"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/resurrection-horizon.jpg"
      bgOpacity={0.48}
      bgPosition="center 58%"
      scrimClassName="bg-gradient-to-b from-[#03140F]/88 via-[#052119]/64 to-[#03140F]/92"
    >
      <div className="flex flex-col flex-1 justify-between gap-4">
        <PptFadeIn step={1} className="text-center">
          <BiText
            text={meta.title}
            role="display"
            align="center"
            secondaryTone="gold"
            primaryClassName={`font-bold text-gold-metallic ${useHeadingSize(isMixed, primary)}`}
            secondaryClassName={useSecHeadingSize(secondary)}
          />
        </PptFadeIn>

        <PptFloatIn step={2} className="max-w-[980px] mx-auto w-full">
          <QuestionBanner number={66} text={Q_CONTENT[66].q} compact />
        </PptFloatIn>

        <PptWipeRTL step={3} className="max-w-[980px] mx-auto w-full my-auto">
          <div className="relative rounded-2xl px-8 sm:px-10 py-6 bg-[#041913]/84 backdrop-blur-[4px] border border-[#DEC072]/62 shadow-[0_24px_60px_rgba(0,0,0,0.48)] text-center">
            <SectionDivider color="#DEC072" width="w-44" className="mx-auto mb-3.5" />
            <BiText
              text={Q_CONTENT[66].answer}
              role="body"
              align="center"
              divider
              secondaryTone="dark"
              primaryClassName={`text-[#FCF9F3] ${
                primary === 'ar'
                  ? isMixed
                    ? 'text-[22px] leading-[1.78]'
                    : 'text-[26px] leading-[1.92]'
                  : useBodySize(isMixed, primary)
              }`}
              secondaryClassName={useSecBodySize(secondary)}
              rich={{
                ar: (
                  <>
                    <span className="font-classical font-bold text-[#EBD69C] ml-1.5">ج :</span>
                    هو أن نعتقد أن الناس بعد موتهم جميعاً ينشئهم الله{' '}
                    <Kw step={3} subtlePill>نشأة أخرى</Kw> تشاكل النشأة الأولى، فيقومون من قبورهم ويحشرون إلى{' '}
                    <Kw step={3}>محل واحد يسمى</Kw> <Kw step={3} subtlePill>الموقف.</Kw>
                  </>
                ),
              }}
            />
            <SectionDivider color="#DEC072" width="w-44" className="mx-auto mt-3.5" />
          </div>
        </PptWipeRTL>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[1040px] mx-auto w-full">
          {Q_CONTENT[66].stages.map((s, idx) => (
            <PptAppear key={idx} step={4} delay={mode === 'auto' ? 0.78 + idx * 0.12 : idx * 0.08} className="relative">
              <div className="rounded-xl px-4 py-3 bg-[#06241B]/90 border border-[#C8A24A]/45 flex items-center gap-3 shadow-lg">
                <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-[#EBD69C] to-[#A67D28] text-[#041913] font-bold text-[18px] flex items-center justify-center">
                  {formatDigits(idx + 1, primary)}
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-[#DEC072]">{s.title[primary]}</div>
                  <BiText
                    text={s.phrase}
                    role="ui"
                    secondaryTone="dark"
                    primaryClassName="text-[13.5px] font-semibold text-[#FAF5EA] leading-snug"
                    secondaryClassName="text-[11px] leading-snug"
                  />
                </div>
              </div>
              {idx < 2 && (
                <div className="hidden md:flex absolute top-1/2 -end-[16px] -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-[#C8A24A] text-[#041913] items-center justify-center">
                  <StepChevron className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
              )}
            </PptAppear>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 11 — Question 67: The Day of Reckoning
   ────────────────────────────────────────────────────────────────────────── */
export const Slide11Q67: React.FC = () => {
  const { mode } = useSlideAnimation();
  const { dir, primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[10];

  return (
    <SlideFrame
      slideNumber={11}
      totalSlides={TOTAL}
      theme="emerald"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/balance-hall.jpg"
      bgOpacity={0.38}
      scrimClassName={
        dir === 'rtl'
          ? 'bg-gradient-to-l from-[#03140F]/92 via-[#051F17]/82 to-[#03140F]/86'
          : 'bg-gradient-to-r from-[#03140F]/92 via-[#051F17]/82 to-[#03140F]/86'
      }
    >
      <div className="flex flex-col flex-1 justify-between gap-3">
        <PptFadeIn step={1} className="flex items-center justify-between">
          <BiText
            text={meta.title}
            role="display"
            secondaryTone="gold"
            primaryClassName={`font-bold text-gold-metallic ${useHeadingSize(isMixed, primary)}`}
            secondaryClassName={useSecHeadingSize(secondary)}
          />
          <div className="w-10 h-10 rounded-xl bg-[#C8A24A]/15 border border-[#C8A24A]/45 flex items-center justify-center text-[#EBD69C] shrink-0">
            <Scale className="w-5 h-5" />
          </div>
        </PptFadeIn>

        <PptFloatIn step={2}>
          <QuestionBanner number={67} text={Q_CONTENT[67].q} compact />
        </PptFloatIn>

        <PptWipeRTL step={3}>
          <div className="emerald-glass-card rounded-2xl px-6 py-4.5 border-s-[4px] border-s-[#DEC072]">
            <BiText
              text={Q_CONTENT[67].answer}
              role="body"
              divider
              secondaryTone="dark"
              primaryClassName={`text-[#FCF9F3] ${useBodySize(isMixed, primary, true)}`}
              secondaryClassName={useSecBodySize(secondary, true)}
              rich={{
                ar: (
                  <>
                    <span className="font-classical font-bold text-[#EBD69C] ml-1.5">ج :</span>
                    أعتقد أن الله سبحانه وتعالى بعد أن يجمع الناس إلى{' '}
                    <Kw step={3}>المحشر</Kw> <Kw step={3} subtlePill>يحاسب كل واحد</Kw> ويقرره على ما فعل من{' '}
                    <Kw step={3}>خير أو شر</Kw> وتشهد على الجاحدين{' '}
                    <Kw step={3} subtlePill>جوارحهم</Kw> وتظهر للكل فضائحهم، وتقوم عليهم{' '}
                    <Kw step={3}>الحجة،</Kw> ولا يبقى لهم العذر من محجة
                  </>
                ),
              }}
            />
          </div>
        </PptWipeRTL>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {Q_CONTENT[67].pillars.map((pillar, idx) => (
            <PptAppear key={idx} step={4} delay={mode === 'auto' ? 0.72 + idx * 0.1 : idx * 0.06}>
              <div className="rounded-xl px-3.5 py-2.5 bg-[#041913]/82 border border-[#C8A24A]/36 flex items-center gap-2.5">
                <span className="w-2 h-2 rotate-45 bg-[#DEC072] shrink-0" />
                <span
                  dir={langDir(primary)}
                  className={`${fontFor(primary, 'ui')} text-[12.5px] font-medium text-[#F4ECDC] leading-snug`}
                >
                  {pillar[primary]}
                </span>
              </div>
            </PptAppear>
          ))}
        </div>

        <PptZoomIn step={5}>
          <QuranVerseFrame
            verseAr={Q_CONTENT[67].verseAr}
            verseEn={Q_CONTENT[67].verseEn}
            verseMl={Q_CONTENT[67].verseMl}
            surahLabel={Q_CONTENT[67].surah}
            trailingPunct="."
            size="md"
          />
        </PptZoomIn>
      </div>
    </SlideFrame>
  );
};
