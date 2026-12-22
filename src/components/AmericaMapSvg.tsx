import { motion } from 'framer-motion';
import { Check, HelpCircle, X } from 'lucide-react';
import { projectGeo } from '../data/mapFeatures';
import { MapFeature } from '../data/types';

interface AmericaMapSvgProps {
  features: MapFeature[];
  masteredIds: string[];
  wrongFlashId: string | null;
  correctFlashId: string | null;
  hintTargetId: string | null;
  isFinished: boolean;
  onSelectFeature: (feature: MapFeature) => void;
}

function toPath(coords: Array<[number, number]>, close = true): string {
  const pts = coords.map(([lon, lat]) => {
    const [x, y] = projectGeo(lon, lat);
    return `${x},${y}`;
  });
  return `M ${pts.join(' L ')}${close ? ' Z' : ''}`;
}

// Stylizované, ale geograficky věrné obrysy pevniny (lon, lat)
const NORTH_AMERICA_PATH = toPath([
  [-168, 66],
  [-162, 70],
  [-142, 70],
  [-126, 70],
  [-110, 69],
  [-95, 68],
  [-85, 66],
  [-94, 62],
  [-95, 57],
  [-87, 52],
  [-79, 52],
  [-78, 59],
  [-75, 62],
  [-65, 60],
  [-56, 53],
  [-60, 47],
  [-66, 44],
  [-70, 42],
  [-74, 40],
  [-76, 35],
  [-81, 31],
  [-80, 25],
  [-82, 25],
  [-83, 29],
  [-88, 30],
  [-94, 29],
  [-97, 26],
  [-96, 21],
  [-92, 18],
  [-90, 21.5],
  [-87, 21.3],
  [-88, 17],
  [-84, 15.8],
  [-83, 12],
  [-82.5, 9],
  [-78, 8.2],
  [-77.2, 7.8],
  [-80.5, 7.6],
  [-84, 9.5],
  [-87.5, 13],
  [-92, 14.5],
  [-96, 16],
  [-105, 19.5],
  [-108, 24],
  [-112.5, 31],
  [-110, 23],
  [-114, 26],
  [-117, 32],
  [-122.5, 37.5],
  [-124.5, 42],
  [-124, 48],
  [-130, 54],
  [-138, 58.5],
  [-146, 60.5],
  [-152, 58],
  [-161, 55],
  [-166, 59],
]);

const SOUTH_AMERICA_PATH = toPath([
  [-77.2, 7.8],
  [-74, 11],
  [-68, 11],
  [-61, 10],
  [-52, 5],
  [-48, 0],
  [-41, -3],
  [-35, -6],
  [-35, -9],
  [-39, -15],
  [-41, -22],
  [-48, -26],
  [-51, -31],
  [-56, -34],
  [-60, -39],
  [-65, -42],
  [-66, -47],
  [-68.5, -52],
  [-72, -52],
  [-74, -46],
  [-73, -38],
  [-71.5, -30],
  [-70.5, -18],
  [-77, -12],
  [-81, -5],
  [-80, 1],
  [-78, 4.5],
]);

const GREENLAND_PATH = toPath([
  [-53, 60],
  [-43, 60],
  [-34, 66],
  [-22, 71],
  [-21, 77],
  [-34, 77],
  [-52, 77],
  [-62, 75],
  [-54, 70],
  [-52, 65],
]);

const BAFFIN_PATH = toPath([
  [-84, 72],
  [-68, 70],
  [-64, 64],
  [-72, 62],
  [-78, 66],
]);

const CUBA_PATH = toPath([
  [-84.5, 22],
  [-79.5, 23],
  [-74.5, 20.5],
  [-76.5, 20],
  [-82, 21.5],
]);

const HISPANIOLA_PATH = toPath([
  [-74.2, 18.4],
  [-71.5, 19.8],
  [-68.4, 18.6],
  [-71.5, 18.1],
]);

