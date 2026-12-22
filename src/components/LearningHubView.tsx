import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, MapPin } from 'lucide-react';
import { GLOSSARY_BY_ID, LESSON_SECTIONS } from '../data/lessonsData';
import { LESSON_PHOTOS } from '../data/realPhotos';
import { AccordionList, GlossaryFlipCard } from './AccordionAndFlip';
import { LandscapePhoto } from './LandscapePhoto';
import { KordilleryProfileDiagram, TepuiComparisonDiagram } from './PillarDiagrams';
import { SanAndreasSimulation } from './SanAndreasSimulation';

interface LearningHubViewProps {
  onGoToMap: () => void;
}

const ACCENT_STYLES = {
  terracotta: {
    bar: 'bg-orange-600',
    activeTab: 'bg-orange-600 text-white border-orange-600',
    kicker: 'text-orange-700',
    dot: 'bg-orange-600',
  },
  amber: {
    bar: 'bg-amber-600',
    activeTab: 'bg-amber-600 text-white border-amber-600',
    kicker: 'text-amber-800',
    dot: 'bg-amber-600',
  },
  emerald: {
    bar: 'bg-emerald-600',
    activeTab: 'bg-emerald-600 text-white border-emerald-600',
    kicker: 'text-emerald-700',
    dot: 'bg-emerald-600',
  },
  sky: {
    bar: 'bg-sky-600',
    activeTab: 'bg-sky-600 text-white border-sky-600',
    kicker: 'text-sky-700',
    dot: 'bg-sky-600',
  },
};

export function LearningHubView({ onGoToMap }: LearningHubViewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visitedIndices, setVisitedIndices] = useState<number[]>([0]);

  const current = LESSON_SECTIONS[activeIndex];
  const accent = ACCENT_STYLES[current.accentColor];
  const progressPercent = ((activeIndex + 1) / LESSON_SECTIONS.length) * 100;

  const selectTab = (index: number) => {
    setActiveIndex(index);
    setVisitedIndices((prev) => (prev.includes(index) ? prev : [...prev, index]));
  };

  return (
    <section aria-label="Výukový hub od západu k východu" className="space-y-6">
      {/* Navigace napříč kontinentem od západu k východu */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Cesta napříč Amerikou · Západ → Východ
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Povrch Ameriky krok za krokem
            </h1>
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            Etapa <strong className="text-slate-900">{activeIndex + 1}</strong> z{' '}
            {LESSON_SECTIONS.length} · Prohlédnuto {visitedIndices.length}/{LESSON_SECTIONS.length}
          </p>
        </div>

        {/* Vizuální osa postupu Západ -> Východ */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
            <span>Tichý oceán (západ)</span>
            <span>Atlantský oceán (východ)</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${accent.bar}`}
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* Záložky etap */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Záložky kapitol od západu k východu"
        >
          {LESSON_SECTIONS.map((sec, idx) => {
            const isActive = idx === activeIndex;
            const isVisited = visitedIndices.includes(idx);
            const secAccent = ACCENT_STYLES[sec.accentColor];
            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectTab(idx)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? secAccent.activeTab
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span className="font-mono text-xs opacity-80">{sec.order}.</span>
                <span>{sec.shortTitle}</span>
                {!isActive && isVisited && <Check size={13} className="text-emerald-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Obsah aktivní lekce */}
      <AnimatePresence mode="wait">
        <motion.article
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          {/* Hlavní úvodní karta kapitoly */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-5">
            <div className="space-y-2 max-w-3xl">
              <p className={`text-xs font-semibold ${accent.kicker}`}>
                {current.directionLabel}
                {current.isCorePillar ? ' · Hlavní téma kapitoly' : ''}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                {current.title}
              </h2>
              <p className="text-base font-medium text-slate-600">{current.subtitle}</p>
            </div>

            <p className="text-base leading-relaxed text-slate-800 max-w-3xl">{current.summary}</p>

            {/* Ilustrační pohledy z krajiny (lokálně uložené bez externích URL) */}
            {LESSON_PHOTOS[current.id] && LESSON_PHOTOS[current.id].length > 0 && (
              <div
                className={
                  LESSON_PHOTOS[current.id].length > 1
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-4'
                    : 'max-w-3xl'
                }
              >
                {LESSON_PHOTOS[current.id].map((photo) => (
                  <LandscapePhoto key={photo.title} photo={photo} />
                ))}
              </div>
            )}

            {/* Tři hlavní body pro zapamatování */}
            <div className="border-t border-slate-100 pt-4">
              <h3 className="text-sm font-semibold text-slate-900 mb-2.5">
                Co si zapamatovat do 7. ročníku:
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 max-w-3xl">
                {current.keyPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span
                      className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${accent.dot}`}
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Číselné údaje v čisté řadě */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 pt-5 tabular-nums">
              {current.stats.map((stat) => (
                <div key={stat.label} className="space-y-0.5">
                  <p className="text-xs text-slate-500">{stat.label}</p>
                  <p className="font-display text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-600">{stat.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interaktivní schéma pro 3 hlavní pilíře */}
          {current.interactiveType === 'kordillery-profile' && <KordilleryProfileDiagram />}
          {current.interactiveType === 'san-andreas' && <SanAndreasSimulation />}
          {current.interactiveType === 'tepui-compare' && <TepuiComparisonDiagram />}

          {/* Rozbalovací zajímavosti + Otočné kartičky pojmů */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 space-y-3">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Podrobnosti a „Věděl jsi, že…?“
              </h3>
              <AccordionList items={current.didYouKnow} />
            </div>

            <div className="lg:col-span-5 space-y-3">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Slovníček pojmů (otoč kartičku)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {current.glossaryIds
                  .map((id) => GLOSSARY_BY_ID[id])
                  .filter(Boolean)
                  .map((term) => (
                    <GlossaryFlipCard key={term.id} item={term} />
                  ))}
              </div>
            </div>
          </div>

          {/* Navigace mezi etapami */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => selectTab(Math.max(0, activeIndex - 1))}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft size={16} />
              Předchozí etapa
            </button>

            {activeIndex < LESSON_SECTIONS.length - 1 ? (
              <button
                type="button"
                onClick={() => selectTab(activeIndex + 1)}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Další: {LESSON_SECTIONS[activeIndex + 1].shortTitle}
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={onGoToMap}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <MapPin size={16} />
                Vyzkoušet slepou mapu
              </button>
            )}
          </div>
        </motion.article>
      </AnimatePresence>
    </section>
  );
}
