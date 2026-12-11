import React, { createContext, useContext, useEffect, useState } from 'react';

export type BaseLang = 'ar' | 'en' | 'ml';
export type LanguageMode = 'ar' | 'en' | 'ml' | 'ar-en' | 'ar-ml' | 'en-ml';
export type DeckModel = 'pro' | 'synclo' | 'full';
export type ViewLayout = 'stage' | 'scroll';

export interface TriText {
  ar: string;
  en: string;
  ml: string;
}

export interface LanguageOption {
  id: LanguageMode;
  label: string;
  shortLabel: string;
  group: 'single' | 'mix';
  primary: BaseLang;
  secondary?: BaseLang;
  dir: 'rtl' | 'ltr';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'ar', label: 'العربية', shortLabel: 'العربية', group: 'single', primary: 'ar', dir: 'rtl' },
  { id: 'en', label: 'English', shortLabel: 'EN', group: 'single', primary: 'en', dir: 'ltr' },
  { id: 'ml', label: 'മലയാളം', shortLabel: 'മലയാളം', group: 'single', primary: 'ml', dir: 'ltr' },
  { id: 'ar-en', label: 'عربي + EN', shortLabel: 'ع+EN', group: 'mix', primary: 'ar', secondary: 'en', dir: 'rtl' },
  { id: 'ar-ml', label: 'عربي + മലയാളം', shortLabel: 'ع+ML', group: 'mix', primary: 'ar', secondary: 'ml', dir: 'rtl' },
  { id: 'en-ml', label: 'EN + മലയാളം', shortLabel: 'EN+ML', group: 'mix', primary: 'en', secondary: 'ml', dir: 'ltr' },
];

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function formatDigits(value: number | string, lang: BaseLang, padTwo = false): string {
  const str = padTwo ? String(value).padStart(2, '0') : String(value);
  if (lang === 'ar') {
    return str.replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)]);
  }
  return str;
}

export function langDir(lang: BaseLang): 'rtl' | 'ltr' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function fontFor(lang: BaseLang, role: 'display' | 'body' | 'ui' = 'body'): string {
  if (lang === 'ar') {
    if (role === 'display') return 'font-classical';
    if (role === 'ui') return 'font-sans-ar';
    return 'font-naskh';
  }
  if (lang === 'ml') {
    if (role === 'display') return 'font-ml-serif';
    return 'font-ml-sans';
  }
  if (role === 'display') return 'font-serif-en';
  return 'font-sans-en';
}

export function qPrefix(num: number, lang: BaseLang): string {
  if (lang === 'ar') return `${formatDigits(num, 'ar')} - س :`;
  if (lang === 'ml') return `ചോ ${num} :`;
  return `Q${num}:`;
}

export function aPrefix(lang: BaseLang): string {
  if (lang === 'ar') return 'ج :';
  if (lang === 'ml') return 'ഉ :';
  return 'A:';
}

export function qTagShort(num: number, lang: BaseLang): string {
  if (lang === 'ar') return `س ${formatDigits(num, 'ar')}`;
  if (lang === 'ml') return `ചോ ${num}`;
  return `Q${num}`;
}

