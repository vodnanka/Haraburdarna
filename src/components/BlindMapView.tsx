import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Compass,
  HelpCircle,
  Printer,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { MAP_FEATURES, MAP_FEATURE_BY_ID } from '../data/mapFeatures';
import { FEATURE_PHOTOS } from '../data/realPhotos';
import { MapFeature, MapFilter, MapMode, MapSessionState } from '../data/types';
import {
  calculatePercentage,
  filterFeatures,
  getBestKey,
  getGradeEvaluation,
  shuffleArray,
} from '../utils/gameLogic';
import { AmericaMapSvg } from './AmericaMapSvg';
import { ConfirmModal } from './ConfirmModal';
import { LandscapePhoto } from './LandscapePhoto';
import { SketchnoteIllustration } from './SketchnoteIllustration';

interface BlindMapViewProps {
  session: MapSessionState;
  bestScores: Record<string, number>;
  onChangeFilter: (filter: MapFilter) => void;
  onChangeMode: (mode: MapMode) => void;
  onResetSession: () => void;
  onPracticeMistakes: (ids: string[]) => void;
  onUpdateSession: (next: MapSessionState) => void;
  onCompleteSession: (finalSession: MapSessionState) => void;
  onClearHistory: () => void;
  onOpenPrintModal: () => void;
  onJumpToHub: () => void;
}

interface FeedbackState {
  kind: 'correct' | 'wrong';
  title: string;
  detail: string;
}

