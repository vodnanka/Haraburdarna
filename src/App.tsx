import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Printer } from 'lucide-react';
import { BlindMapView } from './components/BlindMapView';
import { LearningHubView } from './components/LearningHubView';
import { PrintableProtocol, PrintModal } from './components/PrintReport';
import { MAP_FEATURES } from './data/mapFeatures';
import { AppView, AttemptRecord, MapFilter, MapMode, MapSessionState } from './data/types';
import {
  calculatePercentage,
  clearAllStoredProgress,
  createNewSession,
  loadAttemptHistory,
  loadBestScores,
  saveAttemptRecord,
  saveBestScore,
  shuffleArray,
} from './utils/gameLogic';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('mapa');
  const [session, setSession] = useState<MapSessionState>(() =>
    createNewSession(MAP_FEATURES, 'vse', 'uceni')
  );
  const [bestScores, setBestScores] = useState<Record<string, number>>(() => loadBestScores());
  const [history, setHistory] = useState<AttemptRecord[]>(() => loadAttemptHistory());
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('');

  const handleChangeFilter = (filter: MapFilter) => {
    setSession(createNewSession(MAP_FEATURES, filter, session.mode));
  };

  const handleChangeMode = (mode: MapMode) => {
    setSession(createNewSession(MAP_FEATURES, session.filter, mode));
  };

  const handleResetSession = () => {
    setSession(createNewSession(MAP_FEATURES, session.filter, session.mode));
  };

  const handlePracticeMistakes = (mistakeIds: string[]) => {
    const queue = shuffleArray(mistakeIds);
    setSession({
      filter: session.filter,
      mode: 'uceni',
      queueIds: queue,
      currentIndex: 0,
      correctFirstTryIds: [],
      masteredIds: [],
      mistakeIds: [],
      currentWrongCount: 0,
      isFinished: queue.length === 0,
    });
  };

  const handleCompleteSession = (finalSession: MapSessionState) => {
    setSession(finalSession);
    const total = finalSession.queueIds.length;
    const correctFirstTry = finalSession.correctFirstTryIds.length;
    const percentage = calculatePercentage(correctFirstTry, total);

    const updatedBest = saveBestScore(finalSession.filter, finalSession.mode, percentage);
    setBestScores((prev) => ({
      ...prev,
      [`${finalSession.filter}__${finalSession.mode}`]: updatedBest,
    }));

    const record: AttemptRecord = {
      id: `${Date.now()}`,
      dateIso: new Date().toISOString(),
      mode: finalSession.mode,
      filter: finalSession.filter,
      totalQuestions: total,
      correctFirstTry,
      percentage,
      masteredIds: finalSession.masteredIds,
      mistakeIds: finalSession.mistakeIds,
    };
    setHistory(saveAttemptRecord(record));
  };

  const handleClearHistory = () => {
    clearAllStoredProgress();
    setBestScores({});
    setHistory([]);
  };

  const handlePrintNow = () => {
    setPrintModalOpen(false);
    // Krátká pauza, aby se modal před otevřením tiskového dialogu skryl
    window.setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        {/* Horní navigační lišta — čistý 3-zónový kontrakt */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm no-print">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
            {/* Zóna 1: Název */}
            <button
              type="button"
              onClick={() => setActiveView('mapa')}
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Atlas Ameriky
            </button>

            {/* Zóna 2: Hlavní přepínání modulů */}
            <nav
              className="flex items-center gap-4 sm:gap-7 text-sm font-medium"
              aria-label="Hlavní navigace"
            >
              <button
                type="button"
                onClick={() => setActiveView('mapa')}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeView === 'mapa'
                    ? 'text-sky-700 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Slepá mapa
                {activeView === 'mapa' && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 bottom-0 h-0.5 bg-sky-600 rounded-full"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveView('hub')}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeView === 'hub'
                    ? 'text-sky-700 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Výukový hub
                {activeView === 'hub' && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 bottom-0 h-0.5 bg-sky-600 rounded-full"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </button>
            </nav>

            {/* Zóna 3: Hlavní akce — Tisk výsledků */}
            <button
              type="button"
              onClick={() => setPrintModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer size={15} />
              <span className="hidden sm:inline">Tisk výsledků</span>
              <span className="sm:hidden">Tisk</span>
            </button>
          </div>
        </header>

        {/* Hlavní obsah */}
        <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-6 sm:py-8 no-print">
          {/* Stručný titulek nad slepou mapou */}
          {activeView === 'mapa' && (
            <div className="mb-5">
              <p className="text-xs font-medium text-slate-500">
                Zeměpis · 7. ročník ZŠ · Severní a Jižní Amerika
              </p>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Slepá mapa povrchu a pobřeží Ameriky
              </h1>
            </div>
          )}

          <AnimatePresence mode="wait">
            {activeView === 'mapa' ? (
              <motion.div
                key="view-mapa"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <BlindMapView
                  session={session}
                  bestScores={bestScores}
                  onChangeFilter={handleChangeFilter}
                  onChangeMode={handleChangeMode}
                  onResetSession={handleResetSession}
                  onPracticeMistakes={handlePracticeMistakes}
                  onUpdateSession={setSession}
                  onCompleteSession={handleCompleteSession}
                  onClearHistory={handleClearHistory}
                  onOpenPrintModal={() => setPrintModalOpen(true)}
                  onJumpToHub={() => setActiveView('hub')}
                />
              </motion.div>
            ) : (
              <motion.div
                key="view-hub"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <LearningHubView onGoToMap={() => setActiveView('mapa')} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Tichá patička */}
        <footer className="border-t border-slate-200 bg-white no-print">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
            <span>Atlas Ameriky · Výuková pomůcka pro 7. ročník ZŠ</span>
            <span>Funguje offline v prohlížeči · Bez ukládání dat na server</span>
          </div>
        </footer>

        {/* Modal pro nastavení a spuštění tisku */}
        <PrintModal
          open={printModalOpen}
          session={session}
          studentName={studentName}
          studentClass={studentClass}
          onChangeStudentName={setStudentName}
          onChangeStudentClass={setStudentClass}
          onClose={() => setPrintModalOpen(false)}
          onPrint={handlePrintNow}
        />

        {/* Tiskový protokol viditelný výhradně v @media print */}
        <PrintableProtocol
          session={session}
          history={history}
          studentName={studentName}
          studentClass={studentClass}
        />
      </div>
    </MotionConfig>
  );
}
