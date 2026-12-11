import React from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Droplets,
  Flame,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trees,
} from 'lucide-react';
import {
  BalanceSymbol,
  QuestionBanner,
  QuestionMedallion,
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
import { FULL_META, Q_CONTENT } from '../data/content';
import {
  aPrefix,
  BiText,
  fontFor,
  formatDigits,
  qPrefix,
  UI_COPY,
  useLanguage,
  type BaseLang,
  type TriText,
} from '../i18n/LanguageContext';
import type { SlideActionProps } from './SlidesPart1';

const TOTAL = 22;

function headingCls(isMixed: boolean, primary: BaseLang) {
  if (primary === 'ar') return isMixed ? 'text-[27px] leading-[1.28]' : 'text-[34px] leading-[1.22]';
  if (primary === 'ml') return isMixed ? 'text-[17.5px] leading-[1.4]' : 'text-[21px] leading-[1.42]';
  return isMixed ? 'text-[24px] leading-[1.18]' : 'text-[30px] leading-[1.16]';
}

function secHeadingCls(secondary?: BaseLang) {
  if (secondary === 'ml') return 'text-[13px] leading-[1.42] font-semibold mt-0.5';
  if (secondary === 'en') return 'text-[16px] leading-[1.25] italic mt-0.5';
  return 'text-[18px] leading-[1.35] mt-0.5';
}

function bodyCls(isMixed: boolean, primary: BaseLang, dense = false) {
  if (primary === 'ar') {
    if (dense) return isMixed ? 'text-[17.5px] leading-[1.68]' : 'text-[20.5px] leading-[1.85]';
    return isMixed ? 'text-[19.5px] leading-[1.72]' : 'text-[22.5px] leading-[1.88]';
  }
  if (primary === 'ml') {
    if (dense) return isMixed ? 'text-[12px] leading-[1.52]' : 'text-[13.8px] leading-[1.62]';
    return isMixed ? 'text-[12.8px] leading-[1.56]' : 'text-[15px] leading-[1.66]';
  }
  if (dense) return isMixed ? 'text-[13.5px] leading-[1.42]' : 'text-[15.5px] leading-[1.52]';
  return isMixed ? 'text-[14.8px] leading-[1.46]' : 'text-[17.5px] leading-[1.58]';
}

function secBodyCls(secondary?: BaseLang, dense = false) {
  if (secondary === 'ml') return dense ? 'text-[11.2px] leading-[1.48]' : 'text-[12px] leading-[1.54]';
  if (secondary === 'en') return dense ? 'text-[12.6px] leading-[1.4]' : 'text-[13.8px] leading-[1.45]';
  return dense ? 'text-[15px] leading-[1.6]' : 'text-[16.5px] leading-[1.65]';
}

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 12 — Question 68: The Scale & Records of Deeds
   ────────────────────────────────────────────────────────────────────────── */
export const Slide12Q68: React.FC = () => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[11];

  return (
    <SlideFrame slideNumber={12} totalSlides={TOTAL} theme="ivory" section={meta.section} questionBadge={meta.questionLabel}>
      <div className="flex flex-col flex-1 justify-between gap-2.5">
        <PptFadeIn step={1}>
          <BiText
            text={meta.title}
            role="display"
            secondaryTone="ivory"
            primaryClassName={`font-bold text-[#082E23] ${headingCls(isMixed, primary)}`}
            secondaryClassName={secHeadingCls(secondary)}
          />
        </PptFadeIn>

        <PptFloatIn step={2}>
          <QuestionBanner theme="ivory" number={68} text={Q_CONTENT[68].q} compact />
        </PptFloatIn>

        <PptWipeRTL step={3}>
          <div className="ivory-card rounded-xl px-6 py-3 text-center border-b-[2px] border-b-[#C8A24A]">
            <BiText
              text={Q_CONTENT[68].intro}
              role="body"
              align="center"
              divider
              secondaryTone="ivory"
              primaryClassName={`text-[#0E2920] ${bodyCls(isMixed, primary, true)}`}
              secondaryClassName={secBodyCls(secondary, true)}
              rich={{
                ar: (
                  <>
                    <span className="font-classical font-bold text-[#7A5610] ml-1.5">ج :</span>
                    أعتقد أن الله سبحانه وتعالى بعد أن يحاسب الناس ويقررهم على أفعالهم{' '}
                    <Kw tone="ivory" step={3} subtlePill>توزن أعمالهم</Kw> لينكشف لكل واحد{' '}
                    <Kw tone="ivory" step={3}>مقدار عمله،</Kw>
                  </>
                ),
              }}
            />
          </div>
        </PptWipeRTL>

        <PptZoomIn step={4} className="flex justify-center">
          <BalanceSymbol className="w-[210px] h-[68px]" />
        </PptZoomIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PptAppear step={4}>
            <div className="rounded-2xl p-5.5 bg-gradient-to-b from-[#0B3D2E] to-[#062219] border border-[#C8A24A]/65 text-[#FAF5EA] shadow-[0_16px_38px_rgba(8,46,35,0.2)] flex flex-col gap-2.5 h-full">
              <div className="flex items-center justify-between border-b border-[#C8A24A]/30 pb-2.5">
                <BiText
                  text={{ ar: 'أصحاب اليمين · رجحان الخير', en: 'Right Hand · Good Outweighs', ml: 'വലതുപക്ഷം · നന്മ ഭാരം തൂങ്ങൽ' }}
                  role="display"
                  secondaryTone="gold"
                  primaryClassName={`font-bold text-[#FAF0CE] ${primary === 'ar' ? 'text-[23px]' : 'text-[16.5px]'}`}
                  secondaryClassName="text-[11.5px]"
                />
                <div className="w-9 h-9 rounded-full bg-[#C8A24A]/20 border border-[#EBD69C]/60 flex items-center justify-center text-[#F5E7BE] shrink-0">
                  <BookOpenCheck className="w-4.5 h-4.5" />
                </div>
              </div>
              <BiText
                text={Q_CONTENT[68].goodFull}
                role="body"
                divider
                secondaryTone="dark"
                primaryClassName={`text-[#FCF9F3] ${bodyCls(isMixed, primary, true)}`}
                secondaryClassName={secBodyCls(secondary, true)}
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
            <div className="rounded-2xl p-5.5 bg-gradient-to-b from-[#2A1713] to-[#160C0A] border border-[#C68B49]/55 text-[#FAF2E8] shadow-[0_16px_38px_rgba(24,14,12,0.24)] flex flex-col gap-2.5 h-full">
              <div className="flex items-center justify-between border-b border-[#C68B49]/28 pb-2.5">
                <BiText
                  text={{ ar: 'أصحاب الشمال · رجحان الشر', en: 'Left Hand · Evil Outweighs', ml: 'ഇടതുപക്ഷം · തിന്മ ഭാരം തൂങ്ങൽ' }}
                  role="display"
                  secondaryTone="ember"
                  primaryClassName={`font-bold text-[#F5DCBA] ${primary === 'ar' ? 'text-[23px]' : 'text-[16.5px]'}`}
                  secondaryClassName="text-[11.5px]"
                />
                <div className="w-9 h-9 rounded-full bg-[#C68B49]/18 border border-[#C68B49]/55 flex items-center justify-center shrink-0">
                  <StarRosette size={20} color="#DEB078" />
                </div>
              </div>
              <BiText
                text={Q_CONTENT[68].badFull}
                role="body"
                divider
                secondaryTone="ember"
                primaryClassName={`text-[#FAF2E8] ${bodyCls(isMixed, primary, true)}`}
                secondaryClassName={secBodyCls(secondary, true)}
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
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 13 — Question 69: The Bridge (As-Sirat)
   ────────────────────────────────────────────────────────────────────────── */
export const Slide13Q69: React.FC = () => {
  const { mode } = useSlideAnimation();
  const { primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[12];

  return (
    <SlideFrame
      slideNumber={13}
      totalSlides={TOTAL}
      theme="emerald"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/sirat-pathway.jpg"
      bgOpacity={0.44}
      bgPosition="center 46%"
      scrimClassName="bg-gradient-to-b from-[#03140F]/86 via-[#051F17]/58 to-[#03140F]/92"
    >
      <div className="flex flex-col flex-1 justify-between gap-3">
        <PptFadeIn step={1} className="text-center">
          <BiText
            text={meta.title}
            role="display"
            align="center"
            secondaryTone="gold"
            primaryClassName={`font-bold text-gold-metallic ${headingCls(isMixed, primary)}`}
            secondaryClassName={secHeadingCls(secondary)}
          />
        </PptFadeIn>

        <PptFloatIn step={2} className="max-w-[920px] mx-auto w-full">
          <QuestionBanner number={69} text={Q_CONTENT[69].q} compact />
        </PptFloatIn>

        <PptWipeRTL step={3} className="max-w-[920px] mx-auto w-full">
          <div className="rounded-xl px-6 py-3 bg-[#041913]/86 backdrop-blur-[3px] border border-[#DEC072]/58 text-center shadow-lg">
            <BiText
              text={Q_CONTENT[69].def}
              role="body"
              align="center"
              divider
              secondaryTone="dark"
              primaryClassName={`text-[#FCF9F3] ${bodyCls(isMixed, primary, true)}`}
              secondaryClassName={secBodyCls(secondary, true)}
              rich={{
                ar: (
                  <>
                    <span className="font-classical font-bold text-[#EBD69C] ml-1.5">ج :</span>
                    <Kw step={3} subtlePill>الصراط</Kw> جسر ممدود على ظهر جهنم{' '}
                    <Kw step={3}>ليمر الناس عليه</Kw>
                  </>
                ),
              }}
            />
          </div>
        </PptWipeRTL>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch my-auto">
          <PptAppear step={4} className="lg:col-span-7 flex">
            <div className="rounded-2xl p-4.5 bg-[#06261C]/88 backdrop-blur-[4px] border border-[#C8A24A]/56 shadow-[0_18px_42px_rgba(0,0,0,0.42)] flex-1 flex flex-col justify-between gap-3">
              <BiText
                text={Q_CONTENT[69].believersLead}
                role="body"
                secondaryTone="dark"
                primaryClassName={`text-[#FCF9F3] font-semibold ${
                  primary === 'ar' ? 'text-[19px]' : 'text-[13.5px] leading-[1.45]'
                }`}
                secondaryClassName="text-[11.5px] leading-[1.4] mt-0.5"
                rich={{
                  ar: (
                    <>
                      فتثبت عليه أقدام <Kw step={4} subtlePill>المؤمنين الطائعين</Kw> ويمرون عليه إلى{' '}
                      <Kw step={4}>الجنة.</Kw>
                    </>
                  ),
                }}
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {Q_CONTENT[69].speeds.map((sp, idx) => (
                  <PptAppear key={idx} step={4} delay={mode === 'auto' ? 0.78 + idx * 0.1 : idx * 0.06}>
                    <div className="h-full rounded-xl px-3 py-2.5 bg-[#0C3F30]/82 border border-[#C8A24A]/40 text-center flex flex-col items-center justify-center gap-1">
                      <span className="w-6 h-6 rounded-full bg-[#DEC072] text-[#041913] font-bold text-[13px] flex items-center justify-center">
                        {formatDigits(idx + 1, primary)}
                      </span>
                      <BiText
                        text={sp.text}
                        role="body"
                        align="center"
                        secondaryTone="dark"
                        primaryClassName={`font-semibold text-[#FAF3E3] ${
                          primary === 'ar' ? 'text-[15.5px] leading-[1.42]' : 'text-[12px] leading-[1.42]'
                        }`}
                        secondaryClassName="text-[10.8px] leading-[1.35]"
                      />
                    </div>
                  </PptAppear>
                ))}
              </div>
            </div>
          </PptAppear>

          <PptAppear step={4} delay={mode === 'auto' ? 0.96 : 0.14} className="lg:col-span-5 flex">
            <div className="rounded-2xl p-5 bg-[#1D110E]/90 backdrop-blur-[4px] border border-[#C68B49]/52 shadow-[0_18px_42px_rgba(0,0,0,0.48)] flex-1 flex flex-col justify-center gap-2">
              <span className="text-[12px] font-bold text-[#DEB078]">
                {Q_CONTENT[69].slipTitle[primary]}
              </span>
              <BiText
                text={Q_CONTENT[69].slip}
                role="body"
                divider
                secondaryTone="ember"
                primaryClassName={`text-[#FAF2E8] ${bodyCls(isMixed, primary, true)}`}
                secondaryClassName={secBodyCls(secondary, true)}
                rich={{
                  ar: (
                    <>
                      <Kw step={4} tone="ember">وتزلُّ عنه أقدام</Kw>{' '}
                      <Kw step={4} tone="ember" subtlePill>الكافرين والعصاة من المؤمنين</Kw>{' '}
                      فيقعون في النار.
                    </>
                  ),
                }}
              />
            </div>
          </PptAppear>
        </div>

        <PptZoomIn step={5}>
          <div className="rounded-xl px-6 py-3 bg-gradient-to-l from-[#072B20]/94 via-[#0C4433]/94 to-[#072B20]/94 border border-[#EBD69C]/58 text-center shadow-lg">
            <BiText
              text={Q_CONTENT[69].maxim}
              role="display"
              align="center"
              secondaryTone="gold"
              primaryClassName={`font-bold text-[#FAF0CF] ${
                primary === 'ar' ? 'text-[22px]' : 'text-[14px] leading-[1.48]'
              }`}
              secondaryClassName="text-[11.8px] mt-0.5"
            />
          </div>
        </PptZoomIn>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 14 — Questions 70 & 71: Intercession
   ────────────────────────────────────────────────────────────────────────── */
export const Slide14Q70Q71: React.FC = () => {
  const { mode } = useSlideAnimation();
  const { primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[13];

  return (
    <SlideFrame slideNumber={14} totalSlides={TOTAL} theme="ivory" section={meta.section} questionBadge={meta.questionLabel}>
      <div className="flex flex-col flex-1 justify-between gap-2.5">
        <PptFadeIn step={1}>
          <BiText
            text={meta.title}
            role="display"
            secondaryTone="ivory"
            primaryClassName={`font-bold text-[#082E23] ${headingCls(isMixed, primary)}`}
            secondaryClassName={secHeadingCls(secondary)}
          />
        </PptFadeIn>

        <PptFloatIn step={2}>
          <QuestionBanner theme="ivory" number={70} text={Q_CONTENT[70].q} compact />
        </PptFloatIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Q_CONTENT[70].groups.map((group, idx) => (
            <PptAppear key={idx} step={3} delay={mode === 'auto' ? 0.55 + idx * 0.1 : idx * 0.06}>
              <div className="ivory-card rounded-t-[60px] rounded-b-xl px-3.5 py-5 text-center flex flex-col items-center justify-center gap-2 border-t-[3.5px] border-t-[#0B3D2E] border-b-[3px] border-b-[#A9832F] h-full">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0B3D2E] to-[#051F17] border border-[#C8A24A]/70 flex items-center justify-center font-bold text-[18px] text-[#F5E7BE]">
                  {formatDigits(idx + 1, primary)}
                </div>
                <BiText
                  text={group}
                  role="display"
                  align="center"
                  secondaryTone="ivory"
                  primaryClassName={`font-bold text-[#082E23] ${
                    primary === 'ar' ? 'text-[23px]' : primary === 'ml' ? 'text-[14px]' : 'text-[18px]'
                  }`}
                  secondaryClassName="text-[11.5px] leading-snug"
                />
              </div>
            </PptAppear>
          ))}
        </div>

        <div className="flex justify-center">
          <div className="w-8 h-8 rounded-full bg-[#C8A24A]/18 border border-[#A9832F]/50 flex items-center justify-center text-[#7A5610]">
            <ArrowDown className="w-4 h-4" />
          </div>
        </div>

        <PptFloatIn step={4}>
          <QuestionBanner theme="ivory" number={71} text={Q_CONTENT[71].q} compact />
        </PptFloatIn>

        <PptWipeRTL step={5}>
          <div className="rounded-xl px-7 py-4 bg-gradient-to-l from-[#082E23] via-[#0B3D2E] to-[#082E23] border border-[#C8A24A]/70 text-center shadow-[0_14px_34px_rgba(8,46,35,0.2)]">
            <BiText
              text={Q_CONTENT[71].a}
              role="display"
              align="center"
              divider
              secondaryTone="gold"
              primaryClassName={`font-bold text-[#FCF9F3] ${
                primary === 'ar' ? 'text-[28px]' : primary === 'ml' ? 'text-[16.5px]' : 'text-[23px]'
              }`}
              secondaryClassName="text-[13.5px] mt-1"
              rich={{
                ar: (
                  <>
                    <span className="text-[#EBD69C] ml-2">ج :</span>
                    يشفعون في <Kw step={5} subtlePill>بعض المؤمنين العاصين.</Kw>
                  </>
                ),
              }}
            />
          </div>
        </PptWipeRTL>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 15 — Question 72: No Intercession for Disbelievers
   ────────────────────────────────────────────────────────────────────────── */
export const Slide15Q72: React.FC = () => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[14];

  return (
    <SlideFrame
      slideNumber={15}
      totalSlides={TOTAL}
      theme="emerald"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/hero-dome.jpg"
      bgOpacity={0.22}
      scrimClassName="bg-gradient-to-b from-[#03140F]/92 via-[#052119]/88 to-[#02100C]/95"
    >
      <div className="flex flex-col flex-1 justify-between gap-2.5">
        <PptFadeIn step={1}>
          <BiText
            text={meta.title}
            role="display"
            secondaryTone="gold"
            primaryClassName={`font-bold text-gold-metallic ${headingCls(isMixed, primary)}`}
            secondaryClassName={secHeadingCls(secondary)}
          />
        </PptFadeIn>

        <PptFloatIn step={2}>
          <QuestionBanner number={72} text={Q_CONTENT[72].q} compact />
        </PptFloatIn>

        <PptWipeRTL step={3}>
          <div className="emerald-glass-card rounded-2xl px-6 py-4 border-s-[4px] border-s-[#DEC072]">
            <BiText
              text={Q_CONTENT[72].a}
              role="body"
              divider
              secondaryTone="dark"
              primaryClassName={`text-[#FCF9F3] ${bodyCls(isMixed, primary, true)}`}
              secondaryClassName={secBodyCls(secondary, true)}
              rich={{
                ar: (
                  <>
                    <span className="font-classical font-bold text-[#EBD69C] ml-1.5">ج :</span>
                    <Kw step={3} subtlePill>لا يستطيع أحد من الأنبياء</Kw> - فضلا عن غيرهم - أن يخاطب الله تعالى في{' '}
                    <Kw step={3}>أحد من الكفار،</Kw> لعلمهم بأن كلمة العذاب قد حقت عليهم وأن الله سبحانه{' '}
                    <Kw step={3} subtlePill>لا يأذن بذلك</Kw>
                  </>
                ),
              }}
            />
          </div>
        </PptWipeRTL>

        <div className="flex flex-col gap-2.5">
          <PptZoomIn step={4}>
            <QuranVerseFrame
              intro={Q_CONTENT[72].v1Intro}
              verseAr={Q_CONTENT[72].v1Ar}
              verseEn={Q_CONTENT[72].v1En}
              verseMl={Q_CONTENT[72].v1Ml}
              trailingPunct="،"
              size="sm"
            />
          </PptZoomIn>
          <PptZoomIn step={4} delay={0.85}>
            <QuranVerseFrame
              intro={Q_CONTENT[72].v2Intro}
              verseAr={Q_CONTENT[72].v2Ar}
              verseEn={Q_CONTENT[72].v2En}
              verseMl={Q_CONTENT[72].v2Ml}
              trailingPunct="."
              size="sm"
            />
          </PptZoomIn>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 16 — Question 73: Al-Kawthar
   ────────────────────────────────────────────────────────────────────────── */
export const Slide16Q73: React.FC = () => {
  const { mode } = useSlideAnimation();
  const { primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[15];

  return (
    <SlideFrame
      slideNumber={16}
      totalSlides={TOTAL}
      theme="emerald"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/kawthar-paradise.jpg"
      bgOpacity={0.38}
      bgPosition="center 62%"
      scrimClassName="bg-gradient-to-b from-[#041C17]/92 via-[#072B24]/74 to-[#031713]/92"
    >
      <div className="flex flex-col flex-1 justify-between gap-4">
        <PptFadeIn step={1} className="text-center">
          <BiText
            text={meta.title}
            role="display"
            align="center"
            secondaryTone="gold"
            primaryClassName={`font-bold text-gold-metallic ${headingCls(isMixed, primary)}`}
            secondaryClassName={secHeadingCls(secondary)}
          />
        </PptFadeIn>

        <PptFloatIn step={2}>
          <QuestionBanner
            number={73}
            compact
            text={Q_CONTENT[73].q}
            rich={{
              ar: (
                <>
                  ما الكوثر الذي أعطاه الله سبحانه وتعالى لنبينا محمد ﷺ وأشار إليه بقوله عز شأنه :{' '}
                  <span className="text-[#F5E4AE]">﴿إنَّا أعطيناك الكوثر﴾</span> ؟
                </>
              ),
            }}
          />
        </PptFloatIn>

        <PptZoomIn step={3} className="my-auto flex justify-center">
          <div className="px-10 py-4 rounded-full bg-[#062922]/88 backdrop-blur-[4px] border-2 border-[#EBD69C]/72 shadow-[0_20px_54px_rgba(0,0,0,0.44)] flex items-center gap-3.5 text-center">
            <Droplets className="w-6 h-6 text-[#EBD69C] shrink-0" />
            <BiText
              text={Q_CONTENT[73].def}
              role="display"
              align="center"
              secondaryTone="gold"
              primaryClassName={`font-bold text-[#FAF2D6] ${
                primary === 'ar' ? 'text-[34px] leading-tight' : primary === 'ml' ? 'text-[20px]' : 'text-[28px]'
              }`}
              secondaryClassName="text-[14px] font-semibold mt-0.5"
              rich={{
                ar: (
                  <>
                    <span className="text-[#DEC072] ml-2 text-[26px]">ج :</span>
                    الكوثر <Kw step={3}>نهر في الجنة</Kw>
                  </>
                ),
              }}
            />
            <Droplets className="w-6 h-6 text-[#EBD69C] shrink-0" />
          </div>
        </PptZoomIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {Q_CONTENT[73].traits.map((trait, idx) => (
            <PptAppear key={idx} step={4} delay={mode === 'auto' ? 0.78 + idx * 0.12 : idx * 0.08}>
              <div className="rounded-2xl px-5 py-5 h-full bg-[#05231D]/88 backdrop-blur-[4px] border border-[#DEC072]/50 shadow-[0_16px_40px_rgba(0,0,0,0.36)] text-center flex flex-col items-center justify-center gap-2">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F3E2AE] to-[#A67D28] text-[#041913] font-bold text-[16px] flex items-center justify-center">
                  {formatDigits(idx + 1, primary)}
                </span>
                <span className="text-[11.5px] font-semibold text-[#DEC072]">{trait.label[primary]}</span>
                <BiText
                  text={trait.text}
                  role="display"
                  align="center"
                  secondaryTone="dark"
                  primaryClassName={`font-bold text-[#FCF9F3] ${
                    primary === 'ar' ? 'text-[23px] leading-[1.45]' : primary === 'ml' ? 'text-[14px] leading-[1.55]' : 'text-[18px] leading-[1.4]'
                  }`}
                  secondaryClassName="text-[11.8px] leading-[1.42] mt-1"
                />
              </div>
            </PptAppear>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 17 — Questions 74 & 75: Obedient Believer vs Disbeliever/Hypocrite
   ────────────────────────────────────────────────────────────────────────── */
export const Slide17Q74Q75: React.FC<SlideActionProps> = ({ onGoToSlide }) => {
  const { mode } = useSlideAnimation();
  const { dir, primary, secondary, isMixed } = useLanguage();
  const isInteractive = mode !== 'static';
  const ForwardIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const meta = FULL_META[16];

  return (
    <SlideFrame slideNumber={17} totalSlides={TOTAL} theme="ivory" section={meta.section} questionBadge={meta.questionLabel}>
      <div className="flex flex-col flex-1 justify-between gap-3.5">
        <PptFadeIn step={1}>
          <BiText
            text={meta.title}
            role="display"
            secondaryTone="ivory"
            primaryClassName={`font-bold text-[#082E23] ${headingCls(isMixed, primary)}`}
            secondaryClassName={secHeadingCls(secondary)}
          />
        </PptFadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 items-stretch">
          <PptWipeRTL step={2} className="flex">
            <div className="flex-1 rounded-t-[86px] rounded-b-2xl overflow-hidden bg-gradient-to-b from-[#0C4332] via-[#082E23] to-[#051D16] border-2 border-[#C8A24A]/68 shadow-xl p-6.5 flex flex-col items-center text-center justify-between gap-3">
              <div className="flex flex-col items-center gap-2">
                <QuestionMedallion number={74} theme="emerald" size="md" />
                <BiText
                  text={{
                    ar: `${qPrefix(74, 'ar')} ${Q_CONTENT[74].q.ar}`,
                    en: `${qPrefix(74, 'en')} ${Q_CONTENT[74].q.en}`,
                    ml: `${qPrefix(74, 'ml')} ${Q_CONTENT[74].q.ml}`,
                  }}
                  role="display"
                  align="center"
                  secondaryTone="gold"
                  primaryClassName={`font-bold text-[#FCF9F3] ${primary === 'ar' ? 'text-[23px]' : 'text-[16px] leading-[1.45]'}`}
                  secondaryClassName="text-[12px] mt-0.5"
                />
              </div>
              <SectionDivider color="#DEC072" width="w-44" />
              <div className="rounded-xl px-5 py-4 bg-[#041913]/58 border border-[#C8A24A]/38 w-full">
                <BiText
                  text={Q_CONTENT[74].a}
                  role="body"
                  align="center"
                  divider
                  secondaryTone="dark"
                  primaryClassName={`text-[#FAF6EC] ${bodyCls(isMixed, primary, true)}`}
                  secondaryClassName={secBodyCls(secondary, true)}
                  rich={{
                    ar: (
                      <>
                        <span className="font-classical font-bold text-[#EBD69C] ml-1.5">ج :</span>
                        حكم المؤمن الطائع بعد الحساب،{' '}
                        <Kw step={2} subtlePill>دخول الجنة خالداً أبداً</Kw> في{' '}
                        <Kw step={2}>نعيمها المستطاب.</Kw>
                      </>
                    ),
                  }}
                />
              </div>
            </div>
          </PptWipeRTL>

          <PptWipeRTL step={3} className="flex">
            <div className="flex-1 rounded-t-[86px] rounded-b-2xl overflow-hidden bg-gradient-to-b from-[#2B1713] via-[#1C100D] to-[#110907] border-2 border-[#C68B49]/62 shadow-xl p-6.5 flex flex-col items-center text-center justify-between gap-3">
              <div className="flex flex-col items-center gap-2">
                <QuestionMedallion number={75} theme="ember" size="md" />
                <BiText
                  text={{
                    ar: `${qPrefix(75, 'ar')} ${Q_CONTENT[75].q.ar}`,
                    en: `${qPrefix(75, 'en')} ${Q_CONTENT[75].q.en}`,
                    ml: `${qPrefix(75, 'ml')} ${Q_CONTENT[75].q.ml}`,
                  }}
                  role="display"
                  align="center"
                  secondaryTone="ember"
                  primaryClassName={`font-bold text-[#FAF2E8] ${primary === 'ar' ? 'text-[23px]' : 'text-[16px] leading-[1.45]'}`}
                  secondaryClassName="text-[12px] mt-0.5"
                />
              </div>
              <SectionDivider color="#C68B49" width="w-44" />
              <div className="rounded-xl px-5 py-4 bg-[#0F0807]/62 border border-[#C68B49]/35 w-full">
                <BiText
                  text={Q_CONTENT[75].a}
                  role="body"
                  align="center"
                  divider
                  secondaryTone="ember"
                  primaryClassName={`text-[#FAF2E8] ${bodyCls(isMixed, primary, true)}`}
                  secondaryClassName={secBodyCls(secondary, true)}
                  rich={{
                    ar: (
                      <>
                        <span className="font-classical font-bold text-[#EBC38E] ml-1.5">ج :</span>
                        حكم الكافر أو المنافق بعد الحساب،{' '}
                        <Kw step={3} tone="ember" subtlePill>دخول النار خالداً فيها أبداً</Kw> لا يفتر عنه{' '}
                        <Kw step={3} tone="ember">الألم والعذاب.</Kw>
                      </>
                    ),
                  }}
                />
              </div>
            </div>
          </PptWipeRTL>
        </div>

        <PptFadeIn step={4}>
          <button
            type="button"
            disabled={!isInteractive || mode === 'scroll'}
            onClick={() => onGoToSlide?.(18)}
            className="w-full flex items-center justify-between px-4.5 py-2 rounded-lg bg-[#082E23]/8 border border-[#A9832F]/40 text-[#082E23] hover:bg-[#082E23]/14 transition cursor-pointer disabled:cursor-default text-[13px] font-semibold"
          >
            <span>
              {primary === 'ar'
                ? 'الحكم الثالث في الشريحة التالية: حكم المؤمن العاصي بعد الحساب (سؤال ٧٦)'
                : primary === 'ml'
                  ? 'മൂന്നാമത്തെ വിധി അടുത്ത സ്ലൈഡിൽ: പാപിയായ സത്യവിശ്വാസി (ചോദ്യം 76)'
                  : 'Third judgment on next slide: Ruling on the Disobedient Believer (Q76)'}
            </span>
            <ForwardIcon className="w-4 h-4 text-[#7A5610]" />
          </button>
        </PptFadeIn>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 18 — Question 76: Disobedient Believer
   ────────────────────────────────────────────────────────────────────────── */
export const Slide18Q76: React.FC = () => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[17];

  return (
    <SlideFrame
      slideNumber={18}
      totalSlides={TOTAL}
      theme="emerald"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/balance-hall.jpg"
      bgOpacity={0.22}
      scrimClassName="bg-gradient-to-b from-[#041913]/93 via-[#06231A]/89 to-[#03140F]/95"
    >
      <div className="flex flex-col flex-1 justify-between gap-2.5">
        <PptFadeIn step={1} className="text-center">
          <BiText
            text={meta.title}
            role="display"
            align="center"
            secondaryTone="gold"
            primaryClassName={`font-bold text-gold-metallic ${headingCls(isMixed, primary)}`}
            secondaryClassName={secHeadingCls(secondary)}
          />
        </PptFadeIn>

        <PptFloatIn step={2} className="max-w-[920px] mx-auto w-full">
          <QuestionBanner number={76} text={Q_CONTENT[76].q} compact />
        </PptFloatIn>

        <div className="flex flex-col items-center">
          <div className="px-7 py-2 rounded-full bg-[#C8A24A]/18 border border-[#EBD69C]/60 font-bold text-[19px] text-[#FAF0CF]">
            {aPrefix(primary)} {Q_CONTENT[76].root[primary]}
          </div>
          <div className="hidden lg:block w-[2px] h-3.5 bg-[#C8A24A]/55" />
          <div className="hidden lg:block w-[52%] h-[2px] bg-[#C8A24A]/55" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PptAppear step={3}>
            <div className="emerald-glass-card rounded-2xl p-5 border-t-[3.5px] border-t-[#EBD69C] text-center flex flex-col items-center gap-2 h-full">
              <div className="w-9 h-9 rounded-full bg-[#C8A24A]/22 border border-[#EBD69C]/65 flex items-center justify-center text-[#F5E7BE]">
                <ShieldCheck className="w-4.5 h-4.5" />
              </div>
              <BiText
                text={Q_CONTENT[76].branch1}
                role="body"
                align="center"
                divider
                secondaryTone="dark"
                primaryClassName={`text-[#FCF9F3] ${bodyCls(isMixed, primary, true)}`}
                secondaryClassName={secBodyCls(secondary, true)}
                rich={{
                  ar: (
                    <>
                      <Kw step={3} subtlePill>إن غفر الله له</Kw> أن يدخل الجنة{' '}
                      <Kw step={3}>من أول الأمر</Kw> خالداً فيها أبداً،
                    </>
                  ),
                }}
              />
            </div>
          </PptAppear>

          <PptAppear step={3} delay={0.85}>
            <div className="ember-glass-card rounded-2xl p-5 border-t-[3.5px] border-t-[#DEB078] text-center flex flex-col items-center gap-2 h-full">
              <div className="w-9 h-9 rounded-full bg-[#C68B49]/20 border border-[#DEB078]/60 flex items-center justify-center text-[#F5DCBA]">
                <Sparkles className="w-4.5 h-4.5" />
              </div>
              <BiText
                text={Q_CONTENT[76].branch2}
                role="body"
                align="center"
                divider
                secondaryTone="ember"
                primaryClassName={`text-[#FAF2E8] ${bodyCls(isMixed, primary, true)}`}
                secondaryClassName={secBodyCls(secondary, true)}
                rich={{
                  ar: (
                    <>
                      <Kw step={3} tone="ember" subtlePill>وإن لم يغفر له</Kw> أن يعذَّبَ في النار{' '}
                      <Kw step={3} tone="ember">مُدَّةً على مقدار ذنبه،</Kw>
                    </>
                  ),
                }}
              />
            </div>
          </PptAppear>
        </div>

        <div className="flex flex-col items-center">
          <ArrowDown className="w-5 h-5 text-[#EBD69C] mb-1" />
          <PptZoomIn step={4} className="w-full max-w-[840px]">
            <div className="rounded-xl px-7 py-3.5 bg-gradient-to-l from-[#0A3A2C] via-[#10523E] to-[#0A3A2C] border-2 border-[#EBD69C]/72 text-center shadow-xl">
              <BiText
                text={Q_CONTENT[76].final}
                role="display"
                align="center"
                divider
                secondaryTone="gold"
                primaryClassName={`font-bold text-[#FAF2D6] ${
                  primary === 'ar' ? 'text-[27px]' : primary === 'ml' ? 'text-[16px]' : 'text-[22px]'
                }`}
                secondaryClassName="text-[13px] mt-0.5"
                rich={{
                  ar: (
                    <>
                      ثم يخرج منها ويدخل <Kw step={4}>الجنة خالداً فيها أبداً.</Kw>
                    </>
                  ),
                }}
              />
            </div>
          </PptZoomIn>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 19 — Question 77: Paradise
   ────────────────────────────────────────────────────────────────────────── */
export const Slide19Q77: React.FC = () => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[18];

  return (
    <SlideFrame
      slideNumber={19}
      totalSlides={TOTAL}
      theme="emerald"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/kawthar-paradise.jpg"
      bgOpacity={0.56}
      scrimClassName="bg-gradient-to-b from-[#041D17]/82 via-[#062A22]/60 to-[#031612]/88"
    >
      <div className="flex-1 flex flex-col items-center justify-center text-center my-auto">
        <div className="relative w-full max-w-[940px] px-8 sm:px-14 py-8 rounded-t-[160px] rounded-b-3xl bg-[#041D17]/80 backdrop-blur-[4px] border-2 border-[#EBD69C]/68 shadow-2xl">
          <div className="flex flex-col items-center">
            <PptFadeIn step={1} className="flex flex-col items-center mb-2">
              <div className="w-11 h-11 rounded-full bg-[#C8A24A]/20 border border-[#EBD69C]/65 flex items-center justify-center text-[#F5E7BE] mb-1.5">
                <Trees className="w-5.5 h-5.5 stroke-[1.6]" />
              </div>
              <BiText
                text={Q_CONTENT[77].name}
                role="display"
                align="center"
                inline
                secondaryTone="gold"
                primaryClassName={`font-bold text-gold-metallic ${
                  primary === 'ar' ? 'text-[54px] leading-[1.1]' : primary === 'ml' ? 'text-[34px]' : 'text-[48px]'
                }`}
                secondaryClassName="text-[22px] font-semibold"
              />
            </PptFadeIn>

            <PptFloatIn step={2} className="my-2">
              <div className="inline-flex px-6 py-1.5 rounded-full bg-[#0A3A2C]/90 border border-[#DEC072]/58 text-[#FCF9F3]">
                <BiText
                  text={{
                    ar: `${qPrefix(77, 'ar')} ${Q_CONTENT[77].q.ar}`,
                    en: `${qPrefix(77, 'en')} ${Q_CONTENT[77].q.en}`,
                    ml: `${qPrefix(77, 'ml')} ${Q_CONTENT[77].q.ml}`,
                  }}
                  role="display"
                  align="center"
                  inline
                  secondaryTone="gold"
                  primaryClassName={`font-bold ${primary === 'ar' ? 'text-[23px]' : 'text-[17px]'}`}
                  secondaryClassName="text-[13px]"
                />
              </div>
            </PptFloatIn>

            <SectionDivider color="#EBD69C" width="w-56" className="my-3" />

            <PptWipeRTL step={3} className="space-y-2">
              <BiText
                text={Q_CONTENT[77].line1}
                role="display"
                align="center"
                secondaryTone="gold"
                primaryClassName={`font-bold text-[#FAF0CE] ${
                  primary === 'ar' ? 'text-[31px]' : primary === 'ml' ? 'text-[18.5px]' : 'text-[26px]'
                }`}
                secondaryClassName="text-[14px]"
              />
              <BiText
                text={Q_CONTENT[77].line2}
                role="body"
                align="center"
                secondaryTone="dark"
                primaryClassName={`text-[#FCF9F3] ${bodyCls(isMixed, primary)}`}
                secondaryClassName={secBodyCls(secondary)}
              />
            </PptWipeRTL>

            <PptZoomIn step={4} className="mt-4 w-full max-w-[800px]">
              <div className="rounded-xl px-6 py-3 bg-[#C8A24A]/18 border border-[#EBD69C]/65">
                <BiText
                  text={Q_CONTENT[77].line3}
                  role="display"
                  align="center"
                  divider
                  secondaryTone="gold"
                  primaryClassName={`font-bold text-[#FFF7DE] ${
                    primary === 'ar' ? 'text-[25px] leading-[1.5]' : primary === 'ml' ? 'text-[14.5px] leading-[1.58]' : 'text-[20px] leading-[1.35]'
                  }`}
                  secondaryClassName="text-[12.5px] mt-1"
                />
              </div>
            </PptZoomIn>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 20 — Question 78: Hellfire
   ────────────────────────────────────────────────────────────────────────── */
export const Slide20Q78: React.FC = () => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[19];

  return (
    <SlideFrame
      slideNumber={20}
      totalSlides={TOTAL}
      theme="ember"
      section={meta.section}
      questionBadge={meta.questionLabel}
      bgImage="/images/jahannam-solemn.jpg"
      bgOpacity={0.54}
      bgPosition="center 60%"
      scrimClassName="bg-gradient-to-b from-[#0E0807]/84 via-[#170D0B]/66 to-[#0B0605]/92"
    >
      <div className="flex-1 flex flex-col items-center justify-center text-center my-auto">
        <div className="relative w-full max-w-[880px] px-8 sm:px-14 py-10 rounded-2xl bg-[#140B09]/84 backdrop-blur-[4px] border border-[#C68B49]/58 shadow-2xl flex flex-col items-center">
          <PptFadeIn step={1} className="flex flex-col items-center mb-3">
            <div className="w-11 h-11 rounded-full bg-[#C68B49]/16 border border-[#DEB078]/52 flex items-center justify-center text-[#EBC38E] mb-2">
              <Flame className="w-5.5 h-5.5 stroke-[1.5]" />
            </div>
            <BiText
              text={Q_CONTENT[78].name}
              role="display"
              align="center"
              inline
              secondaryTone="ember"
              primaryClassName={`font-bold text-[#F2CFA1] ${
                primary === 'ar' ? 'text-[56px] leading-[1.1]' : primary === 'ml' ? 'text-[34px]' : 'text-[48px]'
              }`}
              secondaryClassName="text-[22px] font-semibold"
            />
          </PptFadeIn>

          <PptFloatIn step={2} className="my-2">
            <div className="inline-flex px-6 py-1.5 rounded-full bg-[#271612]/92 border border-[#C68B49]/55 text-[#FAF2E8]">
              <BiText
                text={{
                  ar: `${qPrefix(78, 'ar')} ${Q_CONTENT[78].q.ar}`,
                  en: `${qPrefix(78, 'en')} ${Q_CONTENT[78].q.en}`,
                  ml: `${qPrefix(78, 'ml')} ${Q_CONTENT[78].q.ml}`,
                }}
                role="display"
                align="center"
                inline
                secondaryTone="ember"
                primaryClassName={`font-bold ${primary === 'ar' ? 'text-[23px]' : 'text-[17px]'}`}
                secondaryClassName="text-[13px]"
              />
            </div>
          </PptFloatIn>

          <SectionDivider color="#C68B49" width="w-56" className="my-4" />

          <PptWipeRTL step={3} className="space-y-4 w-full max-w-[760px]">
            <BiText
              text={Q_CONTENT[78].line1}
              role="display"
              align="center"
              secondaryTone="ember"
              primaryClassName={`font-bold text-[#F6DAB5] ${
                primary === 'ar' ? 'text-[34px]' : primary === 'ml' ? 'text-[20px]' : 'text-[28px]'
              }`}
              secondaryClassName="text-[15px]"
            />
            <div className="rounded-xl px-7 py-4 bg-[#C68B49]/13 border border-[#C68B49]/45">
              <BiText
                text={Q_CONTENT[78].line2}
                role="display"
                align="center"
                divider
                secondaryTone="ember"
                primaryClassName={`font-bold text-[#FBF2E6] ${
                  primary === 'ar' ? (isMixed ? 'text-[24px]' : 'text-[29px]') : bodyCls(isMixed, primary)
                }`}
                secondaryClassName={secBodyCls(secondary)}
              />
            </div>
          </PptWipeRTL>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 21 — Academic Synthesis Comparison Matrix
   ────────────────────────────────────────────────────────────────────────── */
const MATRIX_ROWS: {
  step: number;
  badgeBg: string;
  rowTint: string;
  group: TriText;
  sirat: TriText;
  shafaa: TriText;
  destiny: TriText;
}[] = [
  {
    step: 2,
    badgeBg: 'bg-[#082E23] text-[#F5E7BE] border-[#C8A24A]/65',
    rowTint: 'bg-[#0B3D2E]/[0.05]',
    group: { ar: 'المؤمن الطائع', en: 'Obedient Believer', ml: 'അനുസരണയുള്ള വിശ്വാസി' },
    sirat: {
      ar: 'تثبت عليه أقدامه ويمر إلى الجنة (كالبرق أو كالجواد أو بطيء السير)',
      en: 'Stands firm and crosses to Paradise (like lightning, a steed, or slowly)',
      ml: 'പാദങ്ങൾ ഉറച്ചുനിന്ന് സ്വർഗ്ഗത്തിലേക്ക് കടക്കും (മിന്നൽ / കുതിര / സാവധാനം)',
    },
    shafaa: {
      ar: 'الشفعاء بإذن الله: الأنبياء والأولياء والعلماء العاملون والشهداء',
      en: 'Intercessors: Prophets, Awliyā’, practicing scholars & martyrs',
      ml: 'ശുപാർശക്കാർ: അമ്പിയാക്കൾ, ഔലിയാക്കൾ, പണ്ഡിതർ, ശുഹദാക്കൾ',
    },
    destiny: {
      ar: 'دخول الجنة خالداً أبداً في نعيمها المستطاب',
      en: 'Paradise eternally in delightful bliss',
      ml: 'സ്വർഗ്ഗത്തിൽ ശാശ്വതമായി സുഖാനുഗ്രഹത്തോടെ',
    },
  },
  {
    step: 3,
    badgeBg: 'bg-[#7A5610] text-[#FCF9F3] border-[#EBD69C]/65',
    rowTint: 'bg-[#C8A24A]/[0.08]',
    group: { ar: 'المؤمن العاصي', en: 'Disobedient Believer', ml: 'പാപിയായ വിശ്വാസി' },
    sirat: {
      ar: 'تزلّ عنه أقدام العصاة من المؤمنين فيقعون في النار',
      en: 'Feet of the disobedient slip and fall into the Fire',
      ml: 'പാപികളായ വിശ്വാസികളുടെ പാദങ്ങൾ വഴുതി നരകത്തിൽ വീഴും',
    },
    shafaa: {
      ar: 'يشفع من أذن الله له في بعض المؤمنين العاصين',
      en: 'Permitted intercessors intercede for some of them',
      ml: 'ചിലർക്ക് വേണ്ടി അനുവാദമുള്ളവർ ശുപാർശ ചെയ്യും',
    },
    destiny: {
      ar: 'المغفرة الابتدائية، أو العذاب بقدر الذنب ثم الخلود في الجنة',
      en: 'Forgiven initially, or punished proportionally then eternal Paradise',
      ml: 'ആദ്യം തന്നെ പൊറുക്കൽ, അല്ലെങ്കിൽ ശിക്ഷയ്ക്കു ശേഷം ശാശ്വത സ്വർഗ്ഗം',
    },
  },
  {
    step: 4,
    badgeBg: 'bg-[#281612] text-[#F5DCBA] border-[#C68B49]/65',
    rowTint: 'bg-[#281612]/[0.05]',
    group: { ar: 'الكافر أو المنافق', en: 'Disbeliever / Hypocrite', ml: 'സത്യനിഷേധി / കപടൻ' },
    sirat: {
      ar: 'تزلّ عنه أقدام الكافرين فيقعون في النار',
      en: 'Feet of the disbelievers slip and fall into the Fire',
      ml: 'സത്യനിഷേധികളുടെ പാദങ്ങൾ വഴുതി നരകത്തിൽ വീഴും',
    },
    shafaa: {
      ar: 'لا يشفع أحد في أحد من الكفار ولا يأذن الله بذلك',
      en: 'No intercession whatsoever; Allah does not grant permission',
      ml: 'യാതൊരു ശുപാർശയുമില്ല; അല്ലാഹു അനുവദിക്കില്ല',
    },
    destiny: {
      ar: 'دخول النار خالداً فيها أبداً لا يفتر عنه العذاب',
      en: 'Hellfire eternally with punishment never eased',
      ml: 'ശിക്ഷ ഒരിക്കലും കുറയാത്ത നരകത്തിൽ ശാശ്വതമായി',
    },
  },
];

export const Slide21Summary: React.FC = () => {
  const { primary, secondary, isMixed } = useLanguage();
  const meta = FULL_META[20];

  const cols: TriText[] = [
    { ar: 'الفريق', en: 'Group', ml: 'വിഭാഗം' },
    { ar: 'الصراط (٦٩)', en: 'Bridge (69)', ml: 'സ്വിറാത്വ് (69)' },
    { ar: 'الشفاعة (٧٠–٧٢)', en: 'Intercession (70–72)', ml: 'ശഫാഅത്ത് (70–72)' },
    { ar: 'الحكم والمآل (٧٤–٧٨)', en: 'Ruling (74–78)', ml: 'വിധി (74–78)' },
  ];

  const cellP = primary === 'ar' ? (isMixed ? 'text-[14.5px]' : 'text-[17px]') : 'text-[12px] leading-[1.45]';

  return (
    <SlideFrame slideNumber={21} totalSlides={TOTAL} theme="ivory" section={meta.section} questionBadge={meta.questionLabel}>
      <div className="flex flex-col flex-1 justify-between gap-3.5">
        <PptFadeIn step={1}>
          <BiText
            text={meta.title}
            role="display"
            secondaryTone="ivory"
            primaryClassName={`font-bold text-[#082E23] ${headingCls(isMixed, primary)}`}
            secondaryClassName={secHeadingCls(secondary)}
          />
        </PptFadeIn>

        <div className="flex-1 flex flex-col rounded-2xl overflow-hidden border border-[#A9832F]/45 shadow-lg bg-[#FCF9F3]">
          <div className="grid grid-cols-12 bg-gradient-to-l from-[#082E23] via-[#0B3D2E] to-[#082E23] text-[#F5E7BE] border-b-2 border-[#C8A24A]">
            {cols.map((c, i) => (
              <div key={i} className={`col-span-3 px-4 py-3 font-bold ${fontFor(primary, 'ui')} text-[13.5px] ${i < 3 ? 'border-e border-[#C8A24A]/25' : ''}`}>
                {c[primary]}
              </div>
            ))}
          </div>

          <div className="flex-1 flex flex-col divide-y divide-[#A9832F]/26">
            {MATRIX_ROWS.map((r, idx) => (
              <PptAppear key={idx} step={r.step} className="flex-1 flex">
                <div className={`grid grid-cols-12 w-full items-center ${r.rowTint}`}>
                  <div className="col-span-3 px-4 py-3 h-full flex flex-col justify-center border-e border-[#A9832F]/22">
                    <span className={`inline-block self-start px-3 py-1 rounded-lg border font-bold text-[14.5px] ${r.badgeBg}`}>
                      {r.group[primary]}
                    </span>
                    {isMixed && secondary && (
                      <span className="text-[11px] font-semibold text-[#5C4415] mt-1">
                        {r.group[secondary]}
                      </span>
                    )}
                  </div>
                  <div className="col-span-3 px-4 py-3 h-full flex items-center border-e border-[#A9832F]/22">
                    <BiText text={r.sirat} role="ui" secondaryTone="ivory" primaryClassName={`text-[#0E2920] ${cellP}`} secondaryClassName="text-[10.5px] leading-[1.35] mt-1" />
                  </div>
                  <div className="col-span-3 px-4 py-3 h-full flex items-center border-e border-[#A9832F]/22">
                    <BiText text={r.shafaa} role="ui" secondaryTone="ivory" primaryClassName={`text-[#0E2920] ${cellP}`} secondaryClassName="text-[10.5px] leading-[1.35] mt-1" />
                  </div>
                  <div className="col-span-3 px-4 py-3 h-full flex items-center">
                    <BiText text={r.destiny} role="ui" secondaryTone="ivory" primaryClassName={`font-semibold text-[#082E23] ${cellP}`} secondaryClassName="text-[10.5px] leading-[1.35] mt-1" />
                  </div>
                </div>
              </PptAppear>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 22 — Concluding Slide & Key Lesson
   ────────────────────────────────────────────────────────────────────────── */
const KEY_PILLARS: { title: TriText; desc: TriText }[] = [
  {
    title: { ar: 'التصديق بالغيب', en: 'Faith in the Unseen', ml: 'അദൃശ്യ വിശ്വാസം' },
    desc: {
      ar: 'اليقين بجميع ما ورد في القرآن والحديث عن اليوم الآخر',
      en: 'Certainty in all reports from the Qur’an and Hadith',
      ml: 'ഖുർആനിലും ഹദീസിലും വന്നവയിലെ ദൃഢവിശ്വാസം',
    },
  },
  {
    title: { ar: 'أداء الفرائض والاستقامة', en: 'Uprightness & Duties', ml: 'നേർമാർഗ്ഗവും കടമകളും' },
    desc: {
      ar: 'الثبات في الدنيا على الصراط المستقيم والعمل الصالح',
      en: 'Steadfastness upon the straight path and righteous deeds',
      ml: 'സൽകർമ്മങ്ങളിലും നേർമാർഗ്ഗത്തിലുമുള്ള സ്ഥിരത',
    },
  },
  {
    title: { ar: 'مراقبة الأعمال', en: 'Mindfulness of Deeds', ml: 'കർമ്മങ്ങളിലെ സൂക്ഷ്മത' },
    desc: {
      ar: 'استحضار الحساب والميزان في صغير العمل وكبيره',
      en: 'Remembering the Reckoning and Scale in every deed',
      ml: 'ചെറുതും വലുതുമായ കർമ്മങ്ങളിൽ വിചാരണാബോധം',
    },
  },
];

export const Slide22Conclusion: React.FC<SlideActionProps> = ({
  onGoToSlide,
  onSwitchToSynclo,
}) => {
  const { mode } = useSlideAnimation();
  const { primary, secondary, isMixed } = useLanguage();
  const isInteractive = mode !== 'static';

  return (
    <SlideFrame
      slideNumber={22}
      totalSlides={TOTAL}
      theme="emerald"
      bgImage="/images/hero-dome.jpg"
      bgOpacity={0.42}
      scrimClassName="bg-gradient-to-t from-[#02100C]/95 via-[#052119]/84 to-[#03140F]/92"
      hideChrome
    >
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center my-auto">
        <div className="w-full max-w-[980px] rounded-2xl border border-[#C8A24A]/45 bg-[#041913]/72 backdrop-blur-[4px] px-8 sm:px-12 py-8 shadow-2xl">
          <PptFadeIn step={1} className="flex flex-col items-center">
            <StarRosette size={48} color="#EBD69C" strokeWidth={1.3} filledCore className="mb-2.5" />
            <BiText
              text={{ ar: 'الدرس المستفاد', en: 'Key Lesson', ml: 'പ്രധാന പാഠം' }}
              role="display"
              align="center"
              inline
              secondaryTone="gold"
              primaryClassName={`font-bold text-gold-metallic ${
                primary === 'ar' ? 'text-[44px] leading-tight' : primary === 'ml' ? 'text-[28px]' : 'text-[40px]'
              }`}
              secondaryClassName="text-[20px] font-semibold"
            />
          </PptFadeIn>

          <SectionDivider color="#DEC072" width="w-64" className="mx-auto my-3.5" />

          <PptFloatIn step={2}>
            <BiText
              text={{
                ar: 'إن الإيمان باليوم الآخر تصديقٌ جازم بما أخبر به القرآن والحديث؛ وهو يُثمر في قلب المسلم الاستقامة على الصراط المستقيم، والمحافظة على الفرائض والعمل الصالح، واستحضار الحساب والميزان.',
                en: 'Belief in the Hereafter is firm conviction in what the Qur’an and Hadith convey—inspiring uprightness on the straight path, devotion to obligations and righteous deeds, and mindfulness of the Reckoning and Scale.',
                ml: 'അന്ത്യദിനത്തിലുള്ള വിശ്വാസം ഖുർആനും ഹദീസും അറിയിച്ചവയിലുള്ള ദൃഢവിശ്വാസമാണ്; അത് നേർമാർഗ്ഗത്തിലെ സ്ഥിരതയ്ക്കും നിർബന്ധ കടമകൾ പാലിക്കുന്നതിനും സൽകർമ്മങ്ങൾ വർദ്ധിപ്പിക്കുന്നതിനും വിചാരണാബോധത്തിനും പ്രേരണയാകുന്നു.',
              }}
              role="body"
              align="center"
              divider
              secondaryTone="dark"
              className="max-w-[820px] mx-auto"
              primaryClassName={`text-[#FAF5EA] ${bodyCls(isMixed, primary, true)}`}
              secondaryClassName={secBodyCls(secondary, true)}
            />
          </PptFloatIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-5">
            {KEY_PILLARS.map((pillar, idx) => (
              <PptAppear key={idx} step={3} delay={mode === 'auto' ? 0.68 + idx * 0.1 : idx * 0.06}>
                <div className="rounded-xl px-4 py-3.5 bg-[#072B20]/82 border border-[#C8A24A]/40 text-center h-full">
                  <span className="w-7 h-7 mx-auto mb-1.5 rounded-full bg-[#C8A24A]/22 border border-[#EBD69C]/60 text-[#F5E7BE] font-bold text-[14px] flex items-center justify-center">
                    {formatDigits(idx + 1, primary)}
                  </span>
                  <BiText
                    text={pillar.title}
                    role="display"
                    align="center"
                    secondaryTone="gold"
                    primaryClassName={`font-bold text-[#F5E7BE] ${primary === 'ar' ? 'text-[19.5px]' : 'text-[14.5px]'}`}
                    secondaryClassName="text-[11px]"
                  />
                  <p className="text-[11.5px] text-[#E8DEC8]/78 mt-1 leading-relaxed">
                    {pillar.desc[primary]}
                  </p>
                </div>
              </PptAppear>
            ))}
          </div>

          <PptFadeIn step={4} className="flex flex-col items-center gap-2 pt-1">
            <p className="font-classical font-bold text-[26px] text-[#FAF0CF]">تمَّ بحمد الله تعالى</p>
            {isInteractive && (
              <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
                {onGoToSlide && mode !== 'scroll' && (
                  <button
                    type="button"
                    onClick={() => onGoToSlide(1)}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#C8A24A]/55 bg-[#C8A24A]/14 text-[#F3E2AE] hover:bg-[#C8A24A]/24 text-[13px] font-semibold transition cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{UI_COPY.restartDeck[primary]}</span>
                  </button>
                )}
                {onSwitchToSynclo && (
                  <button
                    type="button"
                    onClick={() => onSwitchToSynclo(1)}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-l from-[#C8A24A] to-[#A9832F] text-[#041913] text-[13px] font-bold hover:brightness-110 transition cursor-pointer"
                  >
                    {UI_COPY.switchToSynclo10[primary]}
                  </button>
                )}
              </div>
            )}
          </PptFadeIn>
        </div>
      </div>
    </SlideFrame>
  );
};