const TIERRA_DEL_FUEGO_PATH = toPath([
  [-71.8, -53],
  [-66.5, -53],
  [-65, -55],
  [-69.5, -55.8],
]);

// Pomocné stínované oblasti reliéfu (striktně bez textových popisků!)
const AMAZON_BASIN_TINT = toPath([
  [-74, -2],
  [-67, 1],
  [-54, -1],
  [-50, -5],
  [-58, -10],
  [-70, -10],
  [-75, -6],
]);

const MISSISSIPPI_BASIN_TINT = toPath([
  [-97, 39],
  [-89, 39],
  [-87, 31],
  [-93, 30],
  [-98, 33],
]);

const GREAT_PLAINS_TINT = toPath([
  [-108, 49],
  [-97, 49],
  [-97, 33],
  [-105, 33],
]);

const GUYANA_TINT = toPath([
  [-68, 7],
  [-57, 6],
  [-55, 2],
  [-64, 1.5],
]);

const BRAZIL_TINT = toPath([
  [-52, -7],
  [-40, -7],
  [-40, -21],
  [-50, -23],
  [-54, -14],
]);

// Stylizované hřbety pohoří (kordillery, skálky, andy, appalače)
const CORDILLERA_LINE = toPath(
  [
    [-148, 63],
    [-130, 58],
    [-121, 51],
    [-117, 42],
    [-113, 34],
    [-105, 24],
    [-95, 16],
  ],
  false
);

const ROCKIES_LINE = toPath(
  [
    [-118, 55],
    [-112, 47],
    [-107, 40],
    [-106, 33],
  ],
  false
);

const ANDES_LINE = toPath(
  [
    [-75, 5],
    [-78, -5],
    [-74, -15],
    [-70, -25],
    [-71, -38],
    [-72, -49],
  ],
  false
);

const APPALACHIAN_LINE = toPath(
  [
    [-73, 44],
    [-78, 39],
    [-83, 34],
  ],
  false
);

