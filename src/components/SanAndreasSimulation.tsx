import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, RotateCcw, Zap } from 'lucide-react';

export function SanAndreasSimulation() {
  const [stress, setStress] = useState(25);
  const [quakeCount, setQuakeCount] = useState(0);
  const [shaking, setShaking] = useState(false);

  const offsetPx = Math.round((stress / 100) * 34);
  const bendAmount = Math.round((stress / 100) * 20);
  const isCritical = stress >= 75;
  const isHigh = stress >= 45 && stress < 75;

  const triggerQuake = () => {
    setShaking(true);
    setQuakeCount((c) => c + 1);
    setStress(10);
    window.setTimeout(() => setShaking(false), 550);
  };

  const handleSliderChange = (value: number) => {
    if (value >= 100) {
      setStress(100);
      window.setTimeout(() => triggerQuake(), 160);
    } else {
      setStress(value);
    }
  };

  const stateLabel = isCritical
    ? 'Kritické napětí — hrozí otřes'
    : isHigh
      ? 'Napětí roste — horniny se prohýbají'
      : 'Klidný stav — desky do sebe tiše tlačí';

  const stateColor = isCritical
    ? 'text-red-700 bg-red-50 border-red-200'
    : isHigh
      ? 'text-amber-800 bg-amber-50 border-amber-200'
      : 'text-emerald-800 bg-emerald-50 border-emerald-200';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">Interaktivní řez · Půdorys shora</p>
          <h3 className="font-display text-xl font-bold text-slate-900">
            Simulace posunu zlomu San Andreas
          </h3>
        </div>
        <div
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${stateColor}`}
        >
          <Activity size={14} />
          <span>{stateLabel}</span>
        </div>
      </div>

      {/* Animované SVG schéma dvou litosférických desek */}
      <motion.div
        animate={
          shaking
            ? {
                x: [0, -7, 7, -5, 5, -2, 2, 0],
                y: [0, 3, -3, 2, -2, 0],
              }
            : { x: 0, y: 0 }
        }
        transition={{ duration: 0.5 }}
        className="sketchnote-paper rounded-xl border border-slate-200 overflow-hidden p-2"
      >
        <svg
          viewBox="0 0 600 220"
          className="w-full h-auto block"
          role="img"
          aria-label="Interaktivní schéma vodorovného posunu Pacifické a Severoamerické litosférické desky"
        >
          {/* Left plate: Pacific plate (moves up-left) */}
          <g transform={`translate(0, ${-offsetPx * 0.55})`}>
            <rect
              x="26"
              y="34"
              width="266"
              height="164"
              rx="10"
              fill="#bae6fd"
              stroke="#0369a1"
              strokeWidth="2.2"
            />
            <text x="150" y="64" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0c4a6e">
              Pacifická deska
            </text>
            <text x="150" y="82" textAnchor="middle" fontSize="11" fill="#0369a1">
              (pohyb na severozápad ↑)
            </text>
            {/* Town marker: Los Angeles */}
            <circle cx="222" cy="146" r="6" fill="#0f172a" />
            <text x="210" y="166" textAnchor="end" fontSize="11" fontWeight="600" fill="#0f172a">
              Los Angeles
            </text>
            {/* Straight road segment */}
            <line x1="26" y1="118" x2="255" y2="118" stroke="#475569" strokeWidth="7" />
            <line
              x1="26"
              y1="118"
              x2="255"
              y2="118"
              stroke="#f8fafc"
              strokeWidth="1.8"
              strokeDasharray="8 6"
            />
          </g>

          {/* Right plate: North American plate (moves down-right) */}
          <g transform={`translate(0, ${offsetPx * 0.55})`}>
            <rect
              x="308"
              y="22"
              width="266"
              height="164"
              rx="10"
              fill="#fde68a"
              stroke="#b45309"
              strokeWidth="2.2"
            />
            <text x="444" y="52" textAnchor="middle" fontSize="14" fontWeight="700" fill="#78350f">
              Severoamerická deska
            </text>
            <text x="444" y="70" textAnchor="middle" fontSize="11" fill="#92400e">
              (pohyb na jihovýchod ↓)
            </text>
            {/* Town marker: San Francisco */}
            <circle cx="364" cy="64" r="0" />
            <circle cx="378" cy="148" r="6" fill="#0f172a" />
            <text x="390" y="168" fontSize="11" fontWeight="600" fill="#0f172a">
              San Francisco (východní okraj)
            </text>
            {/* Straight road segment */}
            <line x1="345" y1="118" x2="574" y2="118" stroke="#475569" strokeWidth="7" />
            <line
              x1="345"
              y1="118"
              x2="574"
              y2="118"
              stroke="#f8fafc"
              strokeWidth="1.8"
              strokeDasharray="8 6"
            />
          </g>

          {/* Elastic bent bridge over fault showing friction deformation */}
          <path
            d={`M 255 ${118 - offsetPx * 0.55} C ${285} ${118 - bendAmount}, ${315} ${118 + bendAmount}, 345 ${118 + offsetPx * 0.55}`}
            fill="none"
            stroke="#475569"
            strokeWidth="7"
          />
          <path
            d={`M 255 ${118 - offsetPx * 0.55} C ${285} ${118 - bendAmount}, ${315} ${118 + bendAmount}, 345 ${118 + offsetPx * 0.55}`}
            fill="none"
            stroke="#f8fafc"
            strokeWidth="1.8"
            strokeDasharray="8 6"
          />

          {/* Fault crack line */}
          <line
            x1="300"
            y1="8"
            x2="300"
            y2="212"
            stroke="#dc2626"
            strokeWidth={isCritical ? '4.5' : '3'}
            strokeDasharray="8 5"
          />

          {/* Tension indicator glow at epicenter */}
          {(stress > 35 || shaking) && (
            <g>
              <circle
                cx="300"
                cy="118"
                r={shaking ? 54 : 12 + (stress / 100) * 24}
                fill={shaking ? '#ef4444' : '#f97316'}
                fillOpacity={shaking ? 0.25 : 0.14}
                stroke="#dc2626"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              {shaking && (
                <circle
                  cx="300"
                  cy="118"
                  r="80"
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="2"
                  opacity="0.45"
                />
              )}
            </g>
          )}

          {/* Fault label */}
          <rect x="234" y="186" width="132" height="22" rx="6" fill="#ffffff" stroke="#fca5a5" />
          <text x="300" y="201" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b91c1c">
            Zlom San Andreas
          </text>
        </svg>
      </motion.div>

      {/* Ovládací panel */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <label htmlFor="fault-stress-slider" className="font-semibold text-slate-800">
            Hromadění napětí v zemské kůře
          </label>
          <span className="font-mono font-semibold text-slate-900 tabular-nums">{stress} %</span>
        </div>
        <input
          id="fault-stress-slider"
          type="range"
          min={0}
          max={100}
          step={1}
          value={stress}
          onChange={(e) => handleSliderChange(Number(e.target.value))}
          className="w-full accent-red-600 cursor-pointer h-2.5 rounded-lg bg-slate-200"
        />
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={triggerQuake}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Zap size={15} />
              Uvolnit zemětřesení
            </button>
            <button
              type="button"
              onClick={() => setStress(0)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw size={14} />
              Srovnat desky
            </button>
          </div>
          <span className="text-xs text-slate-500 tabular-nums">
            Simulovaných otřesů: <strong className="text-slate-800">{quakeCount}</strong>
          </span>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-600">
        Všimni si, jak se silnice protínající zlom při rostoucím napětí nejprve prohýbá jako pružina.
        Jakmile tření povolí (při 100 % nebo kliknutí na tlačítko), horniny poskočí a vzniknou
        seismické vlny.
      </p>
    </div>
  );
}
