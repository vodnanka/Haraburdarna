import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import { MAP_FEATURE_BY_ID } from '../data/mapFeatures';
import { AttemptRecord, MapSessionState } from '../data/types';
import {
  calculatePercentage,
  formatCzechDate,
  getFilterLabel,
  getGradeEvaluation,
  getModeLabel,
} from '../utils/gameLogic';

interface PrintReportProps {
  open: boolean;
  session: MapSessionState;
  history: AttemptRecord[];
  studentName: string;
  studentClass: string;
  onChangeStudentName: (v: string) => void;
  onChangeStudentClass: (v: string) => void;
  onClose: () => void;
  onPrint: () => void;
}

export function PrintModal({
  open,
  session,
  studentName,
  studentClass,
  onChangeStudentName,
  onChangeStudentClass,
  onClose,
  onPrint,
}: Omit<PrintReportProps, 'history'>) {
  const total = session.queueIds.length;
  const answered = session.masteredIds.length;
  const firstTry = session.correctFirstTryIds.length;
  const percentage = calculatePercentage(firstTry, session.isFinished ? total : Math.max(1, answered));
  const evaluation = getGradeEvaluation(percentage);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="print-modal-title"
        >
          <motion.div
            className="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="relative z-10 w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl border border-slate-200 space-y-5"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="print-modal-title"
                  className="font-display text-xl font-bold text-slate-900"
                >
                  Tisk protokolu výsledků
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Vyplň údaje pro přehledný tisk nebo uložení do PDF. Prázdná pole můžeš dopsat i
                  ručně.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Zavřít okno tisku"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label
                  htmlFor="student-name-input"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Jméno a příjmení žáka
                </label>
                <input
                  id="student-name-input"
                  type="text"
                  value={studentName}
                  onChange={(e) => onChangeStudentName(e.target.value)}
                  placeholder="např. Jana Nováková"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="student-class-input"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Třída
                </label>
                <input
                  id="student-class-input"
                  type="text"
                  value={studentClass}
                  onChange={(e) => onChangeStudentClass(e.target.value)}
                  placeholder="7.A"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm tabular-nums">
              <div className="flex justify-between">
                <span className="text-slate-600">Sada a režim:</span>
                <span className="font-medium text-slate-900">
                  {getFilterLabel(session.filter)} · {getModeLabel(session.mode)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Zvládnuto pojmů:</span>
                <span className="font-medium text-slate-900">
                  {answered} / {total}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Správně na první pokus:</span>
                <span className="font-semibold text-emerald-700">
                  {firstTry} ({answered > 0 ? `${percentage} %` : '—'})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Orientační hodnocení:</span>
                <span className="font-semibold text-sky-700">
                  {answered > 0 ? `Známka ${evaluation.schoolMark}` : 'Zatím nehodnoceno'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Zrušit
              </button>
              <button
                type="button"
                onClick={onPrint}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer"
              >
                <Printer size={16} />
                Vytisknout / uložit PDF
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/** Čistý tiskový arch A4 viditelný pouze při tisku (@media print) */
export function PrintableProtocol({
  session,
  history,
  studentName,
  studentClass,
}: Pick<PrintReportProps, 'session' | 'history' | 'studentName' | 'studentClass'>) {
  const total = session.queueIds.length;
  const answered = session.masteredIds.length;
  const firstTry = session.correctFirstTryIds.length;
  const percentage = calculatePercentage(firstTry, session.isFinished ? total : Math.max(1, answered));
  const evaluation = getGradeEvaluation(percentage);
  const todayText = formatCzechDate(new Date().toISOString());

  return (
    <div className="print-only text-slate-900 space-y-6">
      <div className="border-b-2 border-slate-900 pb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
            Zeměpis · 7. ročník ZŠ · Atlas Ameriky
          </p>
          <h1 className="font-display text-2xl font-bold mt-1">
            Protokol ze slepé mapy — Povrch a pobřeží Ameriky
          </h1>
        </div>
        <p className="text-sm font-medium tabular-nums">Datum: {todayText}</p>
      </div>

      {/* Údaje o žákovi */}
      <div className="grid grid-cols-3 gap-4 text-sm">
        <div className="col-span-2 border-b border-slate-400 pb-1">
          <span className="text-slate-500">Jméno a příjmení: </span>
          <strong className="text-slate-900">{studentName || '____________________________'}</strong>
        </div>
        <div className="border-b border-slate-400 pb-1">
          <span className="text-slate-500">Třída: </span>
          <strong className="text-slate-900">{studentClass || '________'}</strong>
        </div>
      </div>

      {/* Souhrnné výsledky */}
      <div className="grid grid-cols-4 gap-3 rounded-xl border border-slate-300 p-4 text-center tabular-nums print-break-inside-avoid">
        <div>
          <p className="text-xs text-slate-500">Režim</p>
          <p className="text-sm font-bold mt-1">{getModeLabel(session.mode)}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Sada pojmů</p>
          <p className="text-sm font-bold mt-1">{getFilterLabel(session.filter)}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Na 1. pokus</p>
          <p className="text-lg font-bold mt-0.5">
            {firstTry} / {session.isFinished ? total : answered} ({answered > 0 ? `${percentage} %` : '—'})
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Orientační známka</p>
          <p className="text-lg font-bold mt-0.5">{answered > 0 ? evaluation.schoolMark : '—'}</p>
        </div>
      </div>

      {/* Dvousloupcový přehled zvládnutých pojmů a chyb */}
      <div className="grid grid-cols-2 gap-6 print-break-inside-avoid">
        <div>
          <h2 className="text-sm font-bold border-b border-slate-300 pb-1.5 mb-2">
            Zvládnuté pojmy ({session.masteredIds.length})
          </h2>
          {session.masteredIds.length > 0 ? (
            <ul className="space-y-1 text-xs">
              {session.masteredIds.map((id) => {
                const feat = MAP_FEATURE_BY_ID[id];
                const wasMistake = session.mistakeIds.includes(id);
                return (
                  <li key={id} className="flex items-center justify-between gap-2">
                    <span>
                      {wasMistake ? '•' : '✓'} {feat?.name ?? id}
                    </span>
                    <span className="text-slate-500">{feat?.kindLabel}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-xs text-slate-500">Zatím nebyly označeny žádné pojmy.</p>
          )}
        </div>

        <div>
          <h2 className="text-sm font-bold border-b border-slate-300 pb-1.5 mb-2">
            Chyby k procvičení ({session.mistakeIds.length})
          </h2>
          {session.mistakeIds.length > 0 ? (
            <ul className="space-y-1 text-xs">
              {session.mistakeIds.map((id) => {
                const feat = MAP_FEATURE_BY_ID[id];
                return (
                  <li key={id} className="flex items-center justify-between gap-2">
                    <span>△ {feat?.name ?? id}</span>
                    <span className="text-slate-500">{feat?.regionLabel}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-xs text-emerald-800 font-medium">
              Žádné chyby v aktuálním pokusu!
            </p>
          )}
        </div>
      </div>

      {/* Historie předchozích dokončených pokusů */}
      {history.length > 0 && (
        <div className="print-break-inside-avoid pt-2">
          <h2 className="text-sm font-bold border-b border-slate-300 pb-1.5 mb-2">
            Poslední dokončené pokusy (z tohoto zařízení)
          </h2>
          <table className="w-full text-xs text-left border-collapse tabular-nums">
            <thead>
              <tr className="border-b border-slate-300 text-slate-600">
                <th className="py-1.5">Datum</th>
                <th className="py-1.5">Režim</th>
                <th className="py-1.5">Sada</th>
                <th className="py-1.5 text-right">Na 1. pokus</th>
                <th className="py-1.5 text-right">Úspěšnost</th>
              </tr>
            </thead>
            <tbody>
              {history.slice(0, 5).map((rec) => (
                <tr key={rec.id} className="border-b border-slate-200">
                  <td className="py-1.5">{formatCzechDate(rec.dateIso)}</td>
                  <td className="py-1.5">{getModeLabel(rec.mode)}</td>
                  <td className="py-1.5">{getFilterLabel(rec.filter)}</td>
                  <td className="py-1.5 text-right">
                    {rec.correctFirstTry}/{rec.totalQuestions}
                  </td>
                  <td className="py-1.5 text-right font-semibold">{rec.percentage} %</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Místo pro poznámku učitele a podpis */}
      <div className="grid grid-cols-2 gap-8 pt-10 text-xs text-slate-600 print-break-inside-avoid">
        <div className="border-t border-slate-400 pt-2">Poznámka / sebehodnocení žáka</div>
        <div className="border-t border-slate-400 pt-2 text-right">Podpis učitele / rodiče</div>
      </div>
    </div>
  );
}