export function AmericaMapSvg({
  features,
  masteredIds,
  wrongFlashId,
  correctFlashId,
  hintTargetId,
  isFinished,
  onSelectFeature,
}: AmericaMapSvgProps) {
  const [, eqY] = projectGeo(-100, 0);
  const [, cancerY] = projectGeo(-100, 23.5);
  const [, capricornY] = projectGeo(-100, -23.5);

  return (
    <div className="relative w-full rounded-2xl border border-slate-200 bg-sky-100/80 shadow-sm overflow-hidden">
      <svg
        viewBox="0 0 700 840"
        className="w-full h-auto block select-none"
        role="group"
        aria-label="Interaktivní slepá mapa Severní a Jižní Ameriky"
      >
        <defs>
          <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="50%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
          <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f0fdf4" />
            <stop offset="100%" stopColor="#e7f5e1" />
          </linearGradient>
        </defs>

        {/* Oceán */}
        <rect x="0" y="0" width="700" height="840" fill="url(#oceanGrad)" />

        {/* Jemná zeměpisná síť (rovnoběžky) */}
        <g stroke="#0284c7" strokeWidth="1" strokeDasharray="5 5" opacity="0.22">
          <line x1="0" y1={cancerY} x2="700" y2={cancerY} />
          <line x1="0" y1={capricornY} x2="700" y2={capricornY} />
        </g>
        <line
          x1="0"
          y1={eqY}
          x2="700"
          y2={eqY}
          stroke="#0369a1"
          strokeWidth="1.2"
          strokeDasharray="7 5"
          opacity="0.35"
        />
        <text x="16" y={eqY - 6} fontSize="10.5" fill="#0369a1" opacity="0.65" fontWeight="600">
          Rovník 0°
        </text>
        <text x="16" y={cancerY - 5} fontSize="9.5" fill="#0369a1" opacity="0.55">
          Obr. Raka
        </text>
        <text x="16" y={capricornY - 5} fontSize="9.5" fill="#0369a1" opacity="0.55">
          Obr. Kozoroha
        </text>

        {/* Popisky oceánů */}
        <text
          x="110"
          y="530"
          fontSize="16"
          fill="#0369a1"
          opacity="0.45"
          fontWeight="600"
          letterSpacing="2"
          transform="rotate(-12 110 530)"
        >
          Tichý oceán
        </text>
        <text
          x="535"
          y="355"
          fontSize="15"
          fill="#0369a1"
          opacity="0.45"
          fontWeight="600"
          letterSpacing="1.8"
          transform="rotate(-10 535 355)"
        >
          Atlantský oceán
        </text>
        <text x="155" y="42" fontSize="11.5" fill="#0369a1" opacity="0.5" fontWeight="600" letterSpacing="1.2">
          Severní ledový oceán
        </text>

        {/* Pevnina a ostrovy */}
        <g fill="url(#landGrad)" stroke="#64748b" strokeWidth="1.5" strokeLinejoin="round">
          <path d={GREENLAND_PATH} fill="#f1f5f9" />
          <path d={BAFFIN_PATH} />
          <path d={NORTH_AMERICA_PATH} />
          <path d={SOUTH_AMERICA_PATH} />
          <path d={CUBA_PATH} />
          <path d={HISPANIOLA_PATH} />
          <path d={TIERRA_DEL_FUEGO_PATH} />
        </g>

        {/* Něžné vrstvy reliéfu bez textů */}
        <g pointerEvents="none">
          <path d={AMAZON_BASIN_TINT} fill="#86efac" opacity="0.42" />
          <path d={MISSISSIPPI_BASIN_TINT} fill="#86efac" opacity="0.35" />
          <path d={GREAT_PLAINS_TINT} fill="#d9f99d" opacity="0.35" />
          <path d={GUYANA_TINT} fill="#fdba74" opacity="0.38" />
          <path d={BRAZIL_TINT} fill="#fcd34d" opacity="0.32" />

          {/* Hřbety pohoří (zjednodušené šrafování) */}
          <path
            d={CORDILLERA_LINE}
            fill="none"
            stroke="#c2410c"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.22"
          />
          <path
            d={ROCKIES_LINE}
            fill="none"
            stroke="#b45309"
            strokeWidth="9"
            strokeLinecap="round"
            opacity="0.22"
          />
          <path
            d={ANDES_LINE}
            fill="none"
            stroke="#c2410c"
            strokeWidth="11"
            strokeLinecap="round"
            opacity="0.26"
          />
          <path
            d={APPALACHIAN_LINE}
            fill="none"
            stroke="#a16207"
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.24"
          />
        </g>

        {/* Zvýraznění klikacích bodů */}
        {features.map((feature) => {
          const [cx, cy] = projectGeo(feature.lon, feature.lat);
          const isMastered = masteredIds.includes(feature.id);
          const isWrong = wrongFlashId === feature.id;
          const isCorrectFlash = correctFlashId === feature.id;
          const isHint = hintTargetId === feature.id;

          let fillColor = feature.category === 'pobrezi' ? '#0284c7' : '#c2410c';
          if (isMastered) fillColor = '#059669';
          if (isWrong) fillColor = '#dc2626';

          return (
            <g
              key={feature.id}
              onClick={() => onSelectFeature(feature)}
              className="cursor-pointer focus:outline-none group"
              role="button"
              tabIndex={0}
              aria-label={
                isMastered
                  ? `${feature.name} — zvládnuto`
                  : `Vybrat bod na mapě (${feature.category === 'povrch' ? 'povrch' : 'pobřeží'})`
              }
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectFeature(feature);
                }
              }}
            >
              {/* Velkorysá neviditelná zóna pro dotyk na mobilu i projektoru */}
              <circle cx={cx} cy={cy} r="22" fill="transparent" />

              {/* Zvýrazňovací kruh při nápovědě */}
              {isHint && (
                <motion.circle
                  cx={cx}
                  cy={cy}
                  r="20"
                  fill="#fef08a"
                  fillOpacity="0.4"
                  stroke="#d97706"
                  strokeWidth="2.5"
                  initial={{ scale: 0.75, opacity: 0.4 }}
                  animate={{ scale: 1.25, opacity: 1 }}
                  transition={{ repeat: Infinity, repeatType: 'reverse', duration: 0.8 }}
                />
              )}

              {/* Záblesk při správném kliknutí */}
              {isCorrectFlash && (
                <motion.circle
                  cx={cx}
                  cy={cy}
                  r="22"
                  fill="#10b981"
                  fillOpacity="0.3"
                  stroke="#059669"
                  strokeWidth="2.5"
                  initial={{ scale: 0.6, opacity: 1 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  transition={{ duration: 0.55 }}
                />
              )}

              {/* Hlavní terčík */}
              <circle
                cx={cx}
                cy={cy}
                r={isMastered || isWrong || isHint ? 11.5 : 9.5}
                fill={fillColor}
                stroke="#ffffff"
                strokeWidth="2.4"
                className="transition-transform duration-150 group-hover:scale-125 origin-center"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              />

              {/* Vnitřní značka (barva nikdy není jediný signál!) */}
              {isMastered ? (
                <g transform={`translate(${cx - 6}, ${cy - 6})`}>
                  <Check size={12} color="#ffffff" strokeWidth={3.2} />
                </g>
              ) : isWrong ? (
                <g transform={`translate(${cx - 6}, ${cy - 6})`}>
                  <X size={12} color="#ffffff" strokeWidth={3.2} />
                </g>
              ) : isHint ? (
                <g transform={`translate(${cx - 6}, ${cy - 6})`}>
                  <HelpCircle size={12} color="#ffffff" strokeWidth={2.8} />
                </g>
              ) : (
                <circle cx={cx} cy={cy} r="2.8" fill="#ffffff" />
              )}

              {/* Štítek se jménem pouze po zvládnutí nebo po dokončení kola */}
              {(isMastered || isFinished) && (
                <g pointerEvents="none">
                  <rect
                    x={cx - (feature.name.length * 3.1 + 7)}
                    y={cy - 28}
                    width={feature.name.length * 6.2 + 14}
                    height={16}
                    rx="4"
                    fill="#ffffff"
                    fillOpacity="0.93"
                    stroke="#cbd5e1"
                    strokeWidth="0.9"
                  />
                  <text
                    x={cx}
                    y={cy - 16.5}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#0f172a"
                  >
                    {feature.name}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Minimalistická legenda v rohu mapy */}
        <g transform="translate(20, 756)">
          <rect x="0" y="0" width="218" height="66" rx="10" fill="#ffffff" fillOpacity="0.92" stroke="#cbd5e1" />
          <circle cx="18" cy="20" r="6" fill="#c2410c" stroke="#ffffff" strokeWidth="1.5" />
          <text x="32" y="24" fontSize="11.5" fontWeight="600" fill="#1e293b">
            Povrch (hory, nížiny, štíty)
          </text>
          <circle cx="18" cy="44" r="6" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
          <text x="32" y="48" fontSize="11.5" fontWeight="600" fill="#1e293b">
            Pobřeží (poloostrovy, zálivy)
          </text>
        </g>

        {/* Kompas v pravém dolním rohu */}
        <g transform="translate(646, 782)" opacity="0.72">
          <circle cx="0" cy="0" r="22" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.4" />
          <path d="M0 -15 L5 0 L0 15 L-5 0 Z" fill="#0284c7" />
          <path d="M0 0 L5 0 L0 15 L-5 0 Z" fill="#cbd5e1" />
          <text x="0" y="-26" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">
            S
          </text>
        </g>
      </svg>
    </div>
  );
}
