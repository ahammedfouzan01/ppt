import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  GalleryVerticalEnd,
  Keyboard,
  Languages,
  LayoutGrid,
  List,
  Maximize2,
  Minimize2,
  MousePointerClick,
  Presentation,
  Printer,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { getMetaListForModel, mapSlideBetweenModels } from './data/content';
import { SlideRenderer } from './slides/SlideRenderer';
import {
  SlideAnimationProvider,
  type AnimationPlaybackMode,
} from './components/SlideMotion';
import {
  fontFor,
  formatDigits,
  LANGUAGE_OPTIONS,
  LanguageProvider,
  UI_COPY,
  useLanguage,
  type DeckModel,
} from './i18n/LanguageContext';
import {
  PresenterPanel,
  ShortcutsModal,
  SlideGridModal,
  TableOfContentsDrawer,
} from './components/DeckOverlays';
import { ExportPptxModal } from './components/ExportPptxModal';

const STAGE_W = 1280;
const STAGE_H = 720;

function PresentationShell() {
  const {
    langMode,
    setLangMode,
    primary,
    dir,
    deckModel,
    setDeckModel,
    viewLayout,
    setViewLayout,
  } = useLanguage();

  const slides = getMetaListForModel(deckModel);
  const totalSlides = slides.length;
  const isRtl = dir === 'rtl';

  const [currentSlideId, setCurrentSlideId] = useState<number>(1);
  const [direction, setDirection] = useState<number>(1);
  const [playbackMode, setPlaybackMode] = useState<AnimationPlaybackMode>('auto');
  const [visibleStep, setVisibleStep] = useState<number>(99);
  const [replayKey, setReplayKey] = useState<number>(0);

  const [tocOpen, setTocOpen] = useState(false);
  const [gridOpen, setGridOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [isPresenting, setIsPresenting] = useState(false);
  const [fsHudVisible, setFsHudVisible] = useState(true);
  const [isPrinting, setIsPrinting] = useState(false);
  const [hoverSlideId, setHoverSlideId] = useState<number | null>(null);

  const shellRef = useRef<HTMLDivElement>(null);
  const stageAreaRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const hadNativeFsRef = useRef(false);
  const prevLayoutRef = useRef<'stage' | 'scroll' | null>(null);
  const hudTimerRef = useRef<number | null>(null);
  const [scale, setScale] = useState<number>(0.82);

  const bumpFsHud = useCallback(() => {
    setFsHudVisible(true);
    if (hudTimerRef.current !== null) {
      window.clearTimeout(hudTimerRef.current);
    }
    hudTimerRef.current = window.setTimeout(() => {
      setFsHudVisible(false);
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (hudTimerRef.current !== null) window.clearTimeout(hudTimerRef.current);
    };
  }, []);

  const safeSlideId = Math.max(1, Math.min(totalSlides, currentSlideId));
  const currentMeta = slides[safeSlideId - 1] ?? slides[0];

  // Clamp slide index if switching from 22-slide to 10-slide model
  useEffect(() => {
    if (currentSlideId > totalSlides) {
      setCurrentSlideId(totalSlides);
    }
  }, [currentSlideId, totalSlides]);

  const effectiveLayout = isPresenting ? 'stage' : viewLayout;

  // Fit 1280×720 stage slide cleanly inside viewport (edge-to-edge in Full-Screen mode)
  useEffect(() => {
    if (effectiveLayout !== 'stage') return;
    const el = stageAreaRef.current;
    if (!el) return;

    const recalc = () => {
      const padX = isPresenting ? 0 : 30;
      const padY = isPresenting ? 0 : 18;
      const availW = Math.max(240, el.clientWidth - padX);
      const availH = Math.max(135, el.clientHeight - padY);
      setScale(Math.min(availW / STAGE_W, availH / STAGE_H));
    };

    recalc();
    const raf = requestAnimationFrame(recalc);
    const ro = new ResizeObserver(recalc);
    ro.observe(el);
    window.addEventListener('resize', recalc);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', recalc);
    };
  }, [isPresenting, notesOpen, effectiveLayout]);

  // Sync when user exits native browser/OS Fullscreen via Esc
  useEffect(() => {
    const doc = document as Document & { webkitFullscreenElement?: Element | null };
    const onFsChange = () => {
      const active = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
      if (active) {
        hadNativeFsRef.current = true;
        setIsPresenting(true);
      } else if (hadNativeFsRef.current) {
        hadNativeFsRef.current = false;
        setIsPresenting(false);
        if (prevLayoutRef.current) {
          setViewLayout(prevLayoutRef.current);
          prevLayoutRef.current = null;
        }
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange as EventListener);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange as EventListener);
    };
  }, [setViewLayout]);

  // Unmount print container once browser print dialog concludes
  useEffect(() => {
    const onAfterPrint = () => setIsPrinting(false);
    window.addEventListener('afterprint', onAfterPrint);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, []);

  // Track active slide softly while browsing in vertical scroll view
  useEffect(() => {
    if (viewLayout !== 'scroll') return;
    const root = scrollContainerRef.current;
    if (!root) return;

    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-scroll-slide]'));
    if (cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestId: number | null = null;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestId = Number((entry.target as HTMLElement).dataset.scrollSlide);
          }
        }
        if (bestId) setCurrentSlideId(bestId);
      },
      { root, threshold: [0.25, 0.5, 0.75] }
    );

    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, [viewLayout, deckModel]);

  const scrollToCard = useCallback((slideId: number) => {
    requestAnimationFrame(() => {
      const target = scrollContainerRef.current?.querySelector<HTMLElement>(
        `[data-scroll-slide="${slideId}"]`
      );
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const goToSlide = useCallback(
    (targetId: number, startAtFinalStep = false) => {
      const clamped = Math.max(1, Math.min(totalSlides, targetId));
      setDirection(clamped >= safeSlideId ? 1 : -1);
      setCurrentSlideId(clamped);
      const targetMeta = slides[clamped - 1];
      setVisibleStep(
        playbackMode === 'manual' ? (startAtFinalStep ? targetMeta.totalSteps : 1) : 99
      );
      setReplayKey((k) => k + 1);
      if (viewLayout === 'scroll') {
        scrollToCard(clamped);
      }
    },
    [totalSlides, safeSlideId, slides, playbackMode, viewLayout, scrollToCard]
  );

  const handleSwitchModel = useCallback(
    (nextModel: DeckModel, explicitSlideId?: number) => {
      if (nextModel === deckModel && explicitSlideId === undefined) return;
      const mappedId = explicitSlideId ?? mapSlideBetweenModels(currentMeta, nextModel);
      const targetList = getMetaListForModel(nextModel);
      const clamped = Math.max(1, Math.min(targetList.length, mappedId));
      setDeckModel(nextModel);
      setCurrentSlideId(clamped);
      setVisibleStep(playbackMode === 'manual' ? 1 : 99);
      setReplayKey((k) => k + 1);
      if (viewLayout === 'scroll') {
        setTimeout(() => scrollToCard(clamped), 60);
      }
    },
    [deckModel, currentMeta, setDeckModel, playbackMode, viewLayout, scrollToCard]
  );

  const handleNext = useCallback(() => {
    if (effectiveLayout === 'stage' && playbackMode === 'manual' && visibleStep < currentMeta.totalSteps) {
      setVisibleStep((s) => s + 1);
      return;
    }
    if (safeSlideId < totalSlides) {
      goToSlide(safeSlideId + 1, false);
    }
  }, [effectiveLayout, playbackMode, visibleStep, currentMeta.totalSteps, safeSlideId, totalSlides, goToSlide]);

  const handlePrev = useCallback(() => {
    if (effectiveLayout === 'stage' && playbackMode === 'manual' && visibleStep > 1) {
      setVisibleStep((s) => s - 1);
      return;
    }
    if (safeSlideId > 1) {
      goToSlide(safeSlideId - 1, true);
    }
  }, [effectiveLayout, playbackMode, visibleStep, safeSlideId, goToSlide]);

  const handleReplay = useCallback(() => {
    setVisibleStep(playbackMode === 'manual' ? 1 : 99);
    setReplayKey((k) => k + 1);
  }, [playbackMode]);

  const togglePlaybackMode = useCallback(
    (nextMode?: AnimationPlaybackMode) => {
      const target = nextMode ?? (playbackMode === 'auto' ? 'manual' : 'auto');
      setPlaybackMode(target);
      setVisibleStep(target === 'manual' ? 1 : 99);
      setReplayKey((k) => k + 1);
    },
    [playbackMode]
  );

  const enterFullscreen = useCallback(async () => {
    if (viewLayout === 'scroll') {
      prevLayoutRef.current = 'scroll';
    }
    setNotesOpen(false);
    setTocOpen(false);
    setGridOpen(false);
    setShortcutsOpen(false);
    setIsPresenting(true);
    bumpFsHud();

    const target = (shellRef.current ?? document.documentElement) as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
      msRequestFullscreen?: () => Promise<void> | void;
    };
    try {
      if (target.requestFullscreen) {
        await target.requestFullscreen();
      } else if (target.webkitRequestFullscreen) {
        await target.webkitRequestFullscreen();
      } else if (target.msRequestFullscreen) {
        await target.msRequestFullscreen();
      }
    } catch {
      // Sandboxed iframes & iOS Safari gracefully stay in full-viewport theater presentation mode
    }
  }, [viewLayout, bumpFsHud]);

  const exitFullscreen = useCallback(async () => {
    setIsPresenting(false);
    hadNativeFsRef.current = false;
    if (prevLayoutRef.current) {
      const restore = prevLayoutRef.current;
      prevLayoutRef.current = null;
      setViewLayout(restore);
    }
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };
    try {
      if (doc.fullscreenElement && doc.exitFullscreen) {
        await doc.exitFullscreen();
      } else if (doc.webkitFullscreenElement && doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen();
      }
    } catch {
      // Ignore if already exited
    }
  }, [setViewLayout]);

  const toggleFullscreen = useCallback(() => {
    if (isPresenting) exitFullscreen();
    else enterFullscreen();
  }, [isPresenting, enterFullscreen, exitFullscreen]);

  const handlePrint = useCallback(() => {
    setIsPrinting(true);
    setTimeout(() => window.print(), 420);
  }, []);

  // Direction-aware keyboard shortcuts + 1–6 quick language switcher
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'Escape') {
        if (tocOpen || gridOpen || shortcutsOpen || exportOpen) {
          setTocOpen(false);
          setGridOpen(false);
          setShortcutsOpen(false);
          setExportOpen(false);
        } else if (isPresenting) {
          exitFullscreen();
        }
        return;
      }

      if (tocOpen || gridOpen || shortcutsOpen || exportOpen) return;

      if (e.key >= '1' && e.key <= '6') {
        const chosen = LANGUAGE_OPTIONS[Number(e.key) - 1];
        if (chosen) {
          e.preventDefault();
          setLangMode(chosen.id);
        }
        return;
      }

      switch (e.key) {
        case 'ArrowLeft':
          if (effectiveLayout === 'stage') {
            e.preventDefault();
            if (isRtl) handleNext();
            else handlePrev();
          }
          break;
        case 'ArrowRight':
          if (effectiveLayout === 'stage') {
            e.preventDefault();
            if (isRtl) handlePrev();
            else handleNext();
          }
          break;
        case 'ArrowDown':
        case 'PageDown':
          if (effectiveLayout === 'stage') {
            e.preventDefault();
            handleNext();
          }
          break;
        case 'ArrowUp':
        case 'PageUp':
          if (effectiveLayout === 'stage') {
            e.preventDefault();
            handlePrev();
          }
          break;
        case ' ':
          if (effectiveLayout === 'stage') {
            e.preventDefault();
            handleNext();
          }
          break;
        case 'Home':
          if (effectiveLayout === 'stage') {
            e.preventDefault();
            goToSlide(1);
          }
          break;
        case 'End':
          if (effectiveLayout === 'stage') {
            e.preventDefault();
            goToSlide(totalSlides);
          }
          break;
        case 'r':
        case 'R':
          e.preventDefault();
          handleReplay();
          break;
        case 'm':
        case 'M':
          if (viewLayout === 'stage') {
            e.preventDefault();
            togglePlaybackMode();
          }
          break;
        case 'i':
        case 'I':
          e.preventDefault();
          setTocOpen((v) => !v);
          break;
        case 'g':
        case 'G':
          e.preventDefault();
          setGridOpen((v) => !v);
          break;
        case 'n':
        case 'N':
          if (viewLayout === 'stage') {
            e.preventDefault();
            setNotesOpen((v) => !v);
          }
          break;
        case 'e':
        case 'E':
          e.preventDefault();
          setExportOpen((v) => !v);
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        case '?':
          e.preventDefault();
          setShortcutsOpen((v) => !v);
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    tocOpen,
    gridOpen,
    shortcutsOpen,
    exportOpen,
    isPresenting,
    exitFullscreen,
    setLangMode,
    viewLayout,
    effectiveLayout,
    isRtl,
    handleNext,
    handlePrev,
    goToSlide,
    totalSlides,
    handleReplay,
    togglePlaybackMode,
    toggleFullscreen,
  ]);

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (playbackMode !== 'manual') return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    handleNext();
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 54) return;
    if (isRtl) {
      if (delta > 0) handleNext();
      else handlePrev();
    } else {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;
  const hoverMeta = hoverSlideId ? slides[hoverSlideId - 1] : null;
  const isAtVeryStart = safeSlideId === 1 && (playbackMode === 'auto' || visibleStep <= 1);
  const isAtVeryEnd =
    safeSlideId === totalSlides &&
    (playbackMode === 'auto' || visibleStep >= currentMeta.totalSteps);

  const singleLangs = LANGUAGE_OPTIONS.filter((o) => o.group === 'single');
  const mixLangs = LANGUAGE_OPTIONS.filter((o) => o.group === 'mix');

  const slideSlideX = (isEnter: boolean) => {
    const sign = isRtl ? -1 : 1;
    return isEnter ? direction * sign * 18 : direction * -sign * 14;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={shellRef}
        dir={dir}
        onMouseMove={isPresenting ? bumpFsHud : undefined}
        className={`overflow-hidden flex flex-col text-[#F6F1E6] no-print ${
          isPresenting
            ? 'fixed inset-0 z-50 bg-[#010806]'
            : 'relative h-screen w-screen bg-[#020D0A]'
        } ${fontFor(primary, 'ui')}`}
      >
        {/* Ambient radial emerald theater backdrop */}
        {!isPresenting && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 50% 45%, rgba(11, 61, 46, 0.24) 0%, rgba(2, 13, 10, 0.94) 74%)',
            }}
          />
        )}

        {/* Top Chrome: Hidden completely during Full-Screen Presentation Mode */}
        {!isPresenting && (
        <header className="relative z-30 shrink-0 bg-[#03150F]/95 backdrop-blur-md border-b border-[#C8A24A]/24">
          <div className="px-3 sm:px-5 h-12 flex items-center justify-between gap-2">
            {/* Start cluster: Index, Grid, Model Switch (10 Synclo vs 22 Full), View Switch (Slides vs Scroll) */}
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setTocOpen(true)}
                title={`${UI_COPY.indexBtn[primary]} (I)`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#082E23] border border-[#C8A24A]/42 text-[#F5E7BE] hover:bg-[#0C4030] text-[12px] font-semibold transition cursor-pointer shrink-0"
              >
                <List className="w-3.5 h-3.5 text-[#EBD69C]" />
                <span className="hidden sm:inline">{UI_COPY.indexBtn[primary]}</span>
              </button>

              <button
                type="button"
                onClick={() => setGridOpen(true)}
                title={`${UI_COPY.gridBtn[primary]} (G)`}
                className="inline-flex items-center gap-1.5 px-2 py-1.5 rounded-lg border border-[#C8A24A]/28 bg-[#051F17] text-[#EFE6D2] hover:border-[#DEC072]/60 text-[12px] font-medium transition cursor-pointer shrink-0"
              >
                <LayoutGrid className="w-3.5 h-3.5 text-[#DEC072]" />
                <span className="hidden lg:inline">{UI_COPY.gridBtn[primary]}</span>
              </button>

              {/* Deck Model Selector: Pro 15 (Default) · Editorial 10 · Full 22 */}
              <div className="flex items-center p-0.5 rounded-lg bg-[#020D0A] border border-[#C8A24A]/36 shrink-0">
                {(
                  [
                    { id: 'pro', label: UI_COPY.modelPro[primary] },
                    { id: 'synclo', label: UI_COPY.modelSynclo[primary] },
                    { id: 'full', label: UI_COPY.modelFull[primary] },
                  ] as const
                ).map((m) => {
                  const active = deckModel === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleSwitchModel(m.id)}
                      aria-pressed={active}
                      className={`px-2 sm:px-2.5 py-1 rounded-md text-[10.5px] sm:text-[11.5px] font-bold transition cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-gradient-to-l from-[#DFC072] to-[#B8923A] text-[#041E17] shadow-sm'
                          : 'text-[#E6DAC0]/68 hover:text-[#F5E7BE]'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>

              {/* View Layout toggle: 16:9 Stage Slides vs Vertical Synclo Scroll Feed */}
              <div className="flex items-center p-0.5 rounded-lg bg-[#020D0A] border border-[#C8A24A]/28 shrink-0">
                <button
                  type="button"
                  onClick={() => setViewLayout('stage')}
                  aria-pressed={viewLayout === 'stage'}
                  title={UI_COPY.viewStage[primary]}
                  className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                    viewLayout === 'stage'
                      ? 'bg-[#0B3D2E] text-[#F5E7BE] border border-[#C8A24A]/45'
                      : 'text-[#E6DAC0]/62 hover:text-[#F5E7BE]'
                  }`}
                >
                  <Presentation className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                  <span className="hidden md:inline">{UI_COPY.viewStage[primary]}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewLayout('scroll');
                    setTimeout(() => scrollToCard(safeSlideId), 80);
                  }}
                  aria-pressed={viewLayout === 'scroll'}
                  title={UI_COPY.viewScroll[primary]}
                  className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                    viewLayout === 'scroll'
                      ? 'bg-[#0B3D2E] text-[#F5E7BE] border border-[#C8A24A]/45'
                      : 'text-[#E6DAC0]/62 hover:text-[#F5E7BE]'
                  }`}
                >
                  <GalleryVerticalEnd className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                  <span className="hidden md:inline">{UI_COPY.viewScroll[primary]}</span>
                </button>
              </div>
            </div>

            {/* End cluster: Animation controls, Notes, PDF, Shortcuts, Fullscreen */}
            <div className="flex items-center gap-1.5 shrink-0">
              {viewLayout === 'stage' && (
                <>
                  <div
                    className="hidden sm:flex items-center p-0.5 rounded-lg bg-[#020D0A] border border-[#C8A24A]/28"
                    title="Auto / On Click (M)"
                  >
                    <button
                      type="button"
                      onClick={() => togglePlaybackMode('auto')}
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                        playbackMode === 'auto'
                          ? 'bg-[#0B3D2E] text-[#F5E7BE] border border-[#C8A24A]/45'
                          : 'text-[#E6DAC0]/62 hover:text-[#F5E7BE]'
                      }`}
                    >
                      <Sparkles className="w-3 h-3" />
                      <span className="hidden lg:inline">{UI_COPY.autoMode[primary]}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePlaybackMode('manual')}
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                        playbackMode === 'manual'
                          ? 'bg-[#0B3D2E] text-[#F5E7BE] border border-[#C8A24A]/45'
                          : 'text-[#E6DAC0]/62 hover:text-[#F5E7BE]'
                      }`}
                    >
                      <MousePointerClick className="w-3 h-3" />
                      <span className="hidden lg:inline">{UI_COPY.manualMode[primary]}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleReplay}
                    title={`${UI_COPY.replay[primary]} (R)`}
                    className="p-1.5 rounded-lg border border-[#C8A24A]/26 bg-[#051F17] text-[#EBD69C] hover:border-[#DEC072]/60 transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setNotesOpen((v) => !v)}
                    title={`${UI_COPY.notes[primary]} (N)`}
                    className={`p-1.5 sm:px-2.5 rounded-lg border transition inline-flex items-center gap-1.5 text-[11.5px] font-medium cursor-pointer ${
                      notesOpen
                        ? 'bg-[#C8A24A]/22 border-[#EBD69C]/70 text-[#FAF0CE]'
                        : 'border-[#C8A24A]/26 bg-[#051F17] text-[#EFE6D2] hover:border-[#DEC072]/60'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 text-[#DEC072]" />
                    <span className="hidden xl:inline">{UI_COPY.notes[primary]}</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setExportOpen(true)}
                title={`${UI_COPY.downloadPptx[primary]} (E)`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#EBD69C]/65 bg-[#0C4332] text-[#FAF2D6] hover:bg-[#115842] text-[11.5px] font-bold transition cursor-pointer shadow-sm shrink-0"
              >
                <Download className="w-3.5 h-3.5 text-[#EBD69C]" />
                <span>PPTX</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                title="Print / Save PDF"
                className="p-1.5 sm:px-2.5 rounded-lg border border-[#C8A24A]/26 bg-[#051F17] text-[#EFE6D2] hover:border-[#DEC072]/60 transition inline-flex items-center gap-1 text-[11.5px] font-medium cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-[#DEC072]" />
                <span className="hidden xl:inline">PDF</span>
              </button>

              <button
                type="button"
                onClick={() => setShortcutsOpen(true)}
                title={`${UI_COPY.shortcutsTitle[primary]} (?)`}
                className="hidden sm:inline-flex p-1.5 rounded-lg border border-[#C8A24A]/24 bg-[#051F17] text-[#DEC072]/85 hover:text-[#FAF0CE] transition cursor-pointer"
              >
                <Keyboard className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                title={`${UI_COPY.fullscreen[primary]} (F)`}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-gradient-to-l from-[#DFC072] via-[#C8A24A] to-[#A9832F] text-[#041913] text-[11.5px] font-bold hover:brightness-110 transition cursor-pointer shadow-sm shrink-0"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{UI_COPY.fullscreen[primary]}</span>
              </button>
            </div>
          </div>

          {/* Sleek Dedicated 6-Mode Language Bar (Arabic, English, Malayalam + 3 Bilingual Mixes) */}
          <div
            aria-label={UI_COPY.langHintTitle[primary]}
            className="px-3 sm:px-5 py-1.5 border-t border-[#C8A24A]/16 bg-[#02110C]/92 flex items-center justify-center overflow-x-auto no-scrollbar"
          >
            <div className="inline-flex items-center gap-1 sm:gap-1.5 shrink-0">
              <span className="hidden md:inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#DEC072]/78 me-1">
                <Languages className="w-3.5 h-3.5 text-[#C8A24A]" />
                {UI_COPY.singleLangLabel[primary]}:
              </span>

              {singleLangs.map((opt) => {
                const active = langMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLangMode(opt.id)}
                    className={`px-2.5 sm:px-3 py-1 rounded-full text-[11.5px] sm:text-[12px] font-semibold transition cursor-pointer whitespace-nowrap border ${
                      active
                        ? 'bg-[#0E4A38] border-[#EBD69C] text-[#FAF2D6] shadow-[0_0_12px_rgba(200,162,74,0.28)]'
                        : 'bg-[#051E17]/75 border-[#C8A24A]/22 text-[#E6DAC0]/75 hover:border-[#C8A24A]/55 hover:text-[#FAF5EA]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}

              <span className="w-[1px] h-4 bg-[#C8A24A]/32 mx-1 sm:mx-1.5 shrink-0" aria-hidden="true" />

              <span className="hidden md:inline text-[10.5px] font-semibold text-[#DEC072]/78 me-0.5">
                {UI_COPY.mixLangLabel[primary]}:
              </span>

              {mixLangs.map((opt) => {
                const active = langMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLangMode(opt.id)}
                    className={`px-2.5 sm:px-3 py-1 rounded-full text-[11.5px] sm:text-[12px] font-semibold transition cursor-pointer whitespace-nowrap border ${
                      active
                        ? 'bg-gradient-to-l from-[#C8A24A] via-[#DFC072] to-[#A9832F] border-[#F5E7BE] text-[#041913] shadow-[0_0_14px_rgba(200,162,74,0.34)]'
                        : 'bg-[#0A2F24]/55 border-[#C8A24A]/30 text-[#EFE2BE]/85 hover:border-[#DEC072]/65 hover:text-[#FAF2D6]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </header>
        )}

        {/* Immersive Full-Screen Auto-Hiding Top HUD */}
        {isPresenting && (
          <div
            onMouseEnter={() => {
              setFsHudVisible(true);
              if (hudTimerRef.current !== null) window.clearTimeout(hudTimerRef.current);
            }}
            onMouseLeave={bumpFsHud}
            className={`fixed top-4 inset-x-4 z-[60] flex items-center justify-center pointer-events-none transition-all duration-300 ${
              fsHudVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
            }`}
          >
            <div className="pointer-events-auto inline-flex flex-wrap items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-[#03150F]/88 backdrop-blur-md border border-[#C8A24A]/45 shadow-[0_12px_36px_rgba(0,0,0,0.65)] max-w-[96vw]">
              <div className="hidden md:flex items-center gap-1 pe-1.5 border-e border-[#C8A24A]/25">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLangMode(opt.id)}
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                      langMode === opt.id
                        ? 'bg-[#C8A24A] text-[#041913]'
                        : 'text-[#EFE6D2]/75 hover:text-[#FAF0CE]'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleReplay}
                title={`${UI_COPY.replay[primary]} (R)`}
                className="p-1.5 rounded-full text-[#EBD69C] hover:bg-white/10 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => togglePlaybackMode()}
                title="Auto / On Click (M)"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/6 hover:bg-white/12 text-[#F2E6C8] text-[11px] font-semibold transition cursor-pointer"
              >
                {playbackMode === 'auto' ? (
                  <>
                    <Sparkles className="w-3 h-3 text-[#DFC072]" />
                    <span>{UI_COPY.autoMode[primary]}</span>
                  </>
                ) : (
                  <>
                    <MousePointerClick className="w-3 h-3 text-[#DFC072]" />
                    <span>{UI_COPY.manualMode[primary]}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setExportOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0C4332] border border-[#EBD69C]/55 text-[#FAF2D6] hover:bg-[#115A44] text-[11px] font-bold transition cursor-pointer"
              >
                <Download className="w-3 h-3 text-[#EBD69C]" />
                <span>PPTX</span>
              </button>

              <button
                type="button"
                onClick={exitFullscreen}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4B363] text-[#041913] hover:bg-[#E4C67A] text-[11.5px] font-bold transition cursor-pointer"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                <span>{UI_COPY.exitFullscreen[primary]}</span>
                <span className="text-[10px] opacity-70 font-mono hidden sm:inline">(Esc)</span>
              </button>
            </div>
          </div>
        )}

        {/* Main Viewport: Either 16:9 PowerPoint Stage OR Vertical Card Scroll Feed */}
        {effectiveLayout === 'stage' ? (
          <div
            ref={stageAreaRef}
            onClick={(e) => {
              if (isPresenting) bumpFsHud();
              handleStageClick(e);
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className={`group/stage relative z-10 flex-1 min-h-0 flex items-center justify-center overflow-hidden ${
              playbackMode === 'manual' ? 'cursor-pointer' : ''
            }`}
          >
            <div
              style={{ width: STAGE_W * scale, height: STAGE_H * scale }}
              className={`relative shrink-0 overflow-hidden bg-[#041913] ${
                isPresenting
                  ? 'rounded-none shadow-[0_0_80px_rgba(0,0,0,0.95)]'
                  : 'rounded-[10px] shadow-[0_28px_88px_rgba(0,0,0,0.78),0_0_0_1px_rgba(200,162,74,0.34)]'
              }`}
            >
              <div
                style={{
                  width: STAGE_W,
                  height: STAGE_H,
                  transform: `scale(${scale})`,
                  transformOrigin: isRtl ? 'top right' : 'top left',
                }}
                className={`absolute top-0 ${isRtl ? 'right-0' : 'left-0'}`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${deckModel}-${safeSlideId}`}
                    initial={{ opacity: 0, x: slideSlideX(true) }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: slideSlideX(false) }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full"
                  >
                    <SlideAnimationProvider
                      mode={playbackMode}
                      visibleStep={visibleStep}
                      replayKey={replayKey}
                    >
                      <SlideRenderer
                        model={deckModel}
                        slideId={safeSlideId}
                        onGoToSlide={(id) => goToSlide(id)}
                        onSwitchModelSlide={(m, id) => handleSwitchModel(m, id)}
                        onExportPptx={() => setExportOpen(true)}
                        onEnterFullscreen={isPresenting ? undefined : enterFullscreen}
                      />
                    </SlideAnimationProvider>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Subtle quick Full-Screen button on the corner of the stage card */}
              {!isPresenting && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    enterFullscreen();
                  }}
                  title={`${UI_COPY.fullscreen[primary]} (F)`}
                  aria-label={UI_COPY.fullscreen[primary]}
                  className="absolute top-3 end-3 z-30 p-2 rounded-lg bg-[#03150F]/78 backdrop-blur-sm border border-[#C8A24A]/45 text-[#F5E7BE] opacity-0 group-hover/stage:opacity-100 focus:opacity-100 hover:bg-[#0B3D2E] hover:border-[#EBD69C] transition cursor-pointer shadow-lg"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Edge Floating Arrows during Full-Screen Mode */}
            {isPresenting && !isAtVeryStart && (
              <button
                type="button"
                aria-label={UI_COPY.prev[primary]}
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className={`fixed top-1/2 -translate-y-1/2 start-3 z-[55] w-11 h-11 rounded-full bg-[#03150F]/72 backdrop-blur-sm border border-[#C8A24A]/45 text-[#FAF0CE] flex items-center justify-center hover:bg-[#0B3D2E] hover:scale-105 transition cursor-pointer shadow-xl ${
                  fsHudVisible ? 'opacity-90' : 'opacity-0 hover:opacity-100'
                }`}
              >
                <PrevIcon className="w-5 h-5" />
              </button>
            )}
            {isPresenting && !isAtVeryEnd && (
              <button
                type="button"
                aria-label={UI_COPY.next[primary]}
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className={`fixed top-1/2 -translate-y-1/2 end-3 z-[55] w-11 h-11 rounded-full bg-[#03150F]/72 backdrop-blur-sm border border-[#C8A24A]/45 text-[#FAF0CE] flex items-center justify-center hover:bg-[#0B3D2E] hover:scale-105 transition cursor-pointer shadow-xl ${
                  fsHudVisible ? 'opacity-90' : 'opacity-0 hover:opacity-100'
                }`}
              >
                <NextIcon className="w-5 h-5" />
              </button>
            )}

            {/* Auto-Hiding Bottom Pill Scrubber during Full-Screen Mode */}
            {isPresenting && (
              <div
                onMouseEnter={() => {
                  setFsHudVisible(true);
                  if (hudTimerRef.current !== null) window.clearTimeout(hudTimerRef.current);
                }}
                onMouseLeave={bumpFsHud}
                className={`fixed bottom-4 inset-x-4 z-[60] flex items-center justify-center pointer-events-none transition-all duration-300 ${
                  fsHudVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
              >
                <div className="pointer-events-auto inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#03150F]/88 backdrop-blur-md border border-[#C8A24A]/45 shadow-[0_12px_36px_rgba(0,0,0,0.65)] w-full max-w-[560px]">
                  <button
                    type="button"
                    disabled={isAtVeryStart}
                    onClick={handlePrev}
                    className="p-1 rounded-full text-[#F5E7BE] hover:bg-white/10 disabled:opacity-30 transition cursor-pointer"
                  >
                    <PrevIcon className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-[13px] text-[#EBD69C] tabular-nums shrink-0">
                    {formatDigits(safeSlideId, primary, true)} / {formatDigits(totalSlides, primary, true)}
                  </span>
                  <div className="flex-1 flex items-center gap-1">
                    {slides.map((sl) => (
                      <button
                        key={sl.id}
                        type="button"
                        aria-label={`${UI_COPY.slideWord[primary]} ${sl.id}`}
                        onClick={() => goToSlide(sl.id)}
                        className={`h-1.5 flex-1 rounded-full transition cursor-pointer ${
                          sl.id === safeSlideId
                            ? 'bg-[#F1DFAA] scale-y-125'
                            : sl.id < safeSlideId
                              ? 'bg-[#C8A24A]/70'
                              : 'bg-[#C8A24A]/22 hover:bg-[#C8A24A]/50'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={isAtVeryEnd}
                    onClick={handleNext}
                    className="p-1 rounded-full text-[#F5E7BE] hover:bg-white/10 disabled:opacity-30 transition cursor-pointer"
                  >
                    <NextIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {playbackMode === 'manual' && visibleStep < currentMeta.totalSteps && !isPresenting && (
              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#041913]/90 border border-[#C8A24A]/45 text-[#F2E0A6] text-[11px] pointer-events-none shadow-lg whitespace-nowrap">
                {UI_COPY.stepHint[primary]} ({formatDigits(visibleStep, primary)} /{' '}
                {formatDigits(currentMeta.totalSteps, primary)})
              </div>
            )}
          </div>
        ) : (
          <div
            ref={scrollContainerRef}
            className="relative z-10 flex-1 min-h-0 overflow-y-auto custom-scroll px-3 sm:px-6 py-6 sm:py-8"
          >
            <SlideAnimationProvider mode="scroll" visibleStep={99} replayKey={replayKey}>
              <div className="max-w-[1140px] mx-auto flex flex-col gap-7 sm:gap-9">
                {slides.map((s) => (
                  <div key={`${deckModel}-${s.id}`} data-scroll-slide={s.id} className="scroll-mt-5">
                    <SlideRenderer
                      model={deckModel}
                      slideId={s.id}
                      onGoToSlide={(id) => scrollToCard(id)}
                      onSwitchModelSlide={(m, id) => handleSwitchModel(m, id)}
                      onExportPptx={() => setExportOpen(true)}
                      onEnterFullscreen={() => {
                        setCurrentSlideId(s.id);
                        enterFullscreen();
                      }}
                    />
                  </div>
                ))}
                <div className="text-center py-4 text-[12.5px] text-[#DEC072]/70">
                  {UI_COPY.scrollFooterHint[primary]} · {UI_COPY.brandShort[primary]}
                </div>
              </div>
            </SlideAnimationProvider>
          </div>
        )}

        {/* Collapsible Presenter Notes & Animation Sequence Panel */}
        {effectiveLayout === 'stage' && !isPresenting && (
          <PresenterPanel
            open={notesOpen}
            meta={currentMeta}
            playbackMode={playbackMode}
            visibleStep={visibleStep}
            onJumpStep={(step) => {
              if (playbackMode !== 'manual') setPlaybackMode('manual');
              setVisibleStep(step);
            }}
            onReplay={handleReplay}
            onClose={() => setNotesOpen(false)}
          />
        )}

        {/* Bottom Navigation & Scrub Track (hidden during Full-Screen Mode) */}
        {!isPresenting && (
        <footer className="relative z-30 shrink-0 h-12 px-3 sm:px-6 border-t border-[#C8A24A]/24 bg-[#03150F]/94 backdrop-blur-md flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={isAtVeryStart}
            onClick={handlePrev}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#C8A24A]/38 bg-[#082E23] text-[#F5E7BE] hover:bg-[#0D4333] disabled:opacity-35 disabled:cursor-not-allowed text-[12.5px] font-semibold transition cursor-pointer shrink-0"
          >
            <PrevIcon className="w-4 h-4 text-[#EBD69C]" />
            <span>{UI_COPY.prev[primary]}</span>
          </button>

          <div className="flex-1 max-w-[720px] flex items-center gap-3">
            <span className="font-bold text-[14.5px] text-[#EBD69C] tabular-nums shrink-0">
              {formatDigits(safeSlideId, primary, true)}
              <span className="text-[#C8A24A]/45 mx-1">/</span>
              <span className="text-[#E6DAC0]/65">{formatDigits(totalSlides, primary, true)}</span>
            </span>

            <div
              className="relative flex-1 py-2 flex items-center gap-[3px]"
              onMouseLeave={() => setHoverSlideId(null)}
            >
              {hoverMeta && (
                <div
                  className="absolute bottom-full mb-2 px-3 py-1.5 rounded-lg bg-[#06241B] border border-[#DEC072]/55 shadow-xl pointer-events-none whitespace-nowrap z-40"
                  style={
                    isRtl
                      ? {
                          right: `clamp(0px, calc(${((hoverMeta.id - 0.5) / totalSlides) * 100}% - 90px), calc(100% - 210px))`,
                        }
                      : {
                          left: `clamp(0px, calc(${((hoverMeta.id - 0.5) / totalSlides) * 100}% - 90px), calc(100% - 210px))`,
                        }
                  }
                >
                  <div className="flex items-center gap-1.5 text-[10.5px] text-[#EBD69C]">
                    <span className="font-bold">
                      {UI_COPY.slideWord[primary]} {formatDigits(hoverMeta.id, primary, true)}
                    </span>
                    <span className="opacity-45">·</span>
                    <span>{hoverMeta.questionLabel[primary]}</span>
                  </div>
                  <div className="text-[12px] text-[#FAF5EA] font-medium">
                    {hoverMeta.title[primary]}
                  </div>
                </div>
              )}

              {slides.map((slide) => {
                const isCurrent = slide.id === safeSlideId;
                const isVisited = slide.id <= safeSlideId;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`${UI_COPY.slideWord[primary]} ${slide.id}: ${slide.title[primary]}`}
                    onMouseEnter={() => setHoverSlideId(slide.id)}
                    onClick={() => goToSlide(slide.id)}
                    className={`h-[6px] flex-1 rounded-full transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-[#F1DFAA] scale-y-150 shadow-[0_0_10px_rgba(235,214,156,0.75)]'
                        : isVisited
                          ? 'bg-[#C8A24A]/72 hover:bg-[#DEC072]'
                          : 'bg-[#C8A24A]/20 hover:bg-[#C8A24A]/45'
                    }`}
                  />
                );
              })}
            </div>

            {viewLayout === 'stage' && playbackMode === 'manual' && (
              <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full bg-[#C8A24A]/14 border border-[#C8A24A]/38 text-[11px] font-semibold text-[#F1DFAA] shrink-0">
                {UI_COPY.stepLabel[primary]} {formatDigits(visibleStep, primary)}/
                {formatDigits(currentMeta.totalSteps, primary)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={isAtVeryEnd}
            onClick={handleNext}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-l from-[#C8A24A] via-[#DCBC6D] to-[#A9832F] text-[#041913] hover:brightness-110 disabled:opacity-35 disabled:cursor-not-allowed text-[12.5px] font-bold transition cursor-pointer shrink-0 shadow-sm"
          >
            <span>
              {viewLayout === 'stage' &&
              playbackMode === 'manual' &&
              visibleStep < currentMeta.totalSteps
                ? UI_COPY.nextStep[primary]
                : UI_COPY.next[primary]}
            </span>
            <NextIcon className="w-4 h-4 stroke-[2.5]" />
          </button>
        </footer>
        )}

        {/* Overlays */}
        <TableOfContentsDrawer
          open={tocOpen}
          onClose={() => setTocOpen(false)}
          model={deckModel}
          slides={slides}
          currentSlideId={safeSlideId}
          onSelectSlide={(id) => goToSlide(id)}
        />

        <SlideGridModal
          open={gridOpen}
          onClose={() => setGridOpen(false)}
          model={deckModel}
          slides={slides}
          currentSlideId={safeSlideId}
          onSelectSlide={(id) => goToSlide(id)}
        />

        <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />

        <ExportPptxModal
          open={exportOpen}
          onClose={() => setExportOpen(false)}
          initialModel={deckModel}
        />
      </div>

      {/* On-demand print/PDF container honoring active model & language */}
      {isPrinting && (
        <div className="hidden print-only-deck" dir={dir}>
          <SlideAnimationProvider mode="static" visibleStep={99} replayKey={0}>
            {slides.map((slide) => (
              <div key={slide.id} className="print-slide-page">
                <SlideRenderer model={deckModel} slideId={slide.id} />
              </div>
            ))}
          </SlideAnimationProvider>
        </div>
      )}
    </MotionConfig>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <PresentationShell />
    </LanguageProvider>
  );
}

export default App;
