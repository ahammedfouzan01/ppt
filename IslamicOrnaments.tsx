import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useSlideAnimation } from './SlideMotion';
import {
  BiText,
  fontFor,
  formatDigits,
  langDir,
  qPrefix,
  UI_COPY,
  useLanguage,
  type BaseLang,
  type TriText,
} from '../i18n/LanguageContext';

export type SlideTheme = 'emerald' | 'ivory' | 'ember';

export function toArabicDigits(value: number | string, padTwo = false): string {
  return formatDigits(value, 'ar', padTwo);
}

export const StarRosette: React.FC<{
  size?: number;
  color?: string;
  className?: string;
  strokeWidth?: number;
  filledCore?: boolean;
}> = ({
  size = 64,
  color = '#C8A24A',
  className = '',
  strokeWidth = 1.2,
  filledCore = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <polygon
      points="50,4 61.5,24 84,16 76,38.5 96,50 76,61.5 84,84 61.5,76 50,96 38.5,76 16,84 24,61.5 4,50 24,38.5 16,16 38.5,24"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="miter"
    />
    <rect
      x="23"
      y="23"
      width="54"
      height="54"
      stroke={color}
      strokeWidth={strokeWidth * 0.85}
      opacity="0.72"
    />
    <rect
      x="23"
      y="23"
      width="54"
      height="54"
      transform="rotate(45 50 50)"
      stroke={color}
      strokeWidth={strokeWidth * 0.85}
      opacity="0.72"
    />
    <circle cx="50" cy="50" r="18" stroke={color} strokeWidth={strokeWidth * 0.8} opacity="0.82" />
    <circle
      cx="50"
      cy="50"
      r="7"
      stroke={color}
      strokeWidth={strokeWidth * 0.9}
      fill={filledCore ? color : 'none'}
      fillOpacity={filledCore ? 0.25 : 0}
    />
  </svg>
);

export const CornerFiligree: React.FC<{
  position: 'tr' | 'tl' | 'br' | 'bl';
  color?: string;
  size?: number;
}> = ({ position, color = '#C8A24A', size = 40 }) => {
  const transformMap = {
    tl: '',
    tr: 'scale(-1, 1)',
    bl: 'scale(1, -1)',
    br: 'scale(-1, -1)',
  };
  const posClassMap = {
    tl: 'top-[16px] left-[16px]',
    tr: 'top-[16px] right-[16px]',
    bl: 'bottom-[16px] left-[16px]',
    br: 'bottom-[16px] right-[16px]',
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={`absolute pointer-events-none z-20 ${posClassMap[position]}`}
      style={{ transform: transformMap[position] }}
      aria-hidden="true"
    >
      <path d="M2 46V12C2 6.477 6.477 2 12 2H46" stroke={color} strokeWidth="1.35" strokeOpacity="0.76" />
      <path d="M8 40V16C8 11.582 11.582 8 16 8H40" stroke={color} strokeWidth="0.8" strokeOpacity="0.44" />
      <polygon points="8,8 15,8 12,12 8,15" fill={color} fillOpacity="0.58" />
      <circle cx="2" cy="2" r="2" fill={color} fillOpacity="0.8" />
    </svg>
  );
};

export const SectionDivider: React.FC<{
  color?: string;
  width?: string;
  className?: string;
}> = ({ color = '#C8A24A', width = 'w-64', className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${width} ${className}`} aria-hidden="true">
    <span
      className="h-[1px] flex-1"
      style={{ background: `linear-gradient(to left, ${color}, transparent)` }}
    />
    <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
      <rect x="6" y="6" width="8" height="8" transform="rotate(45 10 10)" stroke={color} strokeWidth="1.2" />
      <rect x="6" y="6" width="8" height="8" stroke={color} strokeWidth="1" opacity="0.7" />
      <circle cx="10" cy="10" r="1.8" fill={color} />
    </svg>
    <span
      className="h-[1px] flex-1"
      style={{ background: `linear-gradient(to right, ${color}, transparent)` }}
    />
  </div>
);

export const QuestionMedallion: React.FC<{
  number: number;
  theme?: SlideTheme;
  size?: 'sm' | 'md' | 'lg';
}> = ({ number, theme = 'emerald', size = 'md' }) => {
  const { primary } = useLanguage();
  const dims =
    size === 'sm' ? 'w-11 h-11 text-[17px]' : size === 'lg' ? 'w-15 h-15 text-[24px]' : 'w-12 h-12 text-[19px]';

  const stroke =
    theme === 'ember' ? '#DEB078' : theme === 'ivory' ? '#8A6418' : '#EBD69C';
  const fill =
    theme === 'ember'
      ? 'rgba(198,139,73,0.16)'
      : theme === 'ivory'
        ? '#082E23'
        : 'rgba(200,162,74,0.16)';
  const textColor = theme === 'ember' ? 'text-[#F5DCBA]' : 'text-[#F5E7BE]';

  return (
    <div className={`relative shrink-0 flex items-center justify-center ${dims}`}>
      <svg viewBox="0 0 60 60" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <rect x="10" y="10" width="40" height="40" fill={fill} stroke={stroke} strokeWidth="1.4" />
        <rect
          x="10"
          y="10"
          width="40"
          height="40"
          transform="rotate(45 30 30)"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.4"
        />
        <circle cx="30" cy="30" r="18" stroke={stroke} strokeWidth="0.75" strokeOpacity="0.6" fill="none" />
      </svg>
      <span
        className={`relative z-10 font-bold leading-none ${
          primary === 'ar' ? 'font-classical pt-0.5' : 'font-serif-en'
        } ${textColor}`}
      >
        {formatDigits(number, primary)}
      </span>
    </div>
  );
};

export const QuestionBanner: React.FC<{
  number: number;
  text: TriText;
  rich?: Partial<Record<BaseLang, React.ReactNode>>;
  theme?: SlideTheme;
  compact?: boolean;
  suffixLabel?: TriText;
}> = ({ number, text, rich, theme = 'emerald', compact = false, suffixLabel }) => {
  const { primary, secondary, isMixed } = useLanguage();

  const containerStyle =
    theme === 'ivory'
      ? 'bg-gradient-to-r from-[#082E23] via-[#0B3D2E] to-[#082E23] border border-[#C8A24A]/65 text-[#FCF9F3] shadow-[0_10px_26px_rgba(8,46,35,0.16)]'
      : theme === 'ember'
        ? 'bg-gradient-to-r from-[#2A1713]/95 via-[#1F110E]/92 to-[#2A1713]/90 border border-[#C68B49]/55 text-[#FAF2E7] shadow-[0_12px_28px_rgba(0,0,0,0.42)]'
        : 'bg-gradient-to-r from-[#0E4A38]/92 via-[#093427]/90 to-[#06241B]/90 border border-[#C8A24A]/55 text-[#FCF9F3] shadow-[0_12px_28px_rgba(0,0,0,0.34)]';

  const accentBar = theme === 'ember' ? 'bg-[#DEB078]' : 'bg-[#D8B45E]';
  const prefixColor = theme === 'ember' ? 'text-[#EBC38E]' : 'text-[#EBD69C]';

  const pSize =
    primary === 'ar'
      ? isMixed
        ? compact
          ? 'text-[19px] leading-[1.45]'
          : 'text-[21.5px] leading-[1.48]'
        : compact
          ? 'text-[22px] leading-[1.55]'
          : 'text-[25.5px] leading-[1.55]'
      : primary === 'ml'
        ? isMixed
          ? 'text-[14.5px] leading-[1.52]'
          : compact
            ? 'text-[16.5px] leading-[1.58]'
            : 'text-[18.5px] leading-[1.6]'
        : isMixed
          ? 'text-[16.5px] leading-[1.38]'
          : compact
            ? 'text-[18.5px] leading-[1.42]'
            : 'text-[21px] leading-[1.42]';

  const sSize =
    secondary === 'ml'
      ? 'text-[13px] leading-[1.52]'
      : secondary === 'en'
        ? 'text-[14.5px] leading-[1.38]'
        : 'text-[17px] leading-[1.45]';

  return (
    <div
      className={`relative rounded-xl overflow-hidden flex items-center gap-3.5 ${containerStyle} ${
        compact || isMixed ? 'px-5 py-2.5' : 'px-6 py-3.5'
      }`}
    >
      <div className={`absolute top-0 start-0 bottom-0 w-1.5 ${accentBar}`} />
      <QuestionMedallion
        number={number}
        theme={theme === 'ivory' ? 'emerald' : theme}
        size={compact || isMixed ? 'sm' : 'md'}
      />
      <div className="flex-1 min-w-0">
        <p
          dir={langDir(primary)}
          className={`${fontFor(primary, primary === 'en' ? 'ui' : 'display')} font-bold text-[#FCF9F3] ${
            primary === 'ar' ? 'text-right' : 'text-left'
          } ${pSize}`}
        >
          <span className={`${prefixColor} me-1.5`}>{qPrefix(number, primary)}</span>
          {rich?.[primary] ?? text[primary]}
        </p>

        {isMixed && secondary && (
          <p
            dir={langDir(secondary)}
            className={`${fontFor(secondary, 'ui')} font-medium text-[#F1E6CE]/86 mt-1 pt-1 border-t border-[#C8A24A]/22 ${
              secondary === 'ar' ? 'text-right' : 'text-left'
            } ${sSize}`}
          >
            <span className={`${prefixColor}/90 me-1.5 font-semibold`}>
              {qPrefix(number, secondary)}
            </span>
            {rich?.[secondary] ?? text[secondary]}
          </p>
        )}
      </div>
      {suffixLabel && (
        <span className="shrink-0 text-[11.5px] font-sans-ar font-semibold tracking-wide px-3 py-1 rounded-full border border-[#C8A24A]/45 bg-[#C8A24A]/15 text-[#F1DFAA]">
          {suffixLabel[primary]}
        </span>
      )}
    </div>
  );
};

export const QuranVerseFrame: React.FC<{
  intro?: TriText;
  verseAr: string;
  verseEn: string;
  verseMl: string;
  surahLabel?: TriText;
  trailingPunct?: string;
  theme?: SlideTheme;
  size?: 'sm' | 'md' | 'lg';
}> = ({
  intro,
  verseAr,
  verseEn,
  verseMl,
  surahLabel,
  trailingPunct = '',
  theme = 'emerald',
  size = 'lg',
}) => {
  const { primary, secondary, isMixed } = useLanguage();
  const isIvory = theme === 'ivory';
  const boxCls = isIvory
    ? 'bg-gradient-to-b from-[#082E23] to-[#051E17] border-[#C8A24A]/70 text-[#F8EBC7]'
    : 'bg-gradient-to-b from-[#0C4131]/92 to-[#051E17]/95 border-[#DEC072]/65 text-[#F9EECA]';

  const padCls =
    size === 'sm' ? 'px-5 py-2.5' : size === 'md' || isMixed ? 'px-6 py-3' : 'px-8 py-4';

  const arTextSize =
    size === 'sm'
      ? 'text-[19px] leading-[1.65]'
      : size === 'md' || isMixed
        ? 'text-[22px] leading-[1.68]'
        : 'text-[27px] leading-[1.78]';

  const trMap: Record<BaseLang, string> = { ar: verseAr, en: verseEn, ml: verseMl };
  const showArabicAlways = primary !== 'ar';
  const translationLangs: BaseLang[] = [];
  if (primary !== 'ar') translationLangs.push(primary);
  if (secondary && secondary !== 'ar') translationLangs.push(secondary);

  return (
    <div
      className={`relative rounded-xl border ${boxCls} ${padCls} text-center shadow-[0_14px_34px_rgba(0,0,0,0.3)]`}
    >
      <div className="absolute inset-[5px] rounded-[8px] border border-[#C8A24A]/28 pointer-events-none" />
      <div className="relative z-10 flex flex-col items-center">
        {intro && (
          <BiText
            text={intro}
            role="ui"
            align="center"
            inline
            secondaryTone="gold"
            primaryClassName="text-[13.5px] font-medium text-[#DEC072]"
            secondaryClassName="text-[12px]"
            className="mb-1"
          />
        )}

        {/* Authentic Arabic Quranic text is always preserved */}
        <p dir="rtl" className={`font-classical font-bold text-[#FAF0CE] ${arTextSize}`}>
          <span className="text-[#D8B45E] ml-1">﴿</span>
          {verseAr}
          <span className="text-[#D8B45E] mr-1">﴾</span>
          {primary === 'ar' && trailingPunct && (
            <span className="text-[#D8B45E]">{trailingPunct}</span>
          )}
        </p>

        {translationLangs.length > 0 && (
          <div
            className={`w-full mt-1.5 pt-1.5 border-t border-[#C8A24A]/24 ${
              translationLangs.length === 2
                ? 'grid grid-cols-1 md:grid-cols-2 gap-2.5 items-center text-center'
                : 'space-y-1'
            }`}
          >
            {translationLangs.map((lang) => (
              <p
                key={lang}
                dir="ltr"
                className={`${fontFor(lang, lang === 'en' ? 'display' : 'body')} ${
                  lang === 'en'
                    ? `${showArabicAlways && !isMixed ? 'text-[18.5px]' : 'text-[15.5px]'} italic text-[#F5E8C3]`
                    : `${showArabicAlways && !isMixed ? 'text-[14.5px]' : 'text-[12.5px]'} leading-[1.58] text-[#F5E8C3]`
                }`}
              >
                {trMap[lang]}
              </p>
            ))}
          </div>
        )}

        {surahLabel && (
          <span className="mt-1.5 text-[11px] font-sans-ar tracking-wider text-[#DEC072]/80">
            <BiText text={surahLabel} role="ui" inline align="center" secondaryTone="gold" />
          </span>
        )}
      </div>
    </div>
  );
};

export const BalanceSymbol: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 280 92" fill="none" className={className} aria-hidden="true">
    <line x1="26" y1="30" x2="254" y2="30" stroke="#A9832F" strokeWidth="1.7" />
    <line x1="60" y1="26" x2="220" y2="26" stroke="#C8A24A" strokeWidth="0.7" strokeOpacity="0.65" />
    <line x1="140" y1="12" x2="140" y2="82" stroke="#876319" strokeWidth="1.9" />
    <path d="M112 82H168L158 74H122L112 82Z" fill="#0B3D2E" stroke="#C8A24A" strokeWidth="1.2" />
    <rect
      x="131"
      y="21"
      width="18"
      height="18"
      transform="rotate(45 140 30)"
      fill="#0B3D2E"
      stroke="#C8A24A"
      strokeWidth="1.4"
    />
    <circle cx="140" cy="30" r="3.5" fill="#EBD69C" />
    <circle cx="140" cy="10" r="3" fill="#C8A24A" />
    <circle cx="254" cy="30" r="3" fill="#A9832F" />
    <line x1="254" y1="33" x2="234" y2="62" stroke="#A9832F" strokeWidth="0.95" />
    <line x1="254" y1="33" x2="274" y2="62" stroke="#A9832F" strokeWidth="0.95" />
    <path
      d="M229 62H279C274 72 265 76 254 76C243 76 234 72 229 62Z"
      fill="#0B3D2E"
      stroke="#C8A24A"
      strokeWidth="1.2"
    />
    <circle cx="26" cy="30" r="3" fill="#A9832F" />
    <line x1="26" y1="33" x2="6" y2="62" stroke="#A9832F" strokeWidth="0.95" />
    <line x1="26" y1="33" x2="46" y2="62" stroke="#A9832F" strokeWidth="0.95" />
    <path
      d="M1 62H51C46 72 37 76 26 76C15 76 6 72 1 62Z"
      fill="#271612"
      stroke="#C68B49"
      strokeWidth="1.2"
    />
  </svg>
);

interface SlideFrameProps {
  slideNumber: number;
  totalSlides: number;
  theme: SlideTheme;
  section?: TriText;
  questionBadge?: TriText;
  bgImage?: string;
  bgOpacity?: number;
  bgPosition?: string;
  scrimClassName?: string;
  hideChrome?: boolean;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export const SlideFrame: React.FC<SlideFrameProps> = ({
  slideNumber,
  totalSlides,
  theme,
  section,
  questionBadge,
  bgImage,
  bgOpacity = 0.28,
  bgPosition = 'center center',
  scrimClassName,
  hideChrome = false,
  headerAction,
  children,
}) => {
  const { mode } = useSlideAnimation();
  const { dir, primary, secondary, isMixed, langMode } = useLanguage();
  const isStatic = mode === 'static';
  const isScroll = mode === 'scroll';

  const outerMainRef = useRef<HTMLElement>(null);
  const innerMeasureRef = useRef<HTMLDivElement>(null);
  const [contentFitScale, setContentFitScale] = useState(1);

  // Guard fixed 1280×720 stage slides against subtle overflow in bilingual/Malayalam modes
  useLayoutEffect(() => {
    if (isScroll) {
      setContentFitScale(1);
      return;
    }
    const outer = outerMainRef.current;
    const inner = innerMeasureRef.current;
    if (!outer || !inner) return;

    const measure = () => {
      const style = window.getComputedStyle(outer);
      const padTop = parseFloat(style.paddingTop) || 0;
      const padBottom = parseFloat(style.paddingBottom) || 0;
      const availH = outer.clientHeight - padTop - padBottom;
      const neededH = inner.scrollHeight;
      if (availH > 0 && neededH > availH + 2) {
        setContentFitScale(Math.max(0.68, (availH - 2) / neededH));
      } else {
        setContentFitScale(1);
      }
    };

    measure();
    const raf = requestAnimationFrame(measure);
    const tId = setTimeout(measure, 160);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(tId);
    };
  }, [isScroll, langMode, slideNumber, isMixed, totalSlides]);

  const baseBg =
    theme === 'ivory'
      ? 'bg-gradient-to-br from-[#FCF9F3] via-[#F6F0E4] to-[#EDE3CE] text-[#0E2920]'
      : theme === 'ember'
        ? 'bg-gradient-to-br from-[#1C100D] via-[#120A08] to-[#0B0605] text-[#FAF2E8]'
        : 'bg-gradient-to-br from-[#0A3A2C] via-[#06241B] to-[#03140F] text-[#F8F3E8]';

  const patternCls =
    theme === 'ivory'
      ? 'pattern-islamic-ivory synclo-paper-grain'
      : theme === 'ember'
        ? 'pattern-islamic-ember'
        : 'pattern-islamic-dark';

  const cornerColor =
    theme === 'ivory' ? '#A9832F' : theme === 'ember' ? '#C68B49' : '#C8A24A';

  const borderOuter =
    theme === 'ivory'
      ? 'border-[#A9832F]/34'
      : theme === 'ember'
        ? 'border-[#C68B49]/32'
        : 'border-[#C8A24A]/34';

  const progressPct = (slideNumber / totalSlides) * 100;

  return (
    <div
      dir={dir}
      className={`relative select-text ${baseBg} ${
        isScroll
          ? 'w-full min-h-[600px] lg:min-h-[680px] rounded-2xl overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.48)] border border-[#C8A24A]/32 flex flex-col'
          : 'w-[1280px] h-[720px] overflow-hidden'
      }`}
    >
      {/* Background photographic layer */}
      {bgImage &&
        (isStatic || isScroll ? (
          <img
            src={bgImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            style={{ opacity: bgOpacity, objectPosition: bgPosition }}
          />
        ) : (
          <motion.img
            src={bgImage}
            alt=""
            aria-hidden="true"
            initial={{ scale: 1.04, opacity: 0 }}
            animate={{ scale: 1, opacity: bgOpacity }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            style={{ objectPosition: bgPosition }}
          />
        ))}

      {/* Atmospheric scrim */}
      {scrimClassName ? (
        <div className={`absolute inset-0 pointer-events-none ${scrimClassName}`} />
      ) : theme === 'ivory' ? (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(255,252,246,0.72) 0%, rgba(246,240,228,0.22) 60%, rgba(215,197,160,0.26) 100%)',
          }}
        />
      ) : theme === 'ember' ? (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 42%, rgba(28,15,12,0.26) 0%, rgba(12,6,5,0.82) 78%, rgba(8,4,3,0.94) 100%)',
          }}
        />
      ) : (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 25%, rgba(16,82,62,0.18) 0%, rgba(4,25,19,0.68) 72%, rgba(2,14,10,0.88) 100%)',
          }}
        />
      )}

      {/* Islamic geometric pattern */}
      <div className={`absolute inset-0 pointer-events-none ${patternCls}`} />

      {/* Inset double hairline architectural frame */}
      <div
        className={`absolute inset-[16px] rounded-[6px] border ${borderOuter} pointer-events-none z-20`}
      />
      <div
        className={`absolute inset-[22px] rounded-[4px] border ${
          theme === 'ivory'
            ? 'border-[#A9832F]/16'
            : theme === 'ember'
              ? 'border-[#C68B49]/16'
              : 'border-[#C8A24A]/16'
        } pointer-events-none z-20`}
      />

      <CornerFiligree position="tr" color={cornerColor} size={38} />
      <CornerFiligree position="tl" color={cornerColor} size={38} />
      <CornerFiligree position="br" color={cornerColor} size={38} />
      <CornerFiligree position="bl" color={cornerColor} size={38} />

      {/* Running Header */}
      {!hideChrome && (
        <header
          className={`${
            isScroll
              ? 'relative z-20 mx-7 sm:mx-12 mt-7 pb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-current/12'
              : 'absolute top-[30px] inset-x-[48px] h-[40px] flex items-center justify-between z-20 border-b border-current/10 pb-2'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <StarRosette size={22} color={cornerColor} strokeWidth={1.6} filledCore />
            {section && (
              <div className="flex items-baseline gap-2 min-w-0 truncate">
                <span
                  dir={langDir(primary)}
                  className={`${fontFor(primary, 'ui')} font-semibold text-[13.5px] sm:text-[14.5px] truncate ${
                    theme === 'ivory'
                      ? 'text-[#0B3D2E]'
                      : theme === 'ember'
                        ? 'text-[#EBC38E]'
                        : 'text-[#EBD69C]'
                  }`}
                >
                  {section[primary]}
                </span>
                {isMixed && secondary ? (
                  <span
                    dir={langDir(secondary)}
                    className={`${fontFor(secondary, 'ui')} text-[12px] truncate hidden sm:inline ${
                      theme === 'ivory'
                        ? 'text-[#7B5A16]/80'
                        : theme === 'ember'
                          ? 'text-[#E6D5C0]/65'
                          : 'text-[#E8DEC8]/65'
                    }`}
                  >
                    · {section[secondary]}
                  </span>
                ) : primary === 'ar' ? (
                  <span
                    dir="ltr"
                    className={`font-serif-en italic text-[14px] tracking-wide truncate hidden sm:inline ${
                      theme === 'ivory'
                        ? 'text-[#7B5A16]/80'
                        : theme === 'ember'
                          ? 'text-[#E6D5C0]/56'
                          : 'text-[#E8DEC8]/56'
                    }`}
                  >
                    {section.en}
                  </span>
                ) : null}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {headerAction}
            {questionBadge && (
              <span
                className={`${fontFor(primary, 'ui')} text-[12px] sm:text-[12.5px] font-semibold px-3 py-0.5 rounded-full border ${
                  theme === 'ivory'
                    ? 'bg-[#0B3D2E]/8 border-[#A9832F]/45 text-[#0B3D2E]'
                    : theme === 'ember'
                      ? 'bg-[#C68B49]/14 border-[#C68B49]/45 text-[#F1CEA0]'
                      : 'bg-[#C8A24A]/14 border-[#C8A24A]/45 text-[#F2E0A6]'
                }`}
              >
                {questionBadge[primary]}
              </span>
            )}
          </div>
        </header>
      )}

      {/* Main Content Stage */}
      <main
        ref={outerMainRef}
        className={`relative z-10 w-full flex flex-col ${
          isScroll
            ? hideChrome
              ? 'flex-1 px-7 sm:px-14 py-10 sm:py-12 justify-center'
              : 'flex-1 px-7 sm:px-12 py-6 sm:py-8'
            : hideChrome
              ? 'h-full px-[62px] py-[48px]'
              : 'h-full pt-[82px] pb-[54px] px-[50px]'
        }`}
      >
        {isScroll ? (
          <div className="flex-1 flex flex-col w-full">{children}</div>
        ) : (
          <div
            ref={innerMeasureRef}
            className="w-full flex flex-col"
            style={
              contentFitScale < 0.995
                ? {
                    transform: `scale(${contentFitScale})`,
                    transformOrigin: 'top center',
                    width: `${(100 / contentFitScale).toFixed(3)}%`,
                    marginInline: `${(((contentFitScale - 1) / (2 * contentFitScale)) * 100).toFixed(3)}%`,
                  }
                : { height: '100%' }
            }
          >
            {children}
          </div>
        )}
      </main>

      {/* Running Footer */}
      {!hideChrome && (
        <footer
          className={`${
            isScroll
              ? 'relative z-20 mx-7 sm:mx-12 mb-6 pt-2 flex items-center justify-between gap-3 border-t border-current/10'
              : 'absolute bottom-[26px] inset-x-[48px] flex items-center justify-between z-20'
          }`}
        >
          <span
            className={`${fontFor(primary, primary === 'ar' ? 'display' : 'ui')} text-[12px] sm:text-[13px] truncate ${
              theme === 'ivory'
                ? 'text-[#0B3D2E]/70'
                : theme === 'ember'
                  ? 'text-[#E8D8C3]/56'
                  : 'text-[#EFE6D2]/58'
            }`}
          >
            {UI_COPY.brandFooter[primary]}
          </span>

          <div className="flex items-center gap-3 shrink-0">
            <div
              className={`hidden sm:block w-[108px] h-[2.5px] rounded-full overflow-hidden ${
                theme === 'ivory' ? 'bg-[#A9832F]/20' : 'bg-[#C8A24A]/20'
              }`}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progressPct}%`,
                  background:
                    theme === 'ember'
                      ? 'linear-gradient(to left, #EBC38E, #A86D31)'
                      : 'linear-gradient(to left, #EBD69C, #A9832F)',
                }}
              />
            </div>
            <span
              className={`${
                primary === 'ar' ? 'font-classical' : 'font-serif-en'
              } font-bold text-[14.5px] tabular-nums ${
                theme === 'ivory'
                  ? 'text-[#73510D]'
                  : theme === 'ember'
                    ? 'text-[#EBC38E]'
                    : 'text-[#EBD69C]'
              }`}
            >
              {formatDigits(slideNumber, primary, true)}
              <span className="opacity-45 mx-1">/</span>
              <span className="opacity-65">{formatDigits(totalSlides, primary, true)}</span>
            </span>
          </div>
        </footer>
      )}
    </div>
  );
};
