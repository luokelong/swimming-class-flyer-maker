import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { SwimmingFlyerCanvas, THEME_OPTIONS } from './components/SwimmingFlyerCanvas';
import type {
  FlyerFormState,
  HostContext,
  HostTier,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_SLUG = 'swimming-class-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const DEFAULT_FORM_STATE: FlyerFormState = {
  socialHandle: '@bluewaveswim',
  headlineLine1: 'Swimming',
  headlineLine2: 'Class',
  registrationHeading: 'OPEN REGISTRATION',
  eventDate: 'June 15, 2026',
  addressLine1: '420 Maple Pool Rd.,',
  addressLine2: 'Brookside, CA 94110',
  description:
    'Build water confidence and strong freestyle technique with certified instructors. Small-group lessons welcome beginners and intermediate swimmers in our heated indoor pool.',
  ctaLabel: 'JOIN NOW',
  website: 'www.bluewaveswim.com',
  showPriceBadge: true,
  pricePrefix: 'ONLY',
  priceAmount: '$70',
  pricePeriod: 'PER MONTH',
  showDecorations: true,
  paperSize: 'letter',
  themeId: 'aqua-poolside',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));

function sanitizeString(
  raw: Record<string, unknown>,
  key: keyof FlyerFormState,
  fallback: string,
  maxLength: number
): string {
  const val = raw[key];
  return typeof val === 'string' ? val.slice(0, maxLength) : fallback;
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: FlyerFormState
): FlyerFormState {
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    socialHandle: sanitizeString(raw, 'socialHandle', defaults.socialHandle, 32),
    headlineLine1: sanitizeString(raw, 'headlineLine1', defaults.headlineLine1, 20),
    headlineLine2: sanitizeString(raw, 'headlineLine2', defaults.headlineLine2, 20),
    registrationHeading: sanitizeString(
      raw,
      'registrationHeading',
      defaults.registrationHeading,
      28
    ),
    eventDate: sanitizeString(raw, 'eventDate', defaults.eventDate, 32),
    addressLine1: sanitizeString(raw, 'addressLine1', defaults.addressLine1, 36),
    addressLine2: sanitizeString(raw, 'addressLine2', defaults.addressLine2, 36),
    description: sanitizeString(raw, 'description', defaults.description, 210),
    ctaLabel: sanitizeString(raw, 'ctaLabel', defaults.ctaLabel, 18),
    website: sanitizeString(raw, 'website', defaults.website, 42),
    showPriceBadge:
      typeof raw.showPriceBadge === 'boolean'
        ? raw.showPriceBadge
        : defaults.showPriceBadge,
    pricePrefix: sanitizeString(raw, 'pricePrefix', defaults.pricePrefix, 14),
    priceAmount: sanitizeString(raw, 'priceAmount', defaults.priceAmount, 10),
    pricePeriod: sanitizeString(raw, 'pricePeriod', defaults.pricePeriod, 18),
    showDecorations:
      typeof raw.showDecorations === 'boolean'
        ? raw.showDecorations
        : defaults.showDecorations,
    paperSize,
    themeId,
  };
}

