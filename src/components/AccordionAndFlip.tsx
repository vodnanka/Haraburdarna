import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, RotateCw } from 'lucide-react';
import { AccordionItem, GlossaryTerm } from '../data/types';

export function AccordionList({ items }: { items: AccordionItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div>
                {item.badge && (
                  <span className="block text-xs font-medium text-sky-700 mb-0.5">
                    {item.badge}
                  </span>
                )}
                <span className="font-semibold text-sm sm:text-base text-slate-900">
                  {item.title}
                </span>
              </div>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.18 }}
                className="text-slate-500 shrink-0"
              >
                <ChevronDown size={18} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                    {item.content}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function GlossaryFlipCard({ item }: { item: GlossaryTerm }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className="flip-perspective w-full h-40 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 rounded-2xl"
      aria-label={`Pojem ${item.term} — klikni pro ${flipped ? 'skrytí' : 'zobrazení'} vysvětlení`}
    >
      <div className={`flip-inner relative w-full h-full ${flipped ? 'is-flipped' : ''}`}>
        {/* Přední strana */}
        <div className="flip-face absolute inset-0 rounded-2xl border border-slate-200 bg-white p-4 flex flex-col justify-between shadow-xs hover:border-sky-300 transition-colors">
          <div className="flex items-start justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">Geologický pojem</span>
            <RotateCw size={14} className="text-slate-400 shrink-0" />
          </div>
          <div>
            <p className="font-display text-xl font-bold text-slate-900">{item.term}</p>
            <p className="mt-1 text-xs text-sky-700 font-medium">Klikni pro otočení kartičky</p>
          </div>
        </div>

        {/* Zadní strana */}
        <div className="flip-face flip-back absolute inset-0 rounded-2xl border border-sky-200 bg-sky-50 p-4 flex flex-col justify-between shadow-xs">
          <p className="text-xs leading-relaxed font-medium text-slate-900">{item.shortDef}</p>
          <p className="text-[11px] leading-snug text-sky-900/90 border-t border-sky-200/80 pt-2">
            <strong>Příklad: </strong>
            {item.example}
          </p>
        </div>
      </div>
    </button>
  );
}