export const UI_COPY = {
  indexBtn: { ar: 'الفهرس', en: 'Index', ml: 'സൂചിക' },
  gridBtn: { ar: 'الشبكة', en: 'Grid', ml: 'ഗ്രിഡ്' },
  modelPro: { ar: 'احترافي ١٥', en: 'Pro 15', ml: 'പ്രോ 15' },
  modelSynclo: { ar: 'ملخص ١٠', en: 'Editorial 10', ml: 'സംഗ്രഹം 10' },
  modelFull: { ar: 'كامل ٢٢', en: 'Full 22', ml: 'പൂർണ്ണം 22' },
  switchToPro15: {
    ar: 'النموذج الاحترافي (١٥ شريحة)',
    en: 'Open Professional Model (15 Slides)',
    ml: 'പ്രൊഫഷണൽ മാതൃക (15 സ്ലൈഡ്)',
  },
  viewStage: { ar: 'شرائح', en: 'Slides', ml: 'സ്ലൈഡ്' },
  viewScroll: { ar: 'متتابع', en: 'Scroll', ml: 'സ്ക്രോൾ' },
  autoMode: { ar: 'تلقائي', en: 'Auto', ml: 'ഓട്ടോ' },
  manualMode: { ar: 'بالنقرة', en: 'On Click', ml: 'ക്ലിക്ക്' },
  replay: { ar: 'إعادة الحركة', en: 'Replay', ml: 'വീണ്ടും' },
  notes: { ar: 'الملاحظات', en: 'Notes', ml: 'കുറിപ്പുകൾ' },
  fullscreen: { ar: 'ملء الشاشة', en: 'Full Screen', ml: 'ഫുൾസ്ക്രീൻ' },
  exitFullscreen: { ar: 'إنهاء ملء الشاشة', en: 'Exit Full Screen', ml: 'പുറത്തുകടക്കുക' },
  prev: { ar: 'السابقة', en: 'Previous', ml: 'മുമ്പത്തേത്' },
  next: { ar: 'التالية', en: 'Next', ml: 'അടുത്തത്' },
  nextStep: { ar: 'الحركة التالية', en: 'Next Step', ml: 'അടുത്ത ഘട്ടം' },
  stepLabel: { ar: 'الخطوة', en: 'Step', ml: 'ഘട്ടം' },
  stepHint: {
    ar: 'انقر أو اضغط مسافة لإظهار الحركة التالية',
    en: 'Click or press Space for the next animation',
    ml: 'അടുത്ത ആനിമേഷനായി ക്ലിക്ക് ചെയ്യുക അല്ലെങ്കിൽ Space അമർത്തുക',
  },
  drawerTitle: {
    ar: 'فهرس العرض التقديمي',
    en: 'Presentation Index',
    ml: 'അവതരണ സൂചിക',
  },
  drawerSub: {
    ar: 'اليوم الآخر · الأسئلة ٦٠ – ٧٨',
    en: 'The Hereafter · Questions 60–78',
    ml: 'അന്ത്യദിനം · ചോദ്യങ്ങൾ 60–78',
  },
  tabSlides: { ar: 'الشرائح', en: 'Slides', ml: 'സ്ലൈഡുകൾ' },
  tabQuestions: { ar: 'الأسئلة (٦٠–٧٨)', en: 'Questions (60–78)', ml: 'ചോദ്യങ്ങൾ (60–78)' },
  slideWord: { ar: 'شريحة', en: 'Slide', ml: 'സ്ലൈഡ്' },
  allSlidesTitle: {
    ar: 'عرض جميع الشرائح',
    en: 'All Slides Overview',
    ml: 'എല്ലാ സ്ലൈഡുകളും',
  },
  allSlidesSub: {
    ar: 'اختر أي شريحة للانتقال الفوري إليها',
    en: 'Select any slide to jump directly',
    ml: 'നേരിട്ട് പോകാൻ ഏതെങ്കിലും സ്ലൈഡ് തിരഞ്ഞെടുക്കുക',
  },
  close: { ar: 'إغلاق', en: 'Close', ml: 'അടയ്ക്കുക' },
  teacherNotes: {
    ar: 'ملاحظات المعلم',
    en: 'Presenter Notes',
    ml: 'അധ്യാപക കുറിപ്പുകൾ',
  },
  animSequence: {
    ar: 'تسلسل حركات PowerPoint على هذه الشريحة',
    en: 'PowerPoint Animation Sequence',
    ml: 'PowerPoint ആനിമേഷൻ ക്രമം',
  },
  bgStep: {
    ar: '٠. الخلفية والإطار',
    en: '0. Background & Frame',
    ml: '0. പശ്ചാത്തലവും ഫ്രെയിമും',
  },
  shortcutsTitle: {
    ar: 'اختصارات لوحة المفاتيح والتحكم',
    en: 'Keyboard Shortcuts & Controls',
    ml: 'കീബോർഡ് കുറുക്കുവഴികൾ',
  },
  singleLangLabel: { ar: 'اللغة', en: 'Lang', ml: 'ഭാഷ' },
  mixLangLabel: { ar: 'مزدوج', en: 'Mix', ml: 'മിക്സ്' },
  openFullText: {
    ar: 'النص الكامل',
    en: 'Full Text',
    ml: 'പൂർണ്ണ രൂപം',
  },
  switchToFull22: {
    ar: 'تصفّح العرض الكامل (٢٢ شريحة · س ٦٠–٧٨)',
    en: 'Open Full Verbatim Deck (22 Slides · Q60–78)',
    ml: 'പൂർണ്ണ പതിപ്പ് തുറക്കുക (22 സ്ലൈഡുകൾ · ചോദ്യം 60–78)',
  },
  switchToSynclo10: {
    ar: 'العودة للنموذج المختصر (١٠ شرائح)',
    en: 'Switch to 10-Slide Editorial Model',
    ml: '10 സ്ലൈഡ് സംഗ്രഹ പതിപ്പിലേക്ക് മാറുക',
  },
  brandShort: {
    ar: 'الجواهر الكلامية',
    en: 'Al-Jawāhir al-Kalāmiyyah',
    ml: 'അൽ-ജവാഹിറുൽ കലാമിയ്യ',
  },
  brandFooter: {
    ar: 'الجواهر الكلامية في إيضاح العقيدة الإسلامية · باب اليوم الآخر',
    en: 'Al-Jawāhir al-Kalāmiyyah fī Īḍāḥ al-‘Aqīdah al-Islāmiyyah · The Hereafter',
    ml: 'അൽ-ജവാഹിറുൽ കലാമിയ്യ ഫീ ഈളാഹിൽ അഖീദതിൽ ഇസ്‌ലാമിയ്യ · അന്ത്യദിനം',
  },
  startDeck: {
    ar: 'بدء العرض التقديمي',
    en: 'Begin Presentation',
    ml: 'അവതരണം ആരംഭിക്കുക',
  },
  restartDeck: {
    ar: 'إعادة العرض من البداية',
    en: 'Restart Presentation',
    ml: 'തുടക്കത്തിൽ നിന്ന് വീണ്ടും',
  },
  downloadPptx: {
    ar: 'تحميل PPTX',
    en: 'Download PPTX',
    ml: 'PPTX ഡൗൺലോഡ്',
  },
  langHintTitle: {
    ar: 'اختر اللغة أو العرض المزدوج',
    en: 'Choose Language or Bilingual Mix',
    ml: 'ഭാഷയോ ദ്വിഭാഷാ രീതിയോ തിരഞ്ഞെടുക്കുക',
  },
  scrollFooterHint: {
    ar: 'نهاية العرض التقديمي',
    en: 'End of Presentation',
    ml: 'അവതരണം അവസാനിച്ചു',
  },
} as const;

