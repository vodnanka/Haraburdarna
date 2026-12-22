import { SketchnoteType } from '../data/types';

interface SketchnoteIllustrationProps {
  type: SketchnoteType;
  className?: string;
}

const INK = '#1e293b';

export function SketchnoteIllustration({ type, className = '' }: SketchnoteIllustrationProps) {
  return (
    <div
      className={`sketchnote-paper rounded-xl border border-slate-200 p-2 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 320 185"
        className="w-full h-auto block"
        role="img"
        aria-label={`Sketchnote ilustrace typu krajiny: ${type}`}
      >
        {renderSketch(type)}
      </svg>
    </div>
  );
}

function renderSketch(type: SketchnoteType) {
  switch (type) {
    case 'velehory':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Pastel sky highlight */}
          <path d="M22 44 Q160 22 298 48 L298 145 L22 145 Z" fill="#fef3c7" opacity="0.5" />
          {/* Clouds / volcano smoke */}
          <path d="M214 38 Q226 24 244 30 Q258 20 274 34 Q282 40 270 48 Q254 50 242 44 Z" fill="#e2e8f0" stroke={INK} strokeWidth="1.6" />
          {/* Main folded mountains */}
          <path d="M26 142 L84 62 L116 108 L158 46 L202 118 L224 88 L272 142 Z" fill="#fed7aa" stroke={INK} strokeWidth="2.4" />
          {/* Snow caps */}
          <path d="M158 46 L141 72 L152 67 L159 75 L167 66 L177 75 Z" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
          <path d="M84 62 L71 80 L81 76 L87 83 L95 77 Z" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          {/* Shadow ridges */}
          <path d="M158 46 L154 98 L166 138" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M84 62 L88 106 L74 140" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Compression arrows */}
          <path d="M28 160 L78 160" stroke="#c2410c" strokeWidth="2.4" fill="none" />
          <path d="M70 154 L80 160 L70 166" stroke="#c2410c" strokeWidth="2.4" fill="none" />
          <path d="M292 160 L242 160" stroke="#c2410c" strokeWidth="2.4" fill="none" />
          <path d="M250 154 L240 160 L250 166" stroke="#c2410c" strokeWidth="2.4" fill="none" />
          {/* Ground line */}
          <path d="M18 142 Q160 138 302 143" stroke={INK} strokeWidth="2.4" fill="none" />
          {/* Labels */}
          <text x="160" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={INK}>
            mladé špičaté štíty
          </text>
          <text x="160" y="164" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#9a3412">
            tlak litosférických desek
          </text>
          <text x="255" y="64" textAnchor="middle" fontSize="9.5" fill="#475569">
            sopečná činnost
          </text>
        </g>
      );

    case 'stare-pohori':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 45 Q160 32 298 48 L298 145 L22 145 Z" fill="#dcfce7" opacity="0.55" />
          {/* Eroded rounded hills */}
          <path d="M24 142 Q68 82 114 114 Q162 66 218 112 Q260 88 296 142 Z" fill="#bbf7d0" stroke={INK} strokeWidth="2.4" />
          <path d="M58 142 Q122 100 184 128 Q228 114 274 142 Z" fill="#86efac" stroke={INK} strokeWidth="1.9" />
          {/* Former high peak dashed silhouette */}
          <path d="M114 114 L162 34 L218 112" fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="5 4" />
          {/* Erosion arrows pointing down */}
          <path d="M140 50 L144 74" stroke="#0284c7" strokeWidth="1.8" fill="none" />
          <path d="M140 69 L144 75 L148 69" stroke="#0284c7" strokeWidth="1.8" fill="none" />
          <path d="M186 52 L182 76" stroke="#0284c7" strokeWidth="1.8" fill="none" />
          <path d="M178 70 L182 76 L186 70" stroke="#0284c7" strokeWidth="1.8" fill="none" />
          {/* Trees */}
          <path d="M88 124 L93 112 L98 124 Z" fill="#166534" />
          <path d="M100 128 L104 118 L108 128 Z" fill="#15803d" />
          <path d="M226 128 L231 117 L236 128 Z" fill="#166534" />
          <path d="M18 142 Q160 139 302 143" stroke={INK} strokeWidth="2.4" fill="none" />
          <text x="162" y="25" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">
            původní výška před erozí
          </text>
          <text x="160" y="164" textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">
            staré oblé hřbety · bohaté na uhlí
          </text>
        </g>
      );

    case 'zlom':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Left plate block (Pacific) */}
          <path d="M26 70 L150 56 L154 128 L28 142 Z" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />
          <path d="M28 142 L154 128 L154 152 L28 164 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
          {/* Right plate block (North America) */}
          <path d="M168 62 L292 48 L294 120 L172 134 Z" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
          <path d="M172 134 L294 120 L294 144 L172 158 Z" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
          {/* Offset river/road */}
          <path d="M38 108 Q96 102 152 94" fill="none" stroke="#0284c7" strokeWidth="4" />
          <path d="M170 112 Q232 104 288 94" fill="none" stroke="#0284c7" strokeWidth="4" />
          {/* Fault crack */}
          <path d="M158 44 L164 166" stroke="#dc2626" strokeWidth="3.2" strokeDasharray="6 3" />
          {/* Stress burst */}
          <circle cx="161" cy="103" r="14" fill="none" stroke="#dc2626" strokeWidth="1.6" strokeDasharray="3 3" />
          <circle cx="161" cy="103" r="22" fill="none" stroke="#dc2626" strokeWidth="1.2" opacity="0.55" />
          {/* Sliding arrows */}
          <path d="M110 116 L138 72" stroke="#b91c1c" strokeWidth="2.6" fill="none" />
          <path d="M130 74 L139 71 L138 80" stroke="#b91c1c" strokeWidth="2.6" fill="none" />
          <path d="M214 68 L188 112" stroke="#b91c1c" strokeWidth="2.6" fill="none" />
          <path d="M189 102 L187 113 L196 109" stroke="#b91c1c" strokeWidth="2.6" fill="none" />
          <text x="86" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
            Pacifická deska
          </text>
          <text x="235" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">
            Severoamerická deska
          </text>
          <text x="160" y="176" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b91c1c">
            vodorovné tření → zemětřesení
          </text>
        </g>
      );

    case 'tepui':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 26 L300 26 L300 148 L20 148 Z" fill="#fef9c3" opacity="0.45" />
          {/* Clouds hugging summit */}
          <path d="M62 46 Q74 34 90 42 Q104 34 118 44 Q112 52 72 52 Z" fill="#e2e8f0" stroke={INK} strokeWidth="1.4" />
          {/* Iconic flat-top table mountain */}
          <path d="M40 142 L68 122 L84 52 L226 50 L236 118 L278 142 Z" fill="#fcd34d" stroke={INK} strokeWidth="2.4" />
          {/* Flat sandstone layers */}
          <path d="M84 52 L226 50" stroke={INK} strokeWidth="3" />
          <path d="M78 74 L230 72" stroke="#b45309" strokeWidth="1.4" strokeDasharray="6 4" />
          <path d="M74 96 L232 95" stroke="#b45309" strokeWidth="1.4" strokeDasharray="6 4" />
          {/* Steep shading */}
          <path d="M188 52 L192 140" stroke="#92400e" strokeWidth="1.2" opacity="0.4" />
          {/* Salto Angel waterfall */}
          <path d="M150 51 C148 80 154 102 151 132" stroke="#0ea5e9" strokeWidth="5.5" fill="none" />
          <path d="M150 51 C149 80 153 102 151 130" stroke="#e0f2fe" strokeWidth="2" fill="none" />
          {/* Mist cloud at bottom */}
          <ellipse cx="152" cy="136" rx="22" ry="8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.4" />
          {/* Rainforest canopy */}
          <path d="M22 142 Q38 124 54 140 Q70 126 86 142 Q216 128 240 142 Q268 122 296 142 Z" fill="#86efac" stroke={INK} strokeWidth="1.8" />
          {/* Height arrow */}
          <path d="M260 52 L260 130" stroke={INK} strokeWidth="1.4" strokeDasharray="3 2" />
          <text x="275" y="92" fontSize="9.5" fontWeight="700" fill={INK}>
            979 m
          </text>
          <text x="155" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={INK}>
            stolová hora (tepui)
          </text>
          <text x="160" y="165" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
            Salto Ángel · prastarý pevninský štít
          </text>
        </g>
      );

    case 'vysocina':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 40 L300 40 L300 148 L20 148 Z" fill="#ffedd5" opacity="0.55" />
          {/* Elevated plateau */}
          <path d="M22 142 L22 104 Q74 68 134 74 Q196 58 244 82 L262 122 L298 142 Z" fill="#fde68a" stroke={INK} strokeWidth="2.4" />
          <path d="M22 118 Q104 98 192 106 L254 114" fill="none" stroke="#b45309" strokeWidth="1.5" strokeDasharray="5 4" />
          {/* Small waterfall edge */}
          <path d="M242 82 L256 130" stroke="#0ea5e9" strokeWidth="4.5" fill="none" />
          <ellipse cx="260" cy="134" rx="16" ry="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.4" />
          {/* Elevation marker */}
          <path d="M48 76 L48 140" stroke={INK} strokeWidth="1.4" strokeDasharray="3 3" />
          <text x="135" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">
            zvlněný prastarý štít
          </text>
          <text x="160" y="164" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={INK}>
            vysočina nad 200–500 m n. m.
          </text>
        </g>
      );

    case 'nizina':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Sky band */}
          <rect x="20" y="26" width="280" height="58" rx="8" fill="#e0f2fe" opacity="0.65" />
          {/* Flat green floodplain */}
          <path d="M20 90 Q160 80 300 90 L300 146 L20 146 Z" fill="#bbf7d0" stroke={INK} strokeWidth="2.2" />
          {/* Meandering river */}
          <path
            d="M150 84 C120 96 205 102 152 114 C96 126 196 132 142 146"
            fill="none"
            stroke="#0ea5e9"
            strokeWidth="12"
          />
          <path
            d="M150 84 C120 96 205 102 152 114 C96 126 196 132 142 146"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="2.2"
            strokeDasharray="6 6"
          />
          {/* Small trees / crops */}
          <circle cx="72" cy="108" r="9" fill="#4ade80" stroke={INK} strokeWidth="1.6" />
          <circle cx="88" cy="112" r="7" fill="#22c55e" stroke={INK} strokeWidth="1.6" />
          <circle cx="238" cy="106" r="10" fill="#4ade80" stroke={INK} strokeWidth="1.6" />
          <circle cx="255" cy="114" r="7" fill="#22c55e" stroke={INK} strokeWidth="1.6" />
          <text x="160" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369a1">
            rovinatá krajina (0–200 m n. m.)
          </text>
          <text x="160" y="166" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#166534">
            úrodné říční nánosy a meandry
          </text>
        </g>
      );

    case 'poloostrov':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="24" width="280" height="126" rx="10" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6" />
          {/* Waves */}
          <path d="M40 52 Q52 46 64 52 T88 52" fill="none" stroke="#0284c7" strokeWidth="1.6" />
          <path d="M226 116 Q238 110 250 116 T274 116" fill="none" stroke="#0284c7" strokeWidth="1.6" />
          <path d="M36 122 Q48 116 60 122 T84 122" fill="none" stroke="#0284c7" strokeWidth="1.6" />
          {/* Landmass extending into ocean */}
          <path d="M20 42 L134 42 Q152 60 158 80 Q176 92 222 100 Q238 106 226 122 Q204 134 166 124 Q124 114 96 102 L20 102 Z" fill="#fef08a" stroke={INK} strokeWidth="2.4" />
          {/* Arrows from 3 water sides */}
          <path d="M206 62 L182 78" stroke="#0369a1" strokeWidth="2" />
          <path d="M248 108 L234 108" stroke="#0369a1" strokeWidth="2" />
          <path d="M168 144 L176 128" stroke="#0369a1" strokeWidth="2" />
          <text x="82" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK}>
            pevnina
          </text>
          <text x="160" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
            výběžek obklopený vodou ze 3 stran
          </text>
        </g>
      );

    case 'zaliv':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="24" width="280" height="126" rx="10" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1.6" />
          {/* Surrounding coast curve */}
          <path d="M20 24 L268 24 Q244 48 198 52 Q118 54 112 88 Q112 126 196 126 Q244 128 270 150 L20 150 Z" fill="#fde68a" stroke={INK} strokeWidth="2.4" />
          {/* Wave curves inside bay */}
          <path d="M144 82 Q158 76 172 82 T200 82" fill="none" stroke="#0369a1" strokeWidth="1.8" />
          <path d="M156 100 Q170 94 184 100 T212 100" fill="none" stroke="#0369a1" strokeWidth="1.8" />
          <text x="64" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK}>
            pevnina
          </text>
          <text x="205" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c4a6e">
            záliv
          </text>
          <text x="160" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
            oceán zaříznutý hluboko do pevniny
          </text>
        </g>
      );

    case 'more':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="24" width="280" height="126" rx="10" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.6" opacity="0.85" />
          {/* Shallow turquoise tint */}
          <ellipse cx="145" cy="92" rx="95" ry="44" fill="#7dd3fc" opacity="0.7" />
          {/* Island arc */}
          <path d="M188 46 Q216 40 232 52 Q212 62 186 56 Z" fill="#bef264" stroke={INK} strokeWidth="2" />
          <path d="M244 74 Q264 78 260 96 Q244 96 240 82 Z" fill="#bef264" stroke={INK} strokeWidth="2" />
          <path d="M230 112 Q248 118 240 130 Q224 128 222 118 Z" fill="#bef264" stroke={INK} strokeWidth="2" />
          {/* Waves */}
          <path d="M62 76 Q76 68 90 76 T118 76" fill="none" stroke="#ffffff" strokeWidth="2.2" />
          <path d="M84 108 Q98 100 112 108 T140 108" fill="none" stroke="#ffffff" strokeWidth="2.2" />
          <text x="130" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0c4a6e">
            okrajové moře
          </text>
          <text x="160" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
            částečně oddělené řetězem ostrovů
          </text>
        </g>
      );

    case 'ostrov':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="24" width="280" height="126" rx="10" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6" />
          {/* Waves around */}
          <path d="M38 56 Q52 50 66 56" fill="none" stroke="#0284c7" strokeWidth="1.6" />
          <path d="M246 66 Q260 60 274 66" fill="none" stroke="#0284c7" strokeWidth="1.6" />
          <path d="M46 124 Q60 118 74 124" fill="none" stroke="#0284c7" strokeWidth="1.6" />
          <path d="M240 120 Q254 114 268 120" fill="none" stroke="#0284c7" strokeWidth="1.6" />
          {/* Large icy island */}
          <path d="M116 58 Q154 34 202 52 Q230 72 214 106 Q192 134 146 128 Q104 118 98 84 Q102 68 116 58 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
          {/* Ice sheet highlight */}
          <path d="M128 66 Q160 50 190 66 Q204 86 184 108 Q154 118 128 100 Q116 82 128 66 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.4" />
          <text x="160" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK}>
            ledovec
          </text>
          <text x="160" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
            pevnina obklopená vodou ze všech stran
          </text>
        </g>
      );

    case 'souostrovi':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="24" width="280" height="126" rx="10" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6" />
          {/* Cluster of islands */}
          <path d="M58 72 Q94 52 138 66 Q154 88 128 106 Q86 112 62 94 Z" fill="#fde68a" stroke={INK} strokeWidth="2.2" />
          <path d="M168 54 Q208 46 226 68 Q210 88 178 82 Z" fill="#fef08a" stroke={INK} strokeWidth="2" />
          <path d="M156 106 Q188 98 206 118 Q186 134 160 124 Z" fill="#fde68a" stroke={INK} strokeWidth="2" />
          <path d="M236 100 Q258 96 262 114 Q246 126 232 114 Z" fill="#fef08a" stroke={INK} strokeWidth="2" />
          {/* Strait dashed path */}
          <path d="M126 42 Q154 78 144 134" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="4 4" />
          <text x="160" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
            skupina ostrovů oddělených průlivy
          </text>
        </g>
      );

    case 'pruplav':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Two oceans on sides */}
          <rect x="20" y="24" width="280" height="126" rx="10" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1.6" />
          {/* Land isthmus */}
          <path d="M108 24 L212 24 L212 150 L108 150 Z" fill="#bbf7d0" stroke={INK} strokeWidth="2.2" />
          {/* Man-made canal channel */}
          <rect x="20" y="74" width="280" height="28" fill="#0ea5e9" stroke={INK} strokeWidth="1.8" />
          {/* Lock gates */}
          <line x1="128" y1="72" x2="128" y2="104" stroke="#ffffff" strokeWidth="3.5" />
          <line x1="192" y1="72" x2="192" y2="104" stroke="#ffffff" strokeWidth="3.5" />
          {/* Tiny ship */}
          <path d="M144 88 L176 88 L170 96 L148 96 Z" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          <rect x="154" y="80" width="10" height="8" fill="#f97316" stroke={INK} strokeWidth="1.4" />
          {/* Labels */}
          <text x="64" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0c4a6e">
            Pacifik
          </text>
          <text x="256" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0c4a6e">
            Atlantik
          </text>
          <text x="160" y="52" textAnchor="middle" fontSize="10" fontWeight="700" fill="#166534">
            pevninská šíje
          </text>
          <text x="160" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
            umělý průplav se zdymadly
          </text>
        </g>
      );
  }
}