export function BlindMapView({
  session,
  bestScores,
  onChangeFilter,
  onChangeMode,
  onResetSession,
  onPracticeMistakes,
  onUpdateSession,
  onCompleteSession,
  onClearHistory,
  onOpenPrintModal,
  onJumpToHub,
}: BlindMapViewProps) {
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [wrongFlashId, setWrongFlashId] = useState<string | null>(null);
  const [correctFlashId, setCorrectFlashId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [rewardFeature, setRewardFeature] = useState<MapFeature | null>(null);
  const [rewardView, setRewardView] = useState<'sketch' | 'photo'>('sketch');
  const [mobileRewardOpen, setMobileRewardOpen] = useState(false);

  const [pendingAction, setPendingAction] = useState<
    | { type: 'filter'; value: MapFilter }
    | { type: 'mode'; value: MapMode }
    | { type: 'reset' }
    | { type: 'clear-history' }
    | null
  >(null);

  const flashTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  // Reset per-question helper when queue/index restarts
  useEffect(() => {
    if (session.currentIndex === 0 && session.masteredIds.length === 0) {
      setFeedback(null);
      setShowHint(false);
      setRewardFeature(null);
      setMobileRewardOpen(false);
    }
  }, [session.currentIndex, session.masteredIds.length, session.filter, session.mode]);

  const visibleFeatures = filterFeatures(MAP_FEATURES, session.filter);
  const currentFeatureId = session.queueIds[session.currentIndex];
  const currentFeature = currentFeatureId ? MAP_FEATURE_BY_ID[currentFeatureId] : null;
  const totalQuestions = session.queueIds.length;
  const answeredCount = session.masteredIds.length;
  const accuracy = calculatePercentage(
    session.correctFirstTryIds.length,
    Math.max(1, answeredCount)
  );
  const finalAccuracy = calculatePercentage(session.correctFirstTryIds.length, totalQuestions);
  const progressPercent = calculatePercentage(answeredCount, totalQuestions);
  const bestForCurrent = bestScores[getBestKey(session.filter, session.mode)];
  const evaluation = getGradeEvaluation(finalAccuracy);

  const hasActiveProgress = !session.isFinished && (answeredCount > 0 || session.mistakeIds.length > 0);

  const requestFilterChange = (next: MapFilter) => {
    if (next === session.filter) return;
    if (hasActiveProgress) {
      setPendingAction({ type: 'filter', value: next });
    } else {
      onChangeFilter(next);
    }
  };

  const requestModeChange = (next: MapMode) => {
    if (next === session.mode) return;
    if (hasActiveProgress) {
      setPendingAction({ type: 'mode', value: next });
    } else {
      onChangeMode(next);
    }
  };

  const requestReset = () => {
    if (hasActiveProgress) {
      setPendingAction({ type: 'reset' });
    } else {
      onResetSession();
    }
  };

  const handleConfirmPending = () => {
    if (!pendingAction) return;
    if (pendingAction.type === 'filter') onChangeFilter(pendingAction.value);
    if (pendingAction.type === 'mode') onChangeMode(pendingAction.value);
    if (pendingAction.type === 'reset') onResetSession();
    if (pendingAction.type === 'clear-history') onClearHistory();
    setPendingAction(null);
  };

  const triggerFlash = (kind: 'correct' | 'wrong', id: string) => {
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    if (kind === 'correct') {
      setCorrectFlashId(id);
      setWrongFlashId(null);
    } else {
      setWrongFlashId(id);
      setCorrectFlashId(null);
    }
    flashTimerRef.current = window.setTimeout(() => {
      setCorrectFlashId(null);
      setWrongFlashId(null);
    }, 650);
  };

  const handleSelectFeature = (clicked: MapFeature) => {
    if (session.isFinished || !currentFeature) return;

    // Pokud žák klikl na již zvládnutý bod, zobrazíme mu znovu jeho sketchnote kartu
    if (session.masteredIds.includes(clicked.id)) {
      setRewardFeature(clicked);
      setRewardView('sketch');
      if (window.innerWidth < 1024) {
        setMobileRewardOpen(true);
      }
      setFeedback({
        kind: 'correct',
        title: `To je ${clicked.name}`,
        detail: 'Tento pojem už máš zvládnutý — připomínáš si ho na sketchnote kartě.',
      });
      return;
    }

    if (clicked.id === currentFeature.id) {
      triggerFlash('correct', clicked.id);
      const isFirstTry = session.currentWrongCount === 0;
      const nextMastered = [...session.masteredIds, clicked.id];
      const nextFirstTry = isFirstTry
        ? [...session.correctFirstTryIds, clicked.id]
        : session.correctFirstTryIds;
      const nextIndex = session.currentIndex + 1;
      const finished = nextIndex >= session.queueIds.length;

      const updated: MapSessionState = {
        ...session,
        currentIndex: nextIndex,
        masteredIds: nextMastered,
        correctFirstTryIds: nextFirstTry,
        currentWrongCount: 0,
        isFinished: finished,
      };

      setRewardFeature(clicked);
      setRewardView('sketch');
      if (window.innerWidth < 1024) {
        setMobileRewardOpen(true);
      }
      setShowHint(false);
      setFeedback({
        kind: 'correct',
        title: isFirstTry ? `Skvěle! ${clicked.name}` : `Správně! ${clicked.name}`,
        detail: isFirstTry
          ? 'Trefil/a jsi to hned na první pokus. Prohlédni si sketchnote odměnu.'
          : 'Správný bod nalezen. Pojďme na další tvar!',
      });

      if (finished) {
        onCompleteSession(updated);
      } else {
        onUpdateSession(updated);
      }
    } else {
      triggerFlash('wrong', clicked.id);
      const nextMistakes = session.mistakeIds.includes(currentFeature.id)
        ? session.mistakeIds
        : [...session.mistakeIds, currentFeature.id];

      const updated: MapSessionState = {
        ...session,
        mistakeIds: nextMistakes,
        currentWrongCount: session.currentWrongCount + 1,
      };
      onUpdateSession(updated);

      const shouldAutoHint = session.mode === 'uceni' || session.currentWrongCount + 1 >= 2;
      if (shouldAutoHint) {
        setShowHint(true);
      }

      setFeedback({
        kind: 'wrong',
        title:
          session.mode === 'uceni'
            ? `To je ${clicked.name}, ne ${currentFeature.name}`
            : 'Zkus jiný bod na mapě',
        detail: shouldAutoHint
          ? `Nápověda: ${currentFeature.hint}`
          : 'Hledaný pojem leží v jiné části Ameriky. Klikni na další bod.',
      });
    }
  };

  const handleSkipCurrent = () => {
    if (!currentFeature || session.isFinished) return;
    const remaining = session.queueIds.slice(session.currentIndex + 1);
    const reordered = [
      ...session.queueIds.slice(0, session.currentIndex),
      ...shuffleArray([...remaining, currentFeature.id]),
    ];
    onUpdateSession({
      ...session,
      queueIds: reordered,
      currentWrongCount: 0,
    });
    setShowHint(false);
    setFeedback(null);
  };

  const hintTargetId =
    !session.isFinished && currentFeature && session.mode === 'uceni' && showHint
      ? currentFeature.id
      : null;

  return (
    <section aria-label="Slepá klikací mapa Ameriky" className="space-y-5">
      {/* Pracovní lišta filtrů a režimu (pod hlavní hlavičkou) */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-3">
          {/* Filtr sady pojmů */}
          <div
            className="inline-flex items-center gap-1 rounded-xl bg-slate-100 p-1"
            role="group"
            aria-label="Filtr geografických pojmů"
          >
            {(
              [
                ['vse', 'Vše (20)'],
                ['povrch', 'Povrch (10)'],
                ['pobrezi', 'Pobřeží (10)'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => requestFilterChange(val)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  session.filter === val
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Přepínač režimu */}
          <div
            className="inline-flex items-center gap-1 rounded-xl bg-slate-100 p-1"
            role="group"
            aria-label="Režim procvičování"
          >
            {(
              [
                ['uceni', 'Učení'],
                ['test', 'Test'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => requestModeChange(val)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  session.mode === val
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="text-sm text-slate-600 tabular-nums">
            {bestForCurrent !== undefined ? (
              <span>
                Rekord: <strong className="text-slate-900">{bestForCurrent} %</strong>
              </span>
            ) : (
              <span>Zatím bez rekordu</span>
            )}
          </div>
          <button
            type="button"
            onClick={requestReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw size={15} />
            Nové kolo
          </button>
        </div>
      </div>

      {/* Hlavní 2-zónový pracovní prostor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Levá zóna: interaktivní SVG mapa */}
        <div className="lg:col-span-7 xl:col-span-8">
          <AmericaMapSvg
            features={visibleFeatures}
            masteredIds={session.masteredIds}
            wrongFlashId={wrongFlashId}
            correctFlashId={correctFlashId}
            hintTargetId={hintTargetId}
            isFinished={session.isFinished}
            onSelectFeature={handleSelectFeature}
          />
          <p className="mt-2.5 text-xs text-slate-500">
            Tip: Klikni na jakýkoli již zvládnutý zelený bod pro znovuzobrazení jeho sketchnote karty.
          </p>
        </div>

        {/* Pravá zóna: úkol, skóre a sketchnote odměna */}
        <div className="lg:col-span-5 xl:col-span-4 space-y-4 lg:sticky lg:top-20">
          {/* Ukazatel postupu */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700 tabular-nums">
                Postup: <strong className="text-slate-900">{answeredCount}</strong> / {totalQuestions}
              </span>
              <span className="font-semibold text-sky-700 tabular-nums">
                {answeredCount > 0 ? `Úspěšnost ${accuracy} %` : 'Připraveno'}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-emerald-500"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {!session.isFinished && currentFeature ? (
              <div className="pt-2 space-y-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Najdi na mapě · {currentFeature.category === 'povrch' ? 'Povrch' : 'Pobřeží'} ·{' '}
                    {currentFeature.kindLabel}
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900">
                    {currentFeature.name}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-900 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <HelpCircle size={15} />
                    {showHint ? 'Skrýt nápovědu' : 'Zobrazit nápovědu'}
                  </button>
                  {totalQuestions - session.currentIndex > 1 && (
                    <button
                      type="button"
                      onClick={handleSkipCurrent}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Přeskočit na později
                    </button>
                  )}
                </div>

                <AnimatePresence initial={false}>
                  {showHint && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="rounded-xl bg-amber-50/90 border border-amber-200/80 p-3.5 text-sm text-amber-950"
                    >
                      <strong className="font-semibold">Nápověda: </strong>
                      {currentFeature.hint}
                      {session.mode === 'uceni' && (
                        <span className="block mt-1 text-xs text-amber-800">
                          V režimu Učení jsme hledaný bod na mapě jemně zvýraznili žlutým kruhem.
                        </span>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  {feedback && (
                    <motion.div
                      key={`${feedback.kind}-${feedback.title}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      role="status"
                      className={`rounded-xl border p-3.5 flex items-start gap-2.5 text-sm ${
                        feedback.kind === 'correct'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-red-50 border-red-200 text-red-950'
                      }`}
                    >
                      {feedback.kind === 'correct' ? (
                        <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle size={18} className="text-red-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="font-semibold">{feedback.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed opacity-90">
                          {feedback.detail}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              /* Souhrn po dokončení sady */
              <div className="pt-2 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-emerald-700">Kolo dokončeno</p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                    {evaluation.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{evaluation.message}</p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 rounded-xl bg-slate-50 border border-slate-200 p-3 text-center tabular-nums">
                  <div>
                    <p className="text-xs text-slate-500">Na 1. pokus</p>
                    <p className="font-display text-xl font-bold text-slate-900">
                      {session.correctFirstTryIds.length}/{totalQuestions}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Úspěšnost</p>
                    <p className="font-display text-xl font-bold text-sky-700">{finalAccuracy} %</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Známka</p>
                    <p className="font-display text-xl font-bold text-emerald-700">
                      {evaluation.schoolMark}
                    </p>
                  </div>
                </div>

                {session.mistakeIds.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-slate-700">
                      Pojmy k procvičení ({session.mistakeIds.length}):
                    </p>
                    <p className="text-sm text-slate-600">
                      {session.mistakeIds.map((id) => MAP_FEATURE_BY_ID[id]?.name).join(' · ')}
                    </p>
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={onOpenPrintModal}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer"
                  >
                    <Printer size={16} />
                    Vytisknout protokol (PDF)
                  </button>
                  {session.mistakeIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onPracticeMistakes(session.mistakeIds)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer"
                    >
                      Procvičit jen chyby ({session.mistakeIds.length})
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onResetSession}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <RotateCcw size={15} />
                    Spustit nové kolo
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sketchnote odměna (Desktop panel) */}
          <div className="hidden lg:block">
            <AnimatePresence mode="wait">
              {rewardFeature ? (
                <motion.div
                  key={rewardFeature.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium text-emerald-700">
                        Sketchnote karta · {rewardFeature.kindLabel}
                      </p>
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {rewardFeature.name}
                      </h3>
                    </div>
                    {rewardFeature.metric && (
                      <span className="text-xs font-mono font-medium text-slate-600 tabular-nums shrink-0 mt-1">
                        {rewardFeature.metric}
                      </span>
                    )}
                  </div>

                  {FEATURE_PHOTOS[rewardFeature.id] && (
                    <div
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
                      role="group"
                      aria-label="Zobrazení odměny"
                    >
                      <button
                        type="button"
                        onClick={() => setRewardView('sketch')}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                          rewardView === 'sketch'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Sketchnote
                      </button>
                      <button
                        type="button"
                        onClick={() => setRewardView('photo')}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                          rewardView === 'photo'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Pohled z krajiny
                      </button>
                    </div>
                  )}

                  {rewardView === 'photo' && FEATURE_PHOTOS[rewardFeature.id] ? (
                    <LandscapePhoto photo={FEATURE_PHOTOS[rewardFeature.id]} compact />
                  ) : (
                    <SketchnoteIllustration type={rewardFeature.sketchnote} />
                  )}

                  <p className="text-sm leading-relaxed text-slate-700">{rewardFeature.fact}</p>
                  <p className="text-xs text-slate-500">Oblast: {rewardFeature.regionLabel}</p>
                </motion.div>
              ) : (
                <motion.div
                  key="empty-reward"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-5 text-center space-y-2"
                >
                  <Compass size={26} className="mx-auto text-sky-600" />
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    Sketchnote odměna čeká
                  </h3>
                  <p className="text-sm text-slate-600">
                    Za každý správně nalezený pojem na mapě se ti zde odemkne ručně kreslená
                    ilustrace typu krajiny s krátkou zajímavostí.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Rychlé akce dole v panelu */}
          <div className="flex items-center justify-between px-1 text-xs text-slate-500">
            <button
              type="button"
              onClick={onJumpToHub}
              className="hover:text-sky-700 underline underline-offset-2 transition-colors cursor-pointer"
            >
              Otevřít Výukový hub
            </button>
            <button
              type="button"
              onClick={() => setPendingAction({ type: 'clear-history' })}
              className="inline-flex items-center gap-1 hover:text-red-700 transition-colors cursor-pointer"
            >
              <Trash2 size={13} />
              Smazat rekordy
            </button>
          </div>
        </div>
      </div>

      {/* Mobilní vyskakovací sketchnote karta po správném kliku */}
      <AnimatePresence>
        {mobileRewardOpen && rewardFeature && (
          <div
            className="fixed inset-0 z-40 flex items-end justify-center p-3 lg:hidden no-print"
            role="dialog"
            aria-modal="true"
            aria-label={`Sketchnote karta: ${rewardFeature.name}`}
          >
            <motion.div
              className="absolute inset-0 bg-slate-900/45 backdrop-blur-[1px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileRewardOpen(false)}
            />
            <motion.div
              className="relative z-10 w-full max-w-md rounded-2xl bg-white p-4 shadow-2xl border border-slate-200 space-y-3"
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 120, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-emerald-700">
                    Správně · {rewardFeature.kindLabel}
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {rewardFeature.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileRewardOpen(false)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                  aria-label="Zavřít sketchnote kartu"
                >
                  <X size={18} />
                </button>
              </div>
              {FEATURE_PHOTOS[rewardFeature.id] && (
                <div
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
                  role="group"
                  aria-label="Zobrazení odměny"
                >
                  <button
                    type="button"
                    onClick={() => setRewardView('sketch')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      rewardView === 'sketch'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    Sketchnote
                  </button>
                  <button
                    type="button"
                    onClick={() => setRewardView('photo')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      rewardView === 'photo'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    Pohled z krajiny
                  </button>
                </div>
              )}
              {rewardView === 'photo' && FEATURE_PHOTOS[rewardFeature.id] ? (
                <LandscapePhoto photo={FEATURE_PHOTOS[rewardFeature.id]} compact />
              ) : (
                <SketchnoteIllustration type={rewardFeature.sketchnote} />
              )}
              <p className="text-sm leading-relaxed text-slate-700">{rewardFeature.fact}</p>
              <button
                type="button"
                onClick={() => setMobileRewardOpen(false)}
                className="w-full rounded-xl bg-sky-600 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
              >
                {session.isFinished ? 'Zobrazit vyhodnocení' : 'Pokračovat na další pojem'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Vlastní potvrzovací modal bez alert()/confirm() */}
      <ConfirmModal
        open={pendingAction !== null}
        title={
          pendingAction?.type === 'clear-history'
            ? 'Smazat uložené rekordy?'
            : 'Začít nové kolo?'
        }
        description={
          pendingAction?.type === 'clear-history'
            ? 'Tímto krokem vymažeš nejlepší výsledky a historii uloženou v tomto prohlížeči. Hodí se to například před odchodem ze sdíleného školního počítače.'
            : 'Právě máš rozehrané kolo. Pokud přepneš nastavení nebo spustíš nové kolo, aktuální postup se resetuje.'
        }
        confirmLabel={
          pendingAction?.type === 'clear-history' ? 'Ano, smazat' : 'Ano, resetovat'
        }
        tone={pendingAction?.type === 'clear-history' ? 'danger' : 'primary'}
        onConfirm={handleConfirmPending}
        onCancel={() => setPendingAction(null)}
      />
    </section>
  );
}