interface LanguageContextValue {
  langMode: LanguageMode;
  setLangMode: (mode: LanguageMode) => void;
  option: LanguageOption;
  primary: BaseLang;
  secondary?: BaseLang;
  isMixed: boolean;
  dir: 'rtl' | 'ltr';
  deckModel: DeckModel;
  setDeckModel: (m: DeckModel) => void;
  viewLayout: ViewLayout;
  setViewLayout: (v: ViewLayout) => void;
  t: (text: TriText) => string;
  fmt: (value: number | string, padTwo?: boolean) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_LANG = 'jawahir_lang_mode_v2';
const STORAGE_MODEL = 'jawahir_deck_model_v3';
const STORAGE_LAYOUT = 'jawahir_view_layout_v2';

function readStored<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const val = window.localStorage.getItem(key) as T | null;
    if (val && allowed.includes(val)) return val;
  } catch {
    // ignore storage restriction
  }
  return fallback;
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [langMode, setLangMode] = useState<LanguageMode>(() =>
    readStored(STORAGE_LANG, ['ar', 'en', 'ml', 'ar-en', 'ar-ml', 'en-ml'] as const, 'ar')
  );
  const [deckModel, setDeckModel] = useState<DeckModel>(() =>
    readStored(STORAGE_MODEL, ['pro', 'synclo', 'full'] as const, 'pro')
  );
  const [viewLayout, setViewLayout] = useState<ViewLayout>(() =>
    readStored(STORAGE_LAYOUT, ['stage', 'scroll'] as const, 'stage')
  );

  const option = LANGUAGE_OPTIONS.find((o) => o.id === langMode) ?? LANGUAGE_OPTIONS[0];
  const { primary, secondary, dir } = option;
  const isMixed = Boolean(secondary);

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = primary;
    try {
      window.localStorage.setItem(STORAGE_LANG, langMode);
    } catch {
      // ignore
    }
  }, [langMode, dir, primary]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_MODEL, deckModel);
    } catch {
      // ignore
    }
  }, [deckModel]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LAYOUT, viewLayout);
    } catch {
      // ignore
    }
  }, [viewLayout]);

  const value: LanguageContextValue = {
    langMode,
    setLangMode,
    option,
    primary,
    secondary,
    isMixed,
    dir,
    deckModel,
    setDeckModel,
    viewLayout,
    setViewLayout,
    t: (text) => text[primary],
    fmt: (v, padTwo = false) => formatDigits(v, primary, padTwo),
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

interface BiTextProps {
  text: TriText;
  role?: 'display' | 'body' | 'ui';
  className?: string;
  primaryClassName?: string;
  secondaryClassName?: string;
  align?: 'start' | 'center';
  divider?: boolean;
  dividerClassName?: string;
  /** Optional rich ReactNode override for any specific base language (e.g., Arabic gold keywords) */
  rich?: Partial<Record<BaseLang, React.ReactNode>>;
  inline?: boolean;
  secondaryTone?: 'dark' | 'ivory' | 'ember' | 'gold';
}

/**
 * Renders single-language text or a clean stacked bilingual pair (primary + secondary)
 * with strict RTL/LTR bidi isolation and matched script typography.
 */
export const BiText: React.FC<BiTextProps> = ({
  text,
  role = 'body',
  className = '',
  primaryClassName = '',
  secondaryClassName = '',
  align = 'start',
  divider = false,
  dividerClassName,
  rich,
  inline = false,
  secondaryTone = 'dark',
}) => {
  const { primary, secondary, isMixed } = useLanguage();

  const alignFor = (lang: BaseLang) => {
    if (align === 'center') return 'text-center';
    return lang === 'ar' ? 'text-right' : 'text-left';
  };

  const defaultSecTone =
    secondaryTone === 'ivory'
      ? 'text-[#204538]/82'
      : secondaryTone === 'ember'
        ? 'text-[#F0DFC8]/78'
        : secondaryTone === 'gold'
          ? 'text-[#EBD69C]/82'
          : 'text-[#EFE7D5]/80';

  const defaultDivColor =
    secondaryTone === 'ivory'
      ? 'border-[#A9832F]/22'
      : secondaryTone === 'ember'
        ? 'border-[#C68B49]/26'
        : 'border-[#C8A24A]/24';

  const pFont = fontFor(primary, role);
  const pNode = rich?.[primary] ?? text[primary];

  if (!isMixed || !secondary) {
    if (inline) {
      return (
        <span dir={langDir(primary)} className={`${pFont} ${primaryClassName} ${className}`}>
          {pNode}
        </span>
      );
    }
    return (
      <div
        dir={langDir(primary)}
        className={`${pFont} ${alignFor(primary)} ${primaryClassName} ${className}`}
      >
        {pNode}
      </div>
    );
  }

  const sFont = fontFor(secondary, role === 'display' ? 'display' : role);
  const sNode = rich?.[secondary] ?? text[secondary];

  if (inline) {
    return (
      <span className={`inline-flex flex-wrap items-baseline gap-x-2 ${className}`}>
        <span dir={langDir(primary)} className={`${pFont} ${primaryClassName}`}>
          {pNode}
        </span>
        <span className="opacity-40 text-[0.78em]" aria-hidden="true">
          ·
        </span>
        <span
          dir={langDir(secondary)}
          className={`${sFont} ${defaultSecTone} text-[0.8em] font-medium ${secondaryClassName}`}
        >
          {sNode}
        </span>
      </span>
    );
  }

  return (
    <div className={`flex flex-col ${className}`}>
      <div dir={langDir(primary)} className={`${pFont} ${alignFor(primary)} ${primaryClassName}`}>
        {pNode}
      </div>
      <div
        dir={langDir(secondary)}
        className={`${sFont} ${alignFor(secondary)} ${defaultSecTone} ${
          divider ? `mt-2 pt-2 border-t ${dividerClassName ?? defaultDivColor}` : 'mt-1'
        } ${secondaryClassName}`}
      >
        {sNode}
      </div>
    </div>
  );
};
