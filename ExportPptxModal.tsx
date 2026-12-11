import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  FileDown,
  FileText,
  Languages,
  Loader2,
  Sparkles,
  X,
} from 'lucide-react';
import {
  fontFor,
  LANGUAGE_OPTIONS,
  useLanguage,
  type DeckModel,
  type LanguageMode,
  type TriText,
} from '../i18n/LanguageContext';
import { exportProModelPptx } from '../utils/exportProPptx';
import { exportSyncloModelPptx } from '../utils/exportSyncloPptx';
import { exportFullModelPptx } from '../utils/exportFullPptx';
import { buildExportFilename, type PptxExportResult } from '../utils/pptxTheme';
import { StarRosette } from './IslamicOrnaments';

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

const COPY = {
  title: {
    ar: 'تحميل عرض PowerPoint (.pptx)',
    en: 'Download PowerPoint (.pptx)',
    ml: 'PowerPoint (.pptx) ഡൗൺലോഡ്',
  },
  subtitle: {
    ar: 'ملف عرض تقديمي حقيقي قابل للتعديل بنسبة ١٦:٩ متوافق مع PowerPoint وGoogle Slides',
    en: 'Editable 16:9 widescreen file compatible with Microsoft PowerPoint & Google Slides',
    ml: 'PowerPoint, Google Slides എന്നിവയിൽ എഡിറ്റ് ചെയ്യാവുന്ന 16:9 പ്രസന്റേഷൻ ഫയൽ',
  },
  modelLabel: {
    ar: 'اختر نموذج العرض',
    en: 'Presentation Model',
    ml: 'അവതരണ മാതൃക',
  },
  proTitle: {
    ar: 'الاحترافي · ١٥ شريحة',
    en: 'Professional · 15 Slides',
    ml: 'പ്രൊഫഷണൽ · 15 സ്ലൈഡ്',
  },
  proDesc: {
    ar: 'تصميم جامعي تنفيذي بشريط ٥ محاور وخط زمني وتغطية كاملة س ٦٠–٧٨',
    en: 'Executive Swiss-Islamic keynote with 5-chapter rail, timeline & Q60–78',
    ml: '5 അധ്യായ ബാർ, ടൈംലൈൻ, ചോദ്യം 60–78 പൂർണ്ണ രൂപം',
  },
  proBadge: { ar: 'الاحترافي', en: 'Pro Model', ml: 'പ്രോ' },
  opt1Title: {
    ar: 'التحريري · ١٠ شرائح',
    en: 'Editorial · 10 Slides',
    ml: 'സംഗ്രഹം · 10 സ്ലൈഡ്',
  },
  opt1Desc: {
    ar: 'مخطط المراحل، جداول القبر، العمود الجانبي، الميزان والمصير',
    en: 'Compact flowchart, row tables, sidebar rails & destiny card',
    ml: 'ഫ്ലോചാർട്ട്, ഖബർ താരതമ്യ പട്ടിക, സൈഡ്‌ബാർ, അന്തിമ വിധി',
  },
  opt1Badge: { ar: 'مختصر', en: 'Compact', ml: 'സംഗ്രഹം' },
  opt2Title: {
    ar: 'الكامل · ٢٢ شريحة',
    en: 'Full Verbatim · 22 Slides',
    ml: 'പൂർണ്ണം · 22 സ്ലൈഡ്',
  },
  opt2Desc: {
    ar: 'كل سؤال وجواب في شريحة مستقلة بالتفصيل والجدول الجامع',
    en: 'Dedicated slide per question (60–78), matrix & closing lesson',
    ml: 'ഓരോ ചോദ്യോത്തരവും പ്രത്യേക സ്ലൈഡുകളിൽ വിശദമായി',
  },
  langLabel: {
    ar: 'لغة الملف المصدَّر (أو لغة مزدوجة)',
    en: 'Export Language (Single or Bilingual Mix)',
    ml: 'ഭാഷ തിരഞ്ഞെടുക്കുക (ഒറ്റ / ദ്വിഭാഷ)',
  },
  transitions: {
    ar: 'تضمين انتقالات التلاشي (Fade) بين الشرائح',
    en: 'Include smooth Fade slide transitions',
    ml: 'സ്ലൈഡുകൾക്കിടയിൽ Fade ട്രാൻസിഷൻ ചേർക്കുക',
  },
  notes: {
    ar: 'تضمين ملاحظات المعلم داخل كل شريحة',
    en: 'Embed presenter speaker notes in each slide',
    ml: 'ഓരോ സ്ലൈഡിലും അധ്യാപക കുറിപ്പുകൾ ചേർക്കുക',
  },
  downloadBtn: {
    ar: 'إنشاء وتحميل ملف PPTX',
    en: 'Generate & Download .pptx',
    ml: '.pptx ഫയൽ നിർമ്മിച്ച് ഡൗൺലോഡ് ചെയ്യുക',
  },
  building: {
    ar: 'جارٍ إنشاء ملف PowerPoint…',
    en: 'Building PowerPoint file…',
    ml: 'PowerPoint തയ്യാറാക്കുന്നു…',
  },
  done: {
    ar: 'الملف جاهز وتم بدء التحميل:',
    en: 'File ready & download started:',
    ml: 'ഫയൽ തയ്യാറായി, ഡൗൺലോഡ് ആരംഭിച്ചു:',
  },
  saveAgain: {
    ar: 'حفظ الملف مباشرة',
    en: 'Save File',
    ml: 'സേവ് ചെയ്യുക',
  },
  readyStaticLabel: {
    ar: 'أو تحميل مباشر فوري لملفات النموذج الاحترافي الجاهزة (١٥ شريحة):',
    en: 'Or instant direct download (pre-built Pro 15 .pptx files):',
    ml: 'അല്ലെങ്കിൽ തയ്യാറാക്കിയ പ്രോ 15 (.pptx) ഫയലുകൾ നേരിട്ട് ഡൗൺലോഡ് ചെയ്യുക:',
  },
  error: {
    ar: 'تعذّر إنشاء الملف، يرجى المحاولة عبر رابط التحميل المباشر أدناه.',
    en: 'Could not generate the file. Please use a direct download link below.',
    ml: 'ഫയൽ തയ്യാറാക്കാനായില്ല. താഴെയുള്ള നേരിട്ടുള്ള ലിങ്ക് ഉപയോഗിക്കുക.',
  },
} satisfies Record<string, TriText>;

