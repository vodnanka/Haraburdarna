export type AppView = 'mapa' | 'hub';

export type FeatureCategory = 'povrch' | 'pobrezi';

export type MapFilter = 'vse' | 'povrch' | 'pobrezi';

export type MapMode = 'uceni' | 'test';

export type SketchnoteType =
  | 'velehory'
  | 'stare-pohori'
  | 'zlom'
  | 'tepui'
  | 'vysocina'
  | 'nizina'
  | 'poloostrov'
  | 'zaliv'
  | 'more'
  | 'ostrov'
  | 'souostrovi'
  | 'pruplav';

export interface MapFeature {
  id: string;
  name: string;
  category: FeatureCategory;
  regionLabel: string;
  kindLabel: string;
  sketchnote: SketchnoteType;
  /** Zeměpisná délka (záporná pro západní polokouli) */
  lon: number;
  /** Zeměpisná šířka (kladná pro severní, záporná pro jižní polokouli) */
  lat: number;
  /** Volitelný druh vizuálního vyznačení oblasti na mapě */
  markerStyle: 'point' | 'range' | 'basin' | 'water';
  /** Krátká nápověda pro režim učení a po chybném kliku */
  hint: string;
  /** 1–2 zapamatovatelné věty zobrazené jako odměna po správném kliku */
  fact: string;
  /** Klíčový číselný údaj (nadmořská výška, rozloha, délka…) */
  metric?: string;
}

export interface AccordionItem {
  id: string;
  title: string;
  badge?: string;
  content: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  shortDef: string;
  example: string;
}

export interface LessonStat {
  label: string;
  value: string;
  note: string;
}

export interface LessonSection {
  id: string;
  order: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  directionLabel: string;
  isCorePillar: boolean;
  accentColor: 'terracotta' | 'amber' | 'emerald' | 'sky';
  summary: string;
  keyPoints: string[];
  stats: LessonStat[];
  didYouKnow: AccordionItem[];
  glossaryIds: string[];
  interactiveType?: 'kordillery-profile' | 'san-andreas' | 'tepui-compare';
}

export interface AttemptRecord {
  id: string;
  dateIso: string;
  mode: MapMode;
  filter: MapFilter;
  totalQuestions: number;
  correctFirstTry: number;
  percentage: number;
  masteredIds: string[];
  mistakeIds: string[];
}

export interface MapSessionState {
  filter: MapFilter;
  mode: MapMode;
  queueIds: string[];
  currentIndex: number;
  correctFirstTryIds: string[];
  masteredIds: string[];
  mistakeIds: string[];
  currentWrongCount: number;
  isFinished: boolean;
}
