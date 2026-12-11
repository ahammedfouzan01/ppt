import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { PRO_CHAPTERS } from '../data/content';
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

export type ProSurface = 'light' | 'dark';

interface ProSlideCanvasProps {
  slideNumber: number;
  totalSlides?: number;
  surface: ProSurface;
  chapterIndex?: number;
  questionBadge?: TriText;
  bgImage?: string;
  bgOpacity?: number;
  bgPosition?: string;
  scrimClassName?: string;
  hideChrome?: boolean;
  fullBleed?: boolean;
  onGoToSlide?: (slideId: number) => void;
  children: React.ReactNode;
}

export const ProSlideCanvas: React.FC<ProSlideCanvasProps> = ({
  slideNumber,
  totalSlides = 15,
  surface,
  chapterIndex,
  questionBadge,
  bgImage,
  bgOpacity = 0.35,
  bgPosition = 'center center',
  scrimClassName,
  hideChrome = false,
  fullBleed = false,
  onGoToSlide,
  children,
}) => {
  const { mode } = useSlideAnimation();
  const { dir, primary, isMixed, langMode } = useLanguage();
  const isStatic = mode === 'static';
  const isScroll = mode === 'scroll';
  const isDark = surface === 'dark';

  const outerMainRef = useRef<HTMLElement>(null);
  const innerMeasureRef = useRef<HTMLDivElement>(null);
  const [fitScale, setFitScale] = useState(1);

  useLayoutEffect(() => {
    if (isScroll || fullBleed) {
      setFitScale(1);
      return;
    }
    const outer = outerMainRef.current;
    const inner = innerMeasureRef.current;
    if (!outer || !inner) return;

    const measure = () => {
      const style = window.getComputedStyle(outer);
      const padT = parseFloat(style.paddingTop) || 0;
      const padB = parseFloat(style.paddingBottom) || 0;
      const availH = outer.clientHeight - padT - padB;
      const neededH = inner.scrollHeight;
      if (availH > 0 && neededH > availH + 2) {
        setFitScale(Math.max(0.68, (availH - 2) / neededH));
      } else {
        setFitScale(1);
      }
    };

    measure();
    const raf = requestAnimationFrame(measure);
    const tid = setTimeout(measure, 150);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(tid);
    };
  }, [isScroll, fullBleed, langMode, slideNumber, isMixed, totalSlides]);

  const progressPct = (slideNumber / totalSlides) * 100;
  const tickColor = isDark ? 'border-[#D4B363]/55' : 'border-[#B08A34]/50';

  return (
    <div
      dir={dir}
      className={`relative select-text ${
        isDark
          ? 'bg-[#041E17] text-[#F7F3EA]'
          : 'bg-[#FAF8F3] text-[#0D261E]'
      } ${
        isScroll
          ? 'w-full min-h-[610px] lg:min-h-[680px] rounded-xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.42)] border border-[#B8923A]/28 flex flex-col'
          : 'w-[1280px] h-[720px] overflow-hidden'
      }`}
    >
      {/* Subtle architectural gradient wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse at 18% 12%, rgba(16, 82, 62, 0.34) 0%, rgba(4, 30, 23, 0) 58%), linear-gradient(155deg, #062920 0%, #041E17 55%, #02140F 100%)'
            : 'linear-gradient(160deg, #FDFCF9 0%, #F8F5ED 58%, #F1ECE0 100%)',
        }}
      />

      {/* Ultra-restrained background Islamic line lattice */}
      <div
        className={`absolute inset-0 pointer-events-none ${
          isDark ? 'pattern-islamic-dark opacity-50' : 'pattern-islamic-ivory opacity-40'
        }`}
      />

      {/* Optional background photography */}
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
            initial={{ scale: 1.03, opacity: 0 }}
            animate={{ scale: 1, opacity: bgOpacity }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            style={{ objectPosition: bgPosition }}
          />
        ))}

      {scrimClassName && <div className={`absolute inset-0 pointer-events-none ${scrimClassName}`} />}

      {/* Razor-thin top progress rail */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-[#B8923A]/16 z-30 pointer-events-none">
        <div
          className="h-full transition-all duration-500"
          style={{
            width: `${progressPct}%`,
            background: 'linear-gradient(90deg, #9C7622 0%, #DFC072 60%, #B8923A 100%)',
          }}
        />
      </div>

      {/* Minimal Swiss-Islamic corner registration ticks (quiet precision) */}
      {!fullBleed && (
        <>
          <span className={`absolute top-4 start-4 w-3.5 h-3.5 border-t-[1.5px] border-s-[1.5px] ${tickColor} pointer-events-none z-20`} />
          <span className={`absolute top-4 end-4 w-3.5 h-3.5 border-t-[1.5px] border-e-[1.5px] ${tickColor} pointer-events-none z-20`} />
          <span className={`absolute bottom-4 start-4 w-3.5 h-3.5 border-b-[1.5px] border-s-[1.5px] ${tickColor} pointer-events-none z-20`} />
          <span className={`absolute bottom-4 end-4 w-3.5 h-3.5 border-b-[1.5px] border-e-[1.5px] ${tickColor} pointer-events-none z-20`} />
        </>
      )}

      {/* Clean Executive Header with 5-Chapter Interactive Breadcrumb */}
      {!hideChrome && (
        <header
          className={`${
            isScroll
              ? 'relative z-20 mx-7 sm:mx-12 mt-6 pb-3 flex flex-wrap items-center justify-between gap-3 border-b'
              : 'absolute top-[22px] inset-x-[48px] h-[42px] flex items-center justify-between z-20 border-b pb-2'
          } ${isDark ? 'border-[#D8B86A]/20' : 'border-[#082E23]/12'}`}
        >
          {/* Brand diamond + compact series title */}
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="w-2.5 h-2.5 rotate-45 bg-[#B8923A] inline-block shrink-0" />
            <span
              className={`${fontFor(primary, primary === 'ar' ? 'display' : 'ui')} font-bold text-[14px] tracking-wide ${
                isDark ? 'text-[#F1E2B8]' : 'text-[#06281F]'
              }`}
            >
              {UI_COPY.brandShort[primary]}
            </span>
          </div>

          {/* Interactive 5-Chapter Ribbon */}
          <nav
            aria-label="Chapters"
            className="hidden md:flex items-center gap-1 lg:gap-1.5"
          >
            {PRO_CHAPTERS.map((ch) => {
              const active = chapterIndex === ch.index;
              const passed = chapterIndex !== undefined && ch.index < chapterIndex;
              return (
                <button
                  key={ch.index}
                  type="button"
                  disabled={isStatic || !onGoToSlide}
                  onClick={() => onGoToSlide?.(ch.startSlideId)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] ${fontFor(
                    primary,
                    'ui'
                  )} font-semibold transition cursor-pointer disabled:cursor-default ${
                    active
                      ? isDark
                        ? 'bg-[#D4B363] text-[#041E17]'
                        : 'bg-[#06281F] text-[#F5E7BE]'
                      : passed
                        ? isDark
                          ? 'text-[#DFC072]/85 hover:bg-white/6'
                          : 'text-[#082E23]/75 hover:bg-[#082E23]/6'
                        : isDark
                          ? 'text-[#E8DFCC]/45 hover:text-[#E8DFCC]/80'
                          : 'text-[#0D261E]/42 hover:text-[#0D261E]/75'
                  }`}
                >
                  <span className="font-serif-en text-[11px] opacity-85">{ch.roman}</span>
                  <span>{ch.short[primary]}</span>
                </button>
              );
            })}
          </nav>

          {/* Reference Question Tag */}
          {questionBadge && (
            <span
              className={`${fontFor(
                primary,
                'ui'
              )} text-[11.5px] font-bold tracking-wider px-2.5 py-0.5 rounded border shrink-0 ${
                isDark
                  ? 'border-[#D4B363]/48 text-[#EBD69C] bg-[#0B3D2E]/55'
                  : 'border-[#B8923A]/48 text-[#73510D] bg-[#B8923A]/10'
              }`}
            >
              {questionBadge[primary]}
            </span>
          )}
        </header>
      )}

      {/* Main Content Area */}
      <main
        ref={outerMainRef}
        className={`relative z-10 w-full flex flex-col ${
          fullBleed
            ? isScroll
              ? 'flex-1'
              : 'h-full'
            : isScroll
              ? hideChrome
                ? 'flex-1 px-7 sm:px-14 py-10 justify-center'
                : 'flex-1 px-7 sm:px-12 py-6 sm:py-7'
              : hideChrome
                ? 'h-full px-[56px] py-[44px]'
                : 'h-full pt-[78px] pb-[48px] px-[48px]'
        }`}
      >
        {isScroll || fullBleed ? (
          <div className="flex-1 flex flex-col w-full h-full">{children}</div>
        ) : (
          <div
            ref={innerMeasureRef}
            className="w-full flex flex-col"
            style={
              fitScale < 0.995
                ? {
                    transform: `scale(${fitScale})`,
                    transformOrigin: 'top center',
                    width: `${(100 / fitScale).toFixed(3)}%`,
                    marginInline: `${(((fitScale - 1) / (2 * fitScale)) * 100).toFixed(3)}%`,
                  }
                : { height: '100%' }
            }
          >
            {children}
          </div>
        )}
      </main>

      {/* Quiet Museum Monograph Footer */}
      {!hideChrome && (
        <footer
          className={`${
            isScroll
              ? 'relative z-20 mx-7 sm:mx-12 mb-5 pt-2 flex items-center justify-between border-t'
              : 'absolute bottom-[18px] inset-x-[48px] h-[24px] flex items-center justify-between z-20 border-t pt-1.5'
          } ${isDark ? 'border-[#D8B86A]/15' : 'border-[#082E23]/10'}`}
        >
          <span
            className={`${fontFor(primary, 'ui')} text-[11px] truncate ${
              isDark ? 'text-[#E8DFCC]/50' : 'text-[#0D261E]/52'
            }`}
          >
            {UI_COPY.brandFooter[primary]}
          </span>
          <span
            className={`font-serif-en font-semibold text-[13px] tracking-widest tabular-nums shrink-0 ${
              isDark ? 'text-[#DFC072]' : 'text-[#7A5610]'
            }`}
          >
            {formatDigits(slideNumber, primary, true)}
            <span className="opacity-35 mx-1">/</span>
            <span className="opacity-55">{formatDigits(totalSlides, primary, true)}</span>
          </span>
        </footer>
      )}
    </div>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   Precision Slide Title Block with Oversized Watermark Index
   ────────────────────────────────────────────────────────────────────────── */
export const ProSectionHeader: React.FC<{
  index: number;
  eyebrow: TriText;
  title: TriText;
  surface?: ProSurface;
  className?: string;
}> = ({ index, eyebrow, title, surface = 'light', className = '' }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const isDark = surface === 'dark';

  const titleSize =
    primary === 'ar'
      ? isMixed
        ? 'text-[27px] leading-[1.26]'
        : 'text-[34px] leading-[1.2]'
      : primary === 'ml'
        ? isMixed
          ? 'text-[17.5px] leading-[1.38]'
          : 'text-[21px] leading-[1.4]'
        : isMixed
          ? 'text-[24px] leading-[1.16]'
          : 'text-[30px] leading-[1.14]';

  const secSize =
    secondary === 'ml'
      ? 'text-[13px] font-semibold mt-0.5'
      : secondary === 'en'
        ? 'text-[16px] italic mt-0.5'
        : 'text-[18px] mt-0.5';

  return (
    <div className={`flex items-start justify-between gap-4 ${className}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-6 h-[2px] bg-[#B8923A] inline-block shrink-0" />
          <span
            className={`${fontFor(primary, 'ui')} text-[11px] font-bold uppercase tracking-[0.14em] ${
              isDark ? 'text-[#DFC072]' : 'text-[#876319]'
            }`}
          >
            {eyebrow[primary]}
          </span>
        </div>
        <BiText
          text={title}
          role="display"
          secondaryTone={isDark ? 'gold' : 'ivory'}
          primaryClassName={`font-bold ${isDark ? 'text-[#FAF6EC]' : 'text-[#06281F]'} ${titleSize}`}
          secondaryClassName={secSize}
        />
      </div>

      <span
        aria-hidden="true"
        className={`hidden sm:block font-serif-en font-semibold text-[48px] leading-[0.82] select-none shrink-0 tabular-nums ${
          isDark ? 'text-[#DFC072]/16' : 'text-[#06281F]/10'
        }`}
      >
        {String(index).padStart(2, '0')}
      </span>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   Architectural Question Datum Strip
   ────────────────────────────────────────────────────────────────────────── */
export const ProQuestionStrip: React.FC<{
  number: number;
  text: TriText;
  rich?: Partial<Record<BaseLang, React.ReactNode>>;
  surface?: ProSurface;
  className?: string;
}> = ({ number, text, rich, surface = 'light', className = '' }) => {
  const { primary, secondary, isMixed } = useLanguage();
  const isDark = surface === 'dark';

  const pCls =
    primary === 'ar'
      ? isMixed
        ? 'text-[18px] leading-[1.46]'
        : 'text-[21px] leading-[1.52]'
      : primary === 'ml'
        ? isMixed
          ? 'text-[13px] leading-[1.48]'
          : 'text-[15px] leading-[1.55]'
        : isMixed
          ? 'text-[15px] leading-[1.35]'
          : 'text-[17.5px] leading-[1.4]';

  return (
    <div
      className={`flex items-center gap-3.5 px-4 py-2.5 rounded-lg border-s-[3px] border-s-[#B8923A] border ${
        isDark
          ? 'bg-[#082F24]/82 border-[#D4B363]/28 text-[#FAF6EC]'
          : 'bg-white/92 border-[#082E23]/12 text-[#06281F] shadow-[0_2px_10px_rgba(6,40,31,0.04)]'
      } ${className}`}
    >
      <span
        className={`w-9 h-9 shrink-0 rounded font-serif-en font-bold text-[15px] flex items-center justify-center ${
          isDark ? 'bg-[#D4B363] text-[#041E17]' : 'bg-[#06281F] text-[#F5E7BE]'
        }`}
      >
        {formatDigits(number, primary)}
      </span>
      <div className="flex-1 min-w-0">
        <p
          dir={langDir(primary)}
          className={`${fontFor(primary, primary === 'ar' ? 'display' : 'ui')} font-bold ${
            primary === 'ar' ? 'text-right' : 'text-left'
          } ${pCls}`}
        >
          <span className={`${isDark ? 'text-[#DFC072]' : 'text-[#8A6418]'} me-1.5`}>
            {qPrefix(number, primary)}
          </span>
          {rich?.[primary] ?? text[primary]}
        </p>
        {isMixed && secondary && (
          <p
            dir={langDir(secondary)}
            className={`${fontFor(secondary, 'ui')} font-medium mt-0.5 pt-0.5 border-t ${
              isDark
                ? 'border-[#D4B363]/18 text-[#EAE0CA]/82'
                : 'border-[#082E23]/10 text-[#234A3D]/84'
            } ${secondary === 'ar' ? 'text-right text-[14.5px]' : secondary === 'ml' ? 'text-left text-[11.5px] leading-[1.45]' : 'text-left text-[13px]'}`}
          >
            <span className="font-semibold opacity-80 me-1.5">{qPrefix(number, secondary)}</span>
            {rich?.[secondary] ?? text[secondary]}
          </p>
        )}
      </div>
    </div>
  );
};
