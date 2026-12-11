import React, { useEffect, useRef, useState } from 'react';
import {
  Slide01Cover,
  Slide02Intro,
  Slide03Q60,
  Slide04Q61,
  Slide05Q62Part1,
  Slide06Q62Part2,
  Slide07Q63,
  Slide08Q64,
  Slide09Q65,
  Slide10Q66,
  Slide11Q67,
  type SlideActionProps,
} from './SlidesPart1';
import {
  Slide12Q68,
  Slide13Q69,
  Slide14Q70Q71,
  Slide15Q72,
  Slide16Q73,
  Slide17Q74Q75,
  Slide18Q76,
  Slide19Q77,
  Slide20Q78,
  Slide21Summary,
  Slide22Conclusion,
} from './SlidesPart2';
import {
  Synclo01Cover,
  Synclo02MeaningFlow,
  Synclo03GraveTable,
  Synclo04WisdomRail,
  Synclo05Resurrection,
  Synclo06Reckoning,
  Synclo07Scale,
  Synclo08Sirat,
  Synclo09IntercessionKawthar,
  Synclo10Destiny,
  type DeckSlideProps,
} from './SyncloSlides';
import {
  Pro01Cover,
  Pro02Agenda,
  Pro03Q60,
  Pro04Q61Timeline,
  Pro05Q62Part1,
  Pro06Q62Part2,
  Pro07Q63,
  Pro08Q64Q65,
  Pro09Q66,
  Pro10Q67,
  Pro11Q68,
  Pro12Q69,
  Pro13Q70to73,
  Pro14Q74to76,
  Pro15AbodesClosing,
  type ProSlideProps,
} from './ProSlides';
import { SlideAnimationProvider } from '../components/SlideMotion';
import { useLanguage, type DeckModel } from '../i18n/LanguageContext';

const FULL_SLIDES: Record<number, React.FC<SlideActionProps>> = {
  1: Slide01Cover,
  2: Slide02Intro,
  3: Slide03Q60,
  4: Slide04Q61,
  5: Slide05Q62Part1,
  6: Slide06Q62Part2,
  7: Slide07Q63,
  8: Slide08Q64,
  9: Slide09Q65,
  10: Slide10Q66,
  11: Slide11Q67,
  12: Slide12Q68,
  13: Slide13Q69,
  14: Slide14Q70Q71,
  15: Slide15Q72,
  16: Slide16Q73,
  17: Slide17Q74Q75,
  18: Slide18Q76,
  19: Slide19Q77,
  20: Slide20Q78,
  21: Slide21Summary,
  22: Slide22Conclusion,
};

const PRO_SLIDES: Record<number, React.FC<ProSlideProps>> = {
  1: Pro01Cover,
  2: Pro02Agenda,
  3: Pro03Q60,
  4: Pro04Q61Timeline,
  5: Pro05Q62Part1,
  6: Pro06Q62Part2,
  7: Pro07Q63,
  8: Pro08Q64Q65,
  9: Pro09Q66,
  10: Pro10Q67,
  11: Pro11Q68,
  12: Pro12Q69,
  13: Pro13Q70to73,
  14: Pro14Q74to76,
  15: Pro15AbodesClosing,
};

const SYNCLO_SLIDES: Record<number, React.FC<DeckSlideProps>> = {
  1: Synclo01Cover,
  2: Synclo02MeaningFlow,
  3: Synclo03GraveTable,
  4: Synclo04WisdomRail,
  5: Synclo05Resurrection,
  6: Synclo06Reckoning,
  7: Synclo07Scale,
  8: Synclo08Sirat,
  9: Synclo09IntercessionKawthar,
  10: Synclo10Destiny,
};

export const SlideRenderer: React.FC<{
  model: DeckModel;
  slideId: number;
  onGoToSlide?: (slideId: number) => void;
  onSwitchModelSlide?: (nextModel: DeckModel, targetSlideId: number) => void;
  onExportPptx?: () => void;
  onEnterFullscreen?: () => void;
}> = ({
  model,
  slideId,
  onGoToSlide,
  onSwitchModelSlide,
  onExportPptx,
  onEnterFullscreen,
}) => {
  if (model === 'pro') {
    const Comp = PRO_SLIDES[slideId] ?? Pro01Cover;
    return (
      <Comp
        onGoToSlide={onGoToSlide}
        onExportPptx={onExportPptx}
        onEnterFullscreen={onEnterFullscreen}
      />
    );
  }

  if (model === 'synclo') {
    const Comp = SYNCLO_SLIDES[slideId] ?? Synclo01Cover;
    return (
      <Comp
        onGoToSlide={onGoToSlide}
        onOpenFullSlide={
          onSwitchModelSlide ? (fullId) => onSwitchModelSlide('full', fullId) : undefined
        }
        onExportPptx={onExportPptx}
      />
    );
  }

  const Comp = FULL_SLIDES[slideId] ?? Slide01Cover;
  return (
    <Comp
      onGoToSlide={onGoToSlide}
      onSwitchToSynclo={
        onSwitchModelSlide ? (synId) => onSwitchModelSlide('synclo', synId) : undefined
      }
    />
  );
};

export const ScaledSlideThumbnail: React.FC<{ model: DeckModel; slideId: number }> = React.memo(
  ({ model, slideId }) => {
    const { dir } = useLanguage();
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(0.24);

    useEffect(() => {
      const el = wrapperRef.current;
      if (!el) return;
      const update = () => {
        const w = el.clientWidth;
        if (w > 0) setScale(w / 1280);
      };
      update();
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);

    return (
      <div
        ref={wrapperRef}
        className="relative w-full aspect-[16/9] overflow-hidden bg-[#041913] pointer-events-none select-none"
      >
        <div
          style={{
            width: 1280,
            height: 720,
            transform: `scale(${scale})`,
            transformOrigin: dir === 'rtl' ? 'top right' : 'top left',
          }}
          className={`absolute top-0 ${dir === 'rtl' ? 'right-0' : 'left-0'}`}
        >
          <SlideAnimationProvider mode="static" visibleStep={99} replayKey={0}>
            <SlideRenderer model={model} slideId={slideId} />
          </SlideAnimationProvider>
        </div>
      </div>
    );
  }
);
ScaledSlideThumbnail.displayName = 'ScaledSlideThumbnail';
