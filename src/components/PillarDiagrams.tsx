import { useState } from 'react';

interface ProfileZone {
  id: string;
  label: string;
  heightText: string;
  summary: string;
  color: string;
}

const PROFILE_ZONES: ProfileZone[] = [
  {
    id: 'prikop',
    label: 'Oceánský příkop',
    heightText: 'až −8 065 m',
    summary:
      'Těžší oceánská deska (Nazca) se zde podsouvá pod lehčí pevninskou desku. Vzniká hluboký příkop v Tichém oceánu.',
    color: '#0284c7',
  },
  {
    id: 'andy',
    label: 'Andy / Kordillery',
    heightText: 'až 6 961 m',
    summary:
      'Tlak podsouvané desky vyvrásnil nejdelší horské pásmo světa a zároveň roztavil horniny — proto zde rostou činné sopky.',
    color: '#c2410c',
  },
  {
    id: 'nizina',
    label: 'Amazonská nížina',
    heightText: '0–200 m',
    summary:
      'Široká rovina uprostřed kontinentu, kterou po miliony let zaplňují úrodné nánosy řeky Amazonky.',
    color: '#059669',
  },
  {
    id: 'vysocina',
    label: 'Brazilská vysočina',
    heightText: '500–2 891 m',
    summary:
      'Prastaré, klidné a erozí obroušené vysočiny na východní straně kontinentu bez činných sopek.',
    color: '#d97706',
  },
];

