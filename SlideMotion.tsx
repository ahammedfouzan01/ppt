import React, { createContext, useContext } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

export type AnimationPlaybackMode = 'auto' | 'manual' | 'static' | 'scroll';

interface SlideAnimationContextValue {
  mode: AnimationPlaybackMode;
  visibleStep: number;
  replayKey: number;
}

const SlideAnimationContext = createContext<SlideAnimationContextValue>({
  mode: 'auto',
  visibleStep: 99,
  replayKey: 0,
});

export const SlideAnimationProvider: React.FC<{
  mode: AnimationPlaybackMode;
  visibleStep: number;
  replayKey: number;
  children: React.ReactNode;
}> = ({ mode, visibleStep, replayKey, children }) => (
  <SlideAnimationContext.Provider value={{ mode, visibleStep, replayKey }}>
    {children}
  </SlideAnimationContext.Provider>
);

export function useSlideAnimation() {
  return useContext(SlideAnimationContext);
}

const CLASSIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface BaseMotionProps {
  step?: number;
  delay?: number;
  duration?: number;
  className?: string;
  children: React.ReactNode;
}

function useStepState(step: number, explicitDelay?: number) {
  const { mode, visibleStep, replayKey } = useSlideAnimation();
  const isStatic = mode === 'static';
  const isScroll = mode === 'scroll';
  const isManual = mode === 'manual';
  const isShown = isStatic || isScroll || !isManual || visibleStep >= step;
  const computedDelay =
    isStatic
      ? 0
      : isScroll
        ? Math.min(0.4, Math.max(0, (step - 1) * 0.1))
        : isManual
          ? 0.04
          : explicitDelay !== undefined
            ? explicitDelay
            : Math.max(0, (step - 1) * 0.22 + 0.1);

  return { isStatic, isScroll, isShown, computedDelay, replayKey };
}

/** Fade In — Slide titles, badges, headers, section markers. */
export const PptFadeIn: React.FC<BaseMotionProps> = ({
  step = 1,
  delay,
  duration = 0.6,
  className = '',
  children,
}) => {
  const { isStatic, isScroll, isShown, computedDelay, replayKey } = useStepState(step, delay);

  if (isStatic) return <div className={className}>{children}</div>;

  if (isScroll) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.52, delay: computedDelay, ease: CLASSIC_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      key={`fade-${step}-${replayKey}`}
      initial={{ opacity: 0, scale: 0.985 }}
      animate={isShown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.985 }}
      transition={{ duration, delay: computedDelay, ease: CLASSIC_EASE }}
      className={className}
      style={{ pointerEvents: isShown ? 'auto' : 'none' }}
    >
      {children}
    </motion.div>
  );
};

/** Float In — Buoyant upward entrance for questions and featured headlines. */
export const PptFloatIn: React.FC<BaseMotionProps & { distance?: number }> = ({
  step = 2,
  delay,
  duration = 0.64,
  distance = 20,
  className = '',
  children,
}) => {
  const { isStatic, isScroll, isShown, computedDelay, replayKey } = useStepState(step, delay);

  if (isStatic) return <div className={className}>{children}</div>;

  if (isScroll) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, delay: computedDelay, ease: CLASSIC_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      key={`float-${step}-${replayKey}`}
      initial={{ opacity: 0, y: distance }}
      animate={isShown ? { opacity: 1, y: 0 } : { opacity: 0, y: distance }}
      transition={{ duration, delay: computedDelay, ease: CLASSIC_EASE }}
      className={className}
      style={{ pointerEvents: isShown ? 'auto' : 'none' }}
    >
      {children}
    </motion.div>
  );
};

/** Direction-aware Wipe — Sweeps right-to-left in RTL and left-to-right in LTR. */
export const PptWipeRTL: React.FC<BaseMotionProps> = ({
  step = 3,
  delay,
  duration = 0.68,
  className = '',
  children,
}) => {
  const { dir } = useLanguage();
  const { isStatic, isScroll, isShown, computedDelay, replayKey } = useStepState(step, delay);

  if (isStatic) return <div className={className}>{children}</div>;

  const hiddenClip = dir === 'rtl' ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';

  if (isScroll) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.55, delay: computedDelay, ease: CLASSIC_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      key={`wipe-${dir}-${step}-${replayKey}`}
      initial={{ opacity: 0.15, clipPath: hiddenClip }}
      animate={
        isShown
          ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
          : { opacity: 0, clipPath: hiddenClip }
      }
      transition={{ duration, delay: computedDelay, ease: [0.25, 0.9, 0.3, 1] }}
      className={className}
      style={{ pointerEvents: isShown ? 'auto' : 'none' }}
    >
      {children}
    </motion.div>
  );
};