export const ExportPptxModal: React.FC<{
  open: boolean;
  onClose: () => void;
  initialModel?: DeckModel;
}> = ({ open, onClose, initialModel = 'pro' }) => {
  const { dir, primary, langMode } = useLanguage();
  const [selectedModel, setSelectedModel] = useState<DeckModel>(initialModel);
  const [selectedLang, setSelectedLang] = useState<LanguageMode>(langMode);
  const [includeTransitions, setIncludeTransitions] = useState(true);
  const [includeNotes, setIncludeNotes] = useState(true);

  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusMsg, setStatusMsg] = useState('');
  const [lastResult, setLastResult] = useState<PptxExportResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const blobUrlRef = useRef<string | null>(null);

  const clearBlobUrl = () => {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
  };

  useEffect(() => {
    if (open) {
      setSelectedModel(initialModel);
      setSelectedLang(langMode);
      clearBlobUrl();
      setLastResult(null);
      setErrorMsg(null);
      setProgress(0);
    }
  }, [open, initialModel, langMode]);

  useEffect(() => {
    return () => clearBlobUrl();
  }, []);

  const handleDownload = async () => {
    if (busy) return;
    setBusy(true);
    setErrorMsg(null);
    clearBlobUrl();
    setLastResult(null);
    setProgress(5);
    try {
      const exportOpts = {
        langMode: selectedLang,
        includeTransitions,
        includeNotes,
        onProgress: (pct: number, msg: string) => {
          setProgress(pct);
          setStatusMsg(msg);
        },
      };
      const result =
        selectedModel === 'pro'
          ? await exportProModelPptx(exportOpts)
          : selectedModel === 'synclo'
            ? await exportSyncloModelPptx(exportOpts)
            : await exportFullModelPptx(exportOpts);
      blobUrlRef.current = result.blobUrl;
      setLastResult(result);
    } catch (err) {
      console.error('PPTX export error:', err);
      setErrorMsg(COPY.error[primary]);
    } finally {
      setBusy(false);
    }
  };

  const singleLangs = LANGUAGE_OPTIONS.filter((o) => o.group === 'single');
  const mixLangs = LANGUAGE_OPTIONS.filter((o) => o.group === 'mix');
  const activeStaticFilename = buildExportFilename('pro', selectedLang);
  const activeStaticUrl = `./downloads/${activeStaticFilename}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => !busy && onClose()}
          dir={dir}
          className={`fixed inset-0 z-[70] bg-black/74 backdrop-blur-[3px] flex items-center justify-center p-4 no-print ${fontFor(
            primary,
            'ui'
          )}`}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[680px] max-h-[92vh] overflow-y-auto custom-scroll rounded-2xl bg-[#041A13] border border-[#C8A24A]/55 shadow-[0_28px_80px_rgba(0,0,0,0.72)]"
          >
            {/* Header */}
            <div className="px-6 py-4 bg-gradient-to-l from-[#0B3D2E] via-[#082E23] to-[#062219] border-b border-[#C8A24A]/34 flex items-center justify-between gap-3 sticky top-0 z-10">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative flex items-center justify-center shrink-0">
                  <StarRosette size={36} color="#EBD69C" filledCore />
                  <FileDown className="w-3.5 h-3.5 text-[#FAF0CE] absolute" />
                </div>
                <div className="min-w-0">
                  <h2
                    className={`${fontFor(
                      primary,
                      'display'
                    )} font-bold text-[21px] text-[#FAF0CE] leading-tight truncate`}
                  >
                    {COPY.title[primary]}
                  </h2>
                  <p className="text-[11.5px] text-[#E6DAC0]/76 mt-0.5 leading-snug">
                    {COPY.subtitle[primary]}
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={onClose}
                aria-label="Close"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#EBD69C]/75 hover:text-[#FAF0CE] hover:bg-[#C8A24A]/15 transition cursor-pointer disabled:opacity-40 shrink-0"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="p-6 space-y-4.5">
              {/* Model Choice — 3 Presentation Models */}
              <div>
                <label className="block text-[12px] font-bold text-[#EBD69C] mb-2">
                  {COPY.modelLabel[primary]}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(
                    [
                      {
                        id: 'pro',
                        badge: COPY.proBadge[primary],
                        title: COPY.proTitle[primary],
                        desc: COPY.proDesc[primary],
                        highlight: true,
                      },
                      {
                        id: 'synclo',
                        badge: COPY.opt1Badge[primary],
                        title: COPY.opt1Title[primary],
                        desc: COPY.opt1Desc[primary],
                        highlight: false,
                      },
                      {
                        id: 'full',
                        badge: 'Q60–Q78',
                        title: COPY.opt2Title[primary],
                        desc: COPY.opt2Desc[primary],
                        highlight: false,
                      },
                    ] as const
                  ).map((m) => {
                    const active = selectedModel === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        disabled={busy}
                        onClick={() => setSelectedModel(m.id)}
                        className={`${
                          dir === 'rtl' ? 'text-right' : 'text-left'
                        } rounded-xl p-3 border transition cursor-pointer flex flex-col justify-between ${
                          active
                            ? 'bg-[#0B3D2E] border-[#EBD69C] ring-1 ring-[#C8A24A]/60 shadow-md'
                            : 'bg-[#03130E]/75 border-[#C8A24A]/26 hover:border-[#C8A24A]/55'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-1.5 mb-1.5">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[9.5px] font-bold ${
                                m.highlight
                                  ? 'bg-[#D4B363] text-[#041E17]'
                                  : 'bg-[#C8A24A]/18 border border-[#C8A24A]/40 text-[#EBD69C]'
                              }`}
                            >
                              {m.badge}
                            </span>
                            {active && <CheckCircle2 className="w-3.5 h-3.5 text-[#EBD69C] shrink-0" />}
                          </div>
                          <div className="font-bold text-[12.5px] text-[#FAF5EA] leading-snug">
                            {m.title}
                          </div>
                          <p className="text-[10.5px] text-[#E6DAC0]/72 mt-1 leading-relaxed">
                            {m.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6 Language Mode Pills */}
              <div>
                <label className="flex items-center gap-1.5 text-[12px] font-bold text-[#EBD69C] mb-2">
                  <Languages className="w-3.5 h-3.5" />
                  <span>{COPY.langLabel[primary]}</span>
                </label>
                <div className="space-y-2">
                  <div className="grid grid-cols-3 gap-2">
                    {singleLangs.map((opt) => {
                      const active = selectedLang === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={busy}
                          onClick={() => setSelectedLang(opt.id)}
                          className={`py-2 px-3 rounded-lg border text-[12.5px] font-semibold transition cursor-pointer ${
                            active
                              ? 'bg-[#0E4A38] border-[#EBD69C] text-[#FAF2D6]'
                              : 'bg-[#03130E]/75 border-[#C8A24A]/25 text-[#E6DAC0]/78 hover:border-[#C8A24A]/55'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {mixLangs.map((opt) => {
                      const active = selectedLang === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={busy}
                          onClick={() => setSelectedLang(opt.id)}
                          className={`py-2 px-2.5 rounded-lg border text-[12px] font-semibold transition cursor-pointer ${
                            active
                              ? 'bg-gradient-to-l from-[#C8A24A] via-[#DFC072] to-[#A9832F] border-[#F5E7BE] text-[#041913]'
                              : 'bg-[#082B20]/55 border-[#C8A24A]/32 text-[#EFE2BE]/85 hover:border-[#DEC072]/65'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Checkboxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setIncludeTransitions((v) => !v)}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#03130E]/72 border border-[#C8A24A]/24 hover:border-[#C8A24A]/48 transition cursor-pointer"
                >
                  <span
                    className={`w-4.5 h-4.5 rounded flex items-center justify-center shrink-0 border ${
                      includeTransitions
                        ? 'bg-[#C8A24A] border-[#EBD69C] text-[#041913]'
                        : 'border-[#C8A24A]/45'
                    }`}
                  >
                    {includeTransitions && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-[#DEC072] shrink-0" />
                  <span className="text-[11.5px] text-[#F3EBDA] leading-tight">
                    {COPY.transitions[primary]}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setIncludeNotes((v) => !v)}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#03130E]/72 border border-[#C8A24A]/24 hover:border-[#C8A24A]/48 transition cursor-pointer"
                >
                  <span
                    className={`w-4.5 h-4.5 rounded flex items-center justify-center shrink-0 border ${
                      includeNotes
                        ? 'bg-[#C8A24A] border-[#EBD69C] text-[#041913]'
                        : 'border-[#C8A24A]/45'
                    }`}
                  >
                    {includeNotes && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <FileText className="w-3.5 h-3.5 text-[#DEC072] shrink-0" />
                  <span className="text-[11.5px] text-[#F3EBDA] leading-tight">
                    {COPY.notes[primary]}
                  </span>
                </button>
              </div>

              {/* Progress / Success with clickable manual save anchor */}
              {busy && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11.5px] text-[#EBD69C]">
                    <span>{statusMsg || COPY.building[primary]}</span>
                    <span className="tabular-nums font-bold">{progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#020E0A] border border-[#C8A24A]/28 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-[#EBD69C] via-[#C8A24A] to-[#A9832F] transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              {lastResult && !busy && (
                <div className="rounded-xl px-4 py-3 bg-[#0C4131]/85 border border-[#EBD69C]/60 flex flex-wrap items-center justify-between gap-3 text-[#FAF0CE] text-[12px]">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#EBD69C] shrink-0" />
                    <div className="min-w-0">
                      <div className="font-bold">
                        {COPY.done[primary]}{' '}
                        <span className="text-[#EBD69C] font-normal text-[11px]">
                          ({formatFileSize(lastResult.sizeBytes)})
                        </span>
                      </div>
                      <span dir="ltr" className="font-mono text-[10.5px] text-[#EBD69C] break-all">
                        {lastResult.filename}
                      </span>
                    </div>
                  </div>
                  <a
                    href={lastResult.blobUrl}
                    download={lastResult.filename}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#EBD69C] text-[#041913] font-bold text-[11.5px] hover:brightness-105 transition shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{COPY.saveAgain[primary]}</span>
                  </a>
                </div>
              )}

              {errorMsg && !busy && (
                <div className="rounded-xl px-4 py-2.5 bg-[#351713] border border-[#C68B49]/65 text-[#F6DAB5] text-[12px] text-center">
                  {errorMsg}
                </div>
              )}

              {/* Primary Generate & Download Button */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleDownload}
                  className="flex-1 py-3 px-6 rounded-xl bg-gradient-to-l from-[#C8A24A] via-[#E1C376] to-[#A9832F] text-[#041913] font-bold text-[14px] shadow-[0_12px_30px_rgba(200,162,74,0.34)] hover:brightness-110 disabled:opacity-65 transition inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {busy ? (
                    <>
                      <Loader2 className="w-4.5 h-4.5 animate-spin" />
                      <span>{COPY.building[primary]}</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4.5 h-4.5 stroke-[2.3]" />
                      <span>{COPY.downloadBtn[primary]}</span>
                    </>
                  )}
                </button>

                {selectedModel === 'pro' && (
                  <a
                    href={activeStaticUrl}
                    download={activeStaticFilename}
                    className="py-3 px-4 rounded-xl border border-[#EBD69C]/55 bg-[#082E23] text-[#FAF0CE] hover:bg-[#0D4433] font-semibold text-[12.5px] transition inline-flex items-center justify-center gap-1.5 shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#EBD69C]" />
                    <span>{COPY.saveAgain[primary]}</span>
                  </a>
                )}
              </div>

              {/* Pre-built Instant Static .pptx File Links */}
              <div className="pt-3 border-t border-[#C8A24A]/20">
                <p className="text-[11px] font-semibold text-[#DEC072]/85 mb-2">
                  {COPY.readyStaticLabel[primary]}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const fn = buildExportFilename('pro', opt.id);
                    return (
                      <a
                        key={opt.id}
                        href={`./downloads/${fn}`}
                        download={fn}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#03130E] border border-[#C8A24A]/30 hover:border-[#EBD69C] text-[11px] font-semibold text-[#F1E5C8] hover:text-[#FAF0CE] transition"
                      >
                        <FileDown className="w-3 h-3 text-[#C8A24A]" />
                        <span>{opt.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