function toSafeFilename(line1: string, line2: string): string {
  const combined = `${line1} ${line2}`.trim();
  const slug = combined
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug ? `${slug}-flyer` : TOOL_SLUG}.pdf`;
}

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    socialHandle,
    headlineLine1,
    headlineLine2,
    registrationHeading,
    eventDate,
    addressLine1,
    addressLine2,
    description,
    ctaLabel,
    website,
    showPriceBadge,
    pricePrefix,
    priceAmount,
    pricePeriod,
    showDecorations,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof FlyerFormState>(field: K, value: FlyerFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Flyer reset',
      detail:
        'Restored default swimming class details, US Letter paper size, and Aqua Poolside theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(headlineLine1, headlineLine2);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Headline & Registration */}
      <section aria-labelledby="section-headline" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-headline" className="text-xs font-semibold text-slate-900">
            1. Headline &amp; Registration
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="headline-line-1" className="text-xs font-medium text-slate-700">
                Headline Line 1
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineLine1.length}/20
              </span>
            </div>
            <input
              id="headline-line-1"
              type="text"
              value={headlineLine1}
              maxLength={20}
              onChange={(e) => updateFormField('headlineLine1', e.target.value)}
              placeholder="Swimming"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="headline-line-2" className="text-xs font-medium text-slate-700">
                Headline Line 2
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineLine2.length}/20
              </span>
            </div>
            <input
              id="headline-line-2"
              type="text"
              value={headlineLine2}
              maxLength={20}
              onChange={(e) => updateFormField('headlineLine2', e.target.value)}
              placeholder="Class"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="social-handle" className="text-xs font-medium text-slate-700">
              Social Handle <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {socialHandle.length}/32
            </span>
          </div>
          <input
            id="social-handle"
            type="text"
            value={socialHandle}
            maxLength={32}
            onChange={(e) => updateFormField('socialHandle', e.target.value)}
            placeholder="@bluewaveswim"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="reg-heading" className="text-xs font-medium text-slate-700">
                Registration Heading
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {registrationHeading.length}/28
              </span>
            </div>
            <input
              id="reg-heading"
              type="text"
              value={registrationHeading}
              maxLength={28}
              onChange={(e) => updateFormField('registrationHeading', e.target.value)}
              placeholder="OPEN REGISTRATION"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="event-date" className="text-xs font-medium text-slate-700">
                Start Date
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {eventDate.length}/32
              </span>
            </div>
            <input
              id="event-date"
              type="text"
              value={eventDate}
              maxLength={32}
              onChange={(e) => updateFormField('eventDate', e.target.value)}
              placeholder="June 15, 2026"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="address-line-1" className="text-xs font-medium text-slate-700">
              Address Line 1
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {addressLine1.length}/36
            </span>
          </div>
          <input
            id="address-line-1"
            type="text"
            value={addressLine1}
            maxLength={36}
            onChange={(e) => updateFormField('addressLine1', e.target.value)}
            placeholder="420 Maple Pool Rd.,"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="address-line-2" className="text-xs font-medium text-slate-700">
              Address Line 2
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {addressLine2.length}/36
            </span>
          </div>
          <input
            id="address-line-2"
            type="text"
            value={addressLine2}
            maxLength={36}
            onChange={(e) => updateFormField('addressLine2', e.target.value)}
            placeholder="Brookside, CA 94110"
            className={INPUT_CLASS}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Program Details, Price & Artwork */}
      <section aria-labelledby="section-details" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-details" className="text-xs font-semibold text-slate-900">
            2. Details, Price &amp; Artwork
          </h2>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="class-description" className="text-xs font-medium text-slate-700">
              Class Description
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {description.length}/210
            </span>
          </div>
          <textarea
            id="class-description"
            rows={3}
            value={description}
            maxLength={210}
            onChange={(e) => updateFormField('description', e.target.value)}
            placeholder="Describe your swim levels, coaches, and pool schedule..."
            className={`${INPUT_CLASS} resize-y leading-relaxed`}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="cta-label" className="text-xs font-medium text-slate-700">
                Button Text
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {ctaLabel.length}/18
              </span>
            </div>
            <input
              id="cta-label"
              type="text"
              value={ctaLabel}
              maxLength={18}
              onChange={(e) => updateFormField('ctaLabel', e.target.value)}
              placeholder="JOIN NOW"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="website-contact" className="text-xs font-medium text-slate-700">
                Website or Phone
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {website.length}/42
              </span>
            </div>
            <input
              id="website-contact"
              type="text"
              value={website}
              maxLength={42}
              onChange={(e) => updateFormField('website', e.target.value)}
              placeholder="www.bluewaveswim.com"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        {/* Toggle: Show Price Badge */}
        <div className="pt-1 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span id="price-badge-label" className="text-xs font-medium text-slate-800 block">
                Circular Price Badge
              </span>
              <span className="text-[11px] text-slate-500 block">
                Display monthly fee callout in lower-right corner
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={showPriceBadge}
              aria-labelledby="price-badge-label"
              onClick={() => updateFormField('showPriceBadge', !showPriceBadge)}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                showPriceBadge ? 'bg-slate-900' : 'bg-slate-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                  showPriceBadge ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {showPriceBadge ? (
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <label htmlFor="price-prefix" className="text-[11px] font-medium text-slate-600 block">
                  Prefix
                </label>
                <input
                  id="price-prefix"
                  type="text"
                  value={pricePrefix}
                  maxLength={14}
                  onChange={(e) => updateFormField('pricePrefix', e.target.value)}
                  placeholder="ONLY"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="price-amount" className="text-[11px] font-medium text-slate-600 block">
                  Price
                </label>
                <input
                  id="price-amount"
                  type="text"
                  value={priceAmount}
                  maxLength={10}
                  onChange={(e) => updateFormField('priceAmount', e.target.value)}
                  placeholder="$70"
                  className={`${INPUT_CLASS} font-tabular`}
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="price-period" className="text-[11px] font-medium text-slate-600 block">
                  Period
                </label>
                <input
                  id="price-period"
                  type="text"
                  value={pricePeriod}
                  maxLength={18}
                  onChange={(e) => updateFormField('pricePeriod', e.target.value)}
                  placeholder="PER MONTH"
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          ) : null}

          {/* Toggle: Show Decorative Leaves & Sparkles */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="min-w-0">
              <span id="decorations-label" className="text-xs font-medium text-slate-800 block">
                Decorative Leaves &amp; Sparkles
              </span>
              <span className="text-[11px] text-slate-500 block">
                Show botanical sprigs, four-point sparkles &amp; corner doodles
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={showDecorations}
              aria-labelledby="decorations-label"
              onClick={() => updateFormField('showDecorations', !showDecorations)}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                showDecorations ? 'bg-slate-900' : 'bg-slate-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                  showDecorations ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            3. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 32–80 lb (120–220 gsm) matte flyer stock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; in your PDF viewer so
          text margins and poster proportions remain exact.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Match Paper to Your Theme
          </strong>
          Use smooth 32–65 lb matte presentation paper for rich color themes, or standard 24 lb
          copy paper with Ink Saver for economical community handouts.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Crisp Scalable Vector Art
          </strong>
          Every swimmer curve, botanical leaf, and headline exports as pure vector paths so
          flyers print cleanly at any home or print-shop resolution.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Swimming Class Flyer Maker"
      toolSubtitle="Customize class details, pricing, illustration & print themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <SwimmingFlyerCanvas
          form={formState}
          paper={paper}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