export function KordilleryProfileDiagram() {
  const [selectedId, setSelectedId] = useState<string>('andy');
  const active = PROFILE_ZONES.find((z) => z.id === selectedId) ?? PROFILE_ZONES[1];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
      <div>
        <p className="text-xs font-medium text-slate-500">
          Interaktivní řez kontinentem · Klikni na oblast
        </p>
        <h3 className="font-display text-xl font-bold text-slate-900">
          Jak vypadá Jižní Amerika ze západu na východ
        </h3>
      </div>

      <div className="sketchnote-paper rounded-xl border border-slate-200 p-2 overflow-hidden">
        <svg
          viewBox="0 0 640 205"
          className="w-full h-auto block"
          role="img"
          aria-label="Příčný řez povrchem Jižní Ameriky od Tichého po Atlantský oceán"
        >
          {/* Sea level line */}
          <line x1="20" y1="115" x2="620" y2="115" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="26" y="109" fontSize="10" fill="#0369a1" fontWeight="600">
            0 m n. m.
          </text>

          {/* Pacific water & trench */}
          <path
            d="M20 115 L140 115 L132 142 L112 162 L92 140 L20 132 Z"
            fill="#7dd3fc"
            stroke="#0284c7"
            strokeWidth="1.4"
            opacity={selectedId === 'prikop' ? 1 : 0.7}
            className="cursor-pointer transition-opacity"
            onClick={() => setSelectedId('prikop')}
          />

          {/* Atlantic ocean */}
          <path d="M555 115 L620 115 L620 135 L555 135 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />

          {/* Andes profile */}
          <path
            d="M126 115 L154 88 L178 40 L198 70 L218 48 L244 96 L268 110 L268 175 L126 175 Z"
            fill="#fed7aa"
            stroke="#c2410c"
            strokeWidth={selectedId === 'andy' ? 3 : 2}
            className="cursor-pointer"
            onClick={() => setSelectedId('andy')}
          />
          <path d="M178 40 L169 56 L177 52 L185 57 Z" fill="#ffffff" pointerEvents="none" />

          {/* Subduction arrow */}
          <path d="M40 164 Q106 168 164 192" fill="none" stroke="#0369a1" strokeWidth="2.8" />
          <path d="M156 184 L165 193 L152 195" fill="none" stroke="#0369a1" strokeWidth="2.8" />
          <text x="82" y="185" fontSize="9.5" fontWeight="700" fill="#0369a1">
            subdukce
          </text>

          {/* Amazon lowland */}
          <path
            d="M268 110 Q345 106 426 112 L426 175 L268 175 Z"
            fill="#bbf7d0"
            stroke="#059669"
            strokeWidth={selectedId === 'nizina' ? 3 : 2}
            className="cursor-pointer"
            onClick={() => setSelectedId('nizina')}
          />

          {/* Brazilian Highlands */}
          <path
            d="M426 112 L450 86 Q492 78 532 90 L556 115 L556 175 L426 175 Z"
            fill="#fde68a"
            stroke="#b45309"
            strokeWidth={selectedId === 'vysocina' ? 3 : 2}
            className="cursor-pointer"
            onClick={() => setSelectedId('vysocina')}
          />

          {/* Labels */}
          <text x="72" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0c4a6e">
            Pacifik
          </text>
          <text x="196" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#9a3412">
            Andy (6 961 m)
          </text>
          <text x="348" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">
            Amazonská nížina
          </text>
          <text x="492" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">
            Brazilská vysočina
          </text>
          <text x="588" y="104" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0c4a6e">
            Atlantik
          </text>
        </svg>
      </div>

      {/* Přepínací tlačítka pod řezem */}
      <div className="flex flex-wrap gap-1.5">
        {PROFILE_ZONES.map((zone) => (
          <button
            key={zone.id}
            type="button"
            onClick={() => setSelectedId(zone.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedId === zone.id
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {zone.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-sm">
        <p className="font-semibold text-slate-900">
          {active.label}{' '}
          <span className="font-mono text-xs font-medium text-slate-500 ml-1 tabular-nums">
            ({active.heightText})
          </span>
        </p>
        <p className="mt-1 text-slate-600 leading-relaxed">{active.summary}</p>
      </div>
    </div>
  );
}

export function TepuiComparisonDiagram() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
      <div>
        <p className="text-xs font-medium text-slate-500">Vizuální srovnání tří typů pohoří</p>
        <h3 className="font-display text-xl font-bold text-slate-900">
          V čem je stolová hora tepui tak jiná?
        </h3>
      </div>

      <div className="sketchnote-paper rounded-xl border border-slate-200 p-3 overflow-hidden">
        <svg
          viewBox="0 0 600 175"
          className="w-full h-auto block"
          role="img"
          aria-label="Srovnání siluety mladých velehor, stolové hory tepui a starého pohoří"
        >
          {/* 1: Young Andes */}
          <g>
            <path d="M22 140 L76 52 L110 92 L138 36 L178 140 Z" fill="#fed7aa" stroke="#1e293b" strokeWidth="2.2" />
            <path d="M138 36 L124 62 L136 57 L146 64 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="1.2" />
            <text x="100" y="160" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#9a3412">
              Mladé velehory (Andy)
            </text>
            <text x="100" y="24" textAnchor="middle" fontSize="10" fill="#475569">
              ostré štíty
            </text>
          </g>

          {/* 2: Tepui (Guyana Highlands) */}
          <g>
            <path d="M222 140 L240 120 L252 46 L348 46 L360 120 L378 140 Z" fill="#fcd34d" stroke="#1e293b" strokeWidth="2.4" />
            <line x1="252" y1="46" x2="348" y2="46" stroke="#1e293b" strokeWidth="3.2" />
            <path d="M300 47 L300 132" stroke="#0ea5e9" strokeWidth="4.5" />
            <ellipse cx="300" cy="135" rx="18" ry="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
            <text x="300" y="160" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400e">
              Stolová hora tepui
            </text>
            <text x="300" y="24" textAnchor="middle" fontSize="10" fill="#0369a1" fontWeight="600">
              rovný strop + Salto Ángel (979 m)
            </text>
          </g>

          {/* 3: Old Appalachians */}
          <g>
            <path d="M420 140 Q468 78 512 104 Q548 76 582 140 Z" fill="#bbf7d0" stroke="#1e293b" strokeWidth="2.2" />
            <text x="500" y="160" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#166534">
              Staré pohoří (Appalače)
            </text>
            <text x="500" y="24" textAnchor="middle" fontSize="10" fill="#475569">
              oblé hřbety po erozi
            </text>
          </g>
        </svg>
      </div>

      <p className="text-xs leading-relaxed text-slate-600">
        Stolové hory <strong className="text-slate-800">tepui</strong> jsou zbytky prastaré
        pískovcové plošiny ležící na žulovém štítu. Strmé stěny je chrání jako přírodní pevnosti
        uprostřed tropického pralesa.
      </p>
    </div>
  );
}
