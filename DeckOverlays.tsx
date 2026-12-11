import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  Hash,
  Keyboard,
  LayoutGrid,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { QUESTIONS_INDEX, type MultiSlideMeta } from '../data/content';
import { StarRosette } from './IslamicOrnaments';
import { ScaledSlideThumbnail } from '../slides/SlideRenderer';
import type { AnimationPlaybackMode } from './SlideMotion';
import {
  fontFor,
  formatDigits,
  UI_COPY,
  useLanguage,
  type DeckModel,
  type TriText,
} from '../i18n/LanguageContext';

/* ──────────────────────────────────────────────────────────────────────────
   Slide Index & Quick Question 60–78 Drawer (RTL & LTR adaptive)
   ────────────────────────────────────────────────────────────────────────── */
export const TableOfContentsDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  model: DeckModel;
  slides: MultiSlideMeta[];
  currentSlideId: number;
  onSelectSlide: (slideId: number) => void;
}> = ({ open, onClose, model, slides, currentSlideId, onSelectSlide }) => {
  const { dir, primary, secondary, isMixed } = useLanguage();
  const [tab, setTab] = useState<'slides' | 'questions'>('slides');
  const isRtl = dir === 'rtl';

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/62 backdrop-blur-[2px] no-print"
          />

          <motion.aside
            initial={{ x: isRtl ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? '100%' : '-100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            dir={dir}
            className={`fixed top-0 bottom-0 z-50 w-[380px] max-w-[92vw] bg-[#041A13] shadow-2xl flex flex-col no-print ${
              isRtl ? 'right-0 border-l border-[#C8A24A]/42' : 'left-0 border-r border-[#C8A24A]/42'
            }`}
          >
            <div className="px-5 py-4 border-b border-[#C8A24A]/28 flex items-center justify-between bg-[#06241B]">
              <div className="flex items-center gap-2.5">
                <StarRosette size={26} color="#EBD69C" filledCore />
                <div>
                  <h2 className={`${fontFor(primary, 'display')} font-bold text-[19px] text-[#F5E7BE] leading-tight`}>
                    {UI_COPY.drawerTitle[primary]}
                  </h2>
                  <p className={`${fontFor(primary, 'ui')} text-[11px] text-[#E6DAC0]/68`}>
                    {UI_COPY.drawerSub[primary]}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={UI_COPY.close[primary]}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#EBD69C]/75 hover:text-[#FAF0CE] hover:bg-[#C8A24A]/15 transition cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="p-3 border-b border-[#C8A24A]/20">
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#020F0B] border border-[#C8A24A]/22">
                <button
                  type="button"
                  onClick={() => setTab('slides')}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-[12.5px] font-semibold transition cursor-pointer ${
                    tab === 'slides'
                      ? 'bg-[#0C4030] text-[#F5E7BE] border border-[#C8A24A]/45'
                      : 'text-[#E6DAC0]/65 hover:text-[#F5E7BE]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    {UI_COPY.tabSlides[primary]} ({formatDigits(slides.length, primary)})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('questions')}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-[12.5px] font-semibold transition cursor-pointer ${
                    tab === 'questions'
                      ? 'bg-[#0C4030] text-[#F5E7BE] border border-[#C8A24A]/45'
                      : 'text-[#E6DAC0]/65 hover:text-[#F5E7BE]'
                  }`}
                >
                  <Hash className="w-3.5 h-3.5" />
                  <span>{UI_COPY.tabQuestions[primary]}</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scroll p-3 space-y-1.5">
              {tab === 'slides'
                ? slides.map((slide) => {
                    const active = slide.id === currentSlideId;
                    const dotColor =
                      slide.theme === 'ivory'
                        ? 'bg-[#EFE7D4] border-[#C8A24A]'
                        : slide.theme === 'ember'
                          ? 'bg-[#3D2019] border-[#C68B49]'
                          : 'bg-[#0D4A38] border-[#C8A24A]';

                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => {
                          onSelectSlide(slide.id);
                          onClose();
                        }}
                        className={`w-full ${
                          isRtl ? 'text-right' : 'text-left'
                        } rounded-xl px-3.5 py-2.5 flex items-start gap-3 border transition cursor-pointer ${
                          active
                            ? 'bg-[#0B3D2E] border-[#DEC072]/70 shadow-md'
                            : 'bg-[#062119]/45 border-transparent hover:border-[#C8A24A]/32 hover:bg-[#082B20]/70'
                        }`}
                      >
                        <div className="flex flex-col items-center gap-1.5 pt-0.5 shrink-0">
                          <span
                            className={`w-7 h-7 rounded-md font-bold text-[13.5px] flex items-center justify-center ${
                              active
                                ? 'bg-[#DEC072] text-[#041913]'
                                : 'bg-[#03130E] text-[#EBD69C] border border-[#C8A24A]/30'
                            }`}
                          >
                            {formatDigits(slide.id, primary, true)}
                          </span>
                          <span className={`w-2 h-2 rounded-full border ${dotColor}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10.5px] font-medium text-[#DEC072]/85 truncate">
                              {slide.section[primary]}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#C8A24A]/14 text-[#F1DFAA] shrink-0">
                              {slide.questionLabel[primary]}
                            </span>
                          </div>
                          <p className={`${fontFor(primary, 'ui')} font-semibold text-[13px] text-[#FAF5EA] leading-snug mt-0.5`}>
                            {slide.title[primary]}
                          </p>
                          {isMixed && secondary && (
                            <p className={`${fontFor(secondary, 'ui')} text-[11px] text-[#E6DAC0]/65 leading-snug mt-0.5`}>
                              {slide.title[secondary]}
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })
                : QUESTIONS_INDEX.map((item) => {
                    const targetSlide =
                      model === 'pro'
                        ? item.proSlideId
                        : model === 'synclo'
                          ? item.syncloSlideId
                          : item.fullSlideId;
                    const meta = slides.find((s) => s.id === currentSlideId);
                    const isCurrentQ = meta?.questions.includes(item.q);

                    return (
                      <button
                        key={item.q}
                        type="button"
                        onClick={() => {
                          onSelectSlide(targetSlide);
                          onClose();
                        }}
                        className={`w-full ${
                          isRtl ? 'text-right' : 'text-left'
                        } rounded-xl px-3.5 py-2.5 flex items-center gap-3 border transition cursor-pointer ${
                          isCurrentQ
                            ? 'bg-[#0B3D2E] border-[#DEC072]/72'
                            : 'bg-[#062119]/45 border-transparent hover:border-[#C8A24A]/32 hover:bg-[#082B20]/70'
                        }`}
                      >
                        <span
                          className={`w-9 h-9 shrink-0 rounded-lg font-bold text-[16px] flex items-center justify-center ${
                            isCurrentQ
                              ? 'bg-[#DEC072] text-[#041913]'
                              : 'bg-[#03130E] text-[#F1DFAA] border border-[#C8A24A]/42'
                          }`}
                        >
                          {formatDigits(item.q, primary)}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className={`${fontFor(primary, 'ui')} font-semibold text-[13px] text-[#FAF5EA] leading-snug`}>
                            {item.shortTitle[primary]}
                          </p>
                          <span className="text-[11px] text-[#DEC072]/78">
                            {UI_COPY.slideWord[primary]} {formatDigits(targetSlide, primary, true)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   Slide Sorter Grid Overview Modal
   ────────────────────────────────────────────────────────────────────────── */
export const SlideGridModal: React.FC<{
  open: boolean;
  onClose: () => void;
  model: DeckModel;
  slides: MultiSlideMeta[];
  currentSlideId: number;
  onSelectSlide: (slideId: number) => void;
}> = ({ open, onClose, model, slides, currentSlideId, onSelectSlide }) => {
  const { dir, primary } = useLanguage();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          dir={dir}
          className="fixed inset-0 z-50 bg-[#020E0A]/94 backdrop-blur-md flex flex-col no-print"
        >
          <div className="px-6 py-4 border-b border-[#C8A24A]/30 flex items-center justify-between bg-[#041913]/90">
            <div className="flex items-center gap-3">
              <LayoutGrid className="w-5 h-5 text-[#EBD69C]" />
              <div>
                <h2 className={`${fontFor(primary, 'display')} font-bold text-[22px] text-[#F5E7BE] leading-none`}>
                  {UI_COPY.allSlidesTitle[primary]} ({formatDigits(slides.length, primary)})
                </h2>
                <p className="text-[12px] text-[#E6DAC0]/68 mt-1">{UI_COPY.allSlidesSub[primary]}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#C8A24A]/40 bg-[#082E23] text-[#F5E7BE] hover:bg-[#0D4333] text-[13px] transition cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>{UI_COPY.close[primary]}</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scroll p-6">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {slides.map((slide) => {
                const active = slide.id === currentSlideId;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      onSelectSlide(slide.id);
                      onClose();
                    }}
                    className={`group ${
                      dir === 'rtl' ? 'text-right' : 'text-left'
                    } rounded-xl overflow-hidden border transition-all cursor-pointer bg-[#051F17] ${
                      active
                        ? 'border-[#EBD69C] ring-2 ring-[#C8A24A]/55 shadow-[0_12px_32px_rgba(200,162,74,0.22)]'
                        : 'border-[#C8A24A]/28 hover:border-[#DEC072]/75 hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="relative">
                      <ScaledSlideThumbnail model={model} slideId={slide.id} />
                      <span
                        className={`absolute top-2 start-2 px-2 py-0.5 rounded font-bold text-[12px] shadow ${
                          active
                            ? 'bg-[#EBD69C] text-[#041913]'
                            : 'bg-[#03140F]/88 text-[#F1DFAA] border border-[#C8A24A]/45'
                        }`}
                      >
                        {formatDigits(slide.id, primary, true)}
                      </span>
                      <span className="absolute top-2 end-2 px-2 py-0.5 rounded-full bg-[#03140F]/86 border border-[#C8A24A]/40 text-[10px] font-semibold text-[#F1DFAA]">
                        {slide.questionLabel[primary]}
                      </span>
                    </div>
                    <div className="px-3.5 py-2.5 border-t border-[#C8A24A]/20">
                      <p className="text-[10.5px] text-[#DEC072]/82 truncate">
                        {slide.section[primary]}
                      </p>
                      <p className={`${fontFor(primary, 'ui')} font-semibold text-[13px] text-[#FAF5EA] truncate mt-0.5 group-hover:text-[#F3E2AE] transition-colors`}>
                        {slide.title[primary]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   Presenter Notes & PowerPoint Animation Sequence Panel
   ────────────────────────────────────────────────────────────────────────── */
export const PresenterPanel: React.FC<{
  open: boolean;
  meta: MultiSlideMeta;
  playbackMode: AnimationPlaybackMode;
  visibleStep: number;
  onJumpStep: (step: number) => void;
  onReplay: () => void;
  onClose: () => void;
}> = ({ open, meta, playbackMode, visibleStep, onJumpStep, onReplay, onClose }) => {
  const { dir, primary } = useLanguage();

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          dir={dir}
          className="overflow-hidden border-t border-[#C8A24A]/34 bg-[#041812]/96 backdrop-blur-md no-print shrink-0"
        >
          <div className="max-w-[1380px] mx-auto px-5 py-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-5">
              <span className="text-[12px] font-bold text-[#EBD69C] flex items-center gap-1.5 mb-1">
                <BookOpen className="w-3.5 h-3.5" />
                {UI_COPY.teacherNotes[primary]} — {UI_COPY.slideWord[primary]}{' '}
                {formatDigits(meta.id, primary, true)} ({meta.questionLabel[primary]})
              </span>
              <p className={`${fontFor(primary, 'ui')} text-[13px] leading-[1.7] text-[#EFE7D6]/90`}>
                {meta.presenterNote[primary]}
              </p>
            </div>

            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-s border-[#C8A24A]/22 pt-2.5 lg:pt-0 lg:ps-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] font-bold text-[#EBD69C] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  {UI_COPY.animSequence[primary]}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onReplay}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#C8A24A]/14 border border-[#C8A24A]/38 text-[#F2E0A6] hover:bg-[#C8A24A]/25 text-[11px] font-semibold cursor-pointer"
                  >
                    <Play className="w-3 h-3" />
                    <span>{UI_COPY.replay[primary]}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={UI_COPY.close[primary]}
                    className="p-1 rounded text-[#EBD69C]/70 hover:text-[#FAF0CE] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#03120D] border border-[#C8A24A]/25 text-[11px] text-[#E6DAC0]/75">
                  <CheckCircle2 className="w-3 h-3 text-[#C8A24A]" />
                  {UI_COPY.bgStep[primary]}
                </span>
                {meta.animationPlan.map((cue) => {
                  const revealed = playbackMode === 'auto' || visibleStep >= cue.step;
                  return (
                    <button
                      key={cue.step}
                      type="button"
                      onClick={() => onJumpStep(cue.step)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] transition cursor-pointer ${
                        revealed
                          ? 'bg-[#0B3D2E]/85 border-[#DEC072]/58 text-[#FAF5EA]'
                          : 'bg-[#03120D]/70 border-[#C8A24A]/20 text-[#E6DAC0]/55 hover:border-[#C8A24A]/45'
                      }`}
                    >
                      <span className="font-bold text-[#EBD69C]">
                        {formatDigits(cue.step, primary)}.
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-[#C8A24A]/18 text-[#F3E2AE] text-[10px] font-semibold">
                        {cue.label[primary]}
                      </span>
                      <span>{cue.target[primary]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   Keyboard Shortcuts Modal
   ────────────────────────────────────────────────────────────────────────── */
const SHORTCUTS: { keys: string; desc: TriText }[] = [
  {
    keys: 'Arrow / Space',
    desc: {
      ar: 'الشريحة التالية / الحركة التالية في وضع النقرة',
      en: 'Next slide / next animation step in On Click mode',
      ml: 'അടുത്ത സ്ലൈഡ് / ക്ലിക്ക് മോഡിൽ അടുത്ത ആനിമേഷൻ',
    },
  },
  {
    keys: '1 – 6',
    desc: {
      ar: 'التبديل السريع بين اللغات الست (العربية، الإنجليزية، المالايالامية والمختلطة)',
      en: 'Quick-switch between all 6 single & mixed language modes',
      ml: '6 ഭാഷാ രീതികൾക്കിടയിൽ വേഗത്തിൽ മാറുക',
    },
  },
  {
    keys: 'M',
    desc: {
      ar: 'التبديل بين التشغيل التلقائي ووضع النقرة خطوة بخطوة',
      en: 'Toggle Auto vs. On Click step-by-step animations',
      ml: 'ഓട്ടോ / ക്ലിക്ക് ആനിമേഷൻ മാറ്റുക',
    },
  },
  {
    keys: 'R',
    desc: {
      ar: 'إعادة تشغيل حركات الشريحة الحالية',
      en: 'Replay animations on the current slide',
      ml: 'നിലവിലെ സ്ലൈഡിലെ ആനിമേഷൻ വീണ്ടും പ്ലേ ചെയ്യുക',
    },
  },
  {
    keys: 'I / G / N',
    desc: {
      ar: 'فتح الفهرس / شبكة الشرائح / ملاحظات المعلم',
      en: 'Toggle Index drawer / Slide grid / Presenter notes',
      ml: 'സൂചിക / ഗ്രിഡ് / അധ്യാപക കുറിപ്പുകൾ തുറക്കുക',
    },
  },
  {
    keys: 'E',
    desc: {
      ar: 'تصدير وتحميل عرض PowerPoint (.pptx)',
      en: 'Export and download PowerPoint (.pptx) file',
      ml: 'PowerPoint (.pptx) ഫയൽ ഡൗൺലോഡ് ചെയ്യുക',
    },
  },
  {
    keys: 'F',
    desc: {
      ar: 'تفعيل أو إنهاء وضع ملء الشاشة',
      en: 'Enter or exit Fullscreen presentation mode',
      ml: 'ഫുൾസ്ക്രീൻ മോഡ് ഓൺ/ഓഫ് ചെയ്യുക',
    },
  },
];

export const ShortcutsModal: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  const { dir, primary } = useLanguage();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          dir={dir}
          className="fixed inset-0 z-50 bg-black/68 backdrop-blur-[2px] flex items-center justify-center p-4 no-print"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] rounded-2xl bg-[#051F17] border border-[#C8A24A]/52 shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-[#082E23] border-b border-[#C8A24A]/32 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#F5E7BE]">
                <Keyboard className="w-4.5 h-4.5 text-[#EBD69C]" />
                <h3 className={`${fontFor(primary, 'display')} font-bold text-[19px]`}>
                  {UI_COPY.shortcutsTitle[primary]}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-lg text-[#EBD69C]/75 hover:text-[#FAF0CE] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-2.5">
              {SHORTCUTS.map((s) => (
                <div
                  key={s.keys}
                  className="flex items-center justify-between gap-4 py-1.5 border-b border-[#C8A24A]/14 last:border-b-0"
                >
                  <span className={`${fontFor(primary, 'ui')} text-[12.5px] text-[#F3EBDA]`}>
                    {s.desc[primary]}
                  </span>
                  <kbd
                    dir="ltr"
                    className="shrink-0 px-2.5 py-1 rounded-md bg-[#03130E] border border-[#C8A24A]/38 text-[#EBD69C] text-[11px] font-mono"
                  >
                    {s.keys}
                  </kbd>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