/** Appear — Crisp sequential directional entrance for bullets, rows, and steps. */
export const PptAppear: React.FC<BaseMotionProps> = ({
  step = 4,
  delay,
  duration = 0.48,
  className = '',
  children,
}) => {
  const { dir } = useLanguage();
  const { isStatic, isScroll, isShown, computedDelay, replayKey } = useStepState(step, delay);

  if (isStatic) return <div className={className}>{children}</div>;

  const offsetX = dir === 'rtl' ? 14 : -14;

  if (isScroll) {
    return (
      <motion.div
        initial={{ opacity: 0, x: offsetX * 0.7 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45, delay: computedDelay, ease: CLASSIC_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      key={`appear-${dir}-${step}-${replayKey}`}
      initial={{ opacity: 0, x: offsetX }}
      animate={isShown ? { opacity: 1, x: 0 } : { opacity: 0, x: offsetX }}
      transition={{ duration, delay: computedDelay, ease: CLASSIC_EASE }}
      className={className}
      style={{ pointerEvents: isShown ? 'auto' : 'none' }}
    >
      {children}
    </motion.div>
  );
};

/** Zoom In — Centered emphasis reveal for Quranic medallions, flow diagrams, and key cards. */
export const PptZoomIn: React.FC<BaseMotionProps> = ({
  step = 4,
  delay,
  duration = 0.58,
  className = '',
  children,
}) => {
  const { isStatic, isScroll, isShown, computedDelay, replayKey } = useStepState(step, delay);

  if (isStatic) return <div className={className}>{children}</div>;

  if (isScroll) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, delay: computedDelay, ease: CLASSIC_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      key={`zoom-${step}-${replayKey}`}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={isShown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
      transition={{ duration, delay: computedDelay, ease: CLASSIC_EASE }}
      className={className}
      style={{ pointerEvents: isShown ? 'auto' : 'none' }}
    >
      {children}
    </motion.div>
  );
};

/** Gold Keyword Emphasis — Highlights complete Arabic/English/Malayalam words without breaking shaping. */
export const Kw: React.FC<{
  children: React.ReactNode;
  tone?: 'dark' | 'ivory' | 'ember';
  step?: number;
  delay?: number;
  subtlePill?: boolean;
}> = ({ children, tone = 'dark', step = 3, delay, subtlePill = false }) => {
  const { isStatic, isScroll, isShown, computedDelay, replayKey } = useStepState(
    step,
    delay !== undefined ? delay : Math.max(0.2, (step - 1) * 0.22 + 0.5)
  );

  const colorClasses =
    tone === 'ivory'
      ? subtlePill
        ? 'text-[#73510D] font-bold bg-[#A9832F]/14 px-1.5 rounded-[4px] border-b border-[#A9832F]/45'
        : 'text-[#876319] font-bold underline decoration-[#A9832F]/55 decoration-[1.5px] underline-offset-[5px]'
      : tone === 'ember'
        ? subtlePill
          ? 'text-[#EBC38E] font-bold bg-[#C68B49]/18 px-1.5 rounded-[4px] border-b border-[#DEB078]/45'
          : 'text-[#ECC38F] font-bold'
        : subtlePill
          ? 'text-[#F2DE9F] font-bold bg-[#C8A24A]/18 px-1.5 rounded-[4px] border-b border-[#EBD69C]/45'
          : 'text-[#EFD996] font-bold';

  if (isStatic || isScroll) {
    return <span className={`inline ${colorClasses}`}>{children}</span>;
  }

  return (
    <motion.span
      key={`kw-${step}-${replayKey}`}
      initial={{ opacity: 0.85 }}
      animate={isShown ? { scale: [0.97, 1.03, 1], opacity: 1 } : { opacity: 0.72 }}
      transition={{ duration: 0.5, delay: computedDelay, ease: CLASSIC_EASE }}
      className={`inline-block origin-center ${colorClasses}`}
    >
      {children}
    </motion.span>
  );
};
