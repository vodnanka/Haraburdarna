import { AttemptRecord, MapFeature, MapFilter, MapMode, MapSessionState } from '../data/types';

const STORAGE_BEST_KEY = 'atlas_ameriky_best_attempts_v1';
const STORAGE_HISTORY_KEY = 'atlas_ameriky_history_v1';

/** Náhodné zamíchání prvků pole (Fisher–Yates) */
export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function filterFeatures(features: MapFeature[], filter: MapFilter): MapFeature[] {
  if (filter === 'vse') {
    return features;
  }
  return features.filter((item) => item.category === filter);
}

export function createNewSession(
  features: MapFeature[],
  filter: MapFilter,
  mode: MapMode
): MapSessionState {
  const filtered = filterFeatures(features, filter);
  const shuffled = shuffleArray(filtered).map((f) => f.id);
  return {
    filter,
    mode,
    queueIds: shuffled,
    currentIndex: 0,
    correctFirstTryIds: [],
    masteredIds: [],
    mistakeIds: [],
    currentWrongCount: 0,
    isFinished: shuffled.length === 0,
  };
}

export function calculatePercentage(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

export function getGradeEvaluation(percentage: number): {
  title: string;
  message: string;
  schoolMark: string;
} {
  if (percentage >= 90) {
    return {
      title: 'Výborný kartograf!',
      message: 'Skvělá práce — povrch i pobřeží Ameriky ovládáš s velkou jistotou.',
      schoolMark: '1',
    };
  }
  if (percentage >= 75) {
    return {
      title: 'Velmi dobrý výsledek',
      message: 'Většinu pojmů umíš bezpečně zařadit. Stačí krátce zopakovat pár chybných bodů.',
      schoolMark: '2',
    };
  }
  if (percentage >= 55) {
    return {
      title: 'Dobrý základ',
      message: 'Jsi na dobré cestě. Mrkni do Výukového hubu na oblasti, kde jsi zaváhal/a.',
      schoolMark: '3',
    };
  }
  return {
    title: 'Je čas na rychlý trénink',
    message: 'Zkus nejprve režim Učení s nápovědou a pak si test spusť znovu.',
    schoolMark: '4–5',
  };
}

export function formatCzechDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('cs-CZ', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function getBestKey(filter: MapFilter, mode: MapMode): string {
  return `${filter}__${mode}`;
}

export function loadBestScores(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(STORAGE_BEST_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function saveBestScore(filter: MapFilter, mode: MapMode, percentage: number): number {
  const best = loadBestScores();
  const key = getBestKey(filter, mode);
  const next = Math.max(best[key] ?? 0, percentage);
  best[key] = next;
  try {
    window.localStorage.setItem(STORAGE_BEST_KEY, JSON.stringify(best));
  } catch {
    // Bezpečné ignorování chyby úložiště (např. anonymní režim)
  }
  return next;
}

export function loadAttemptHistory(): AttemptRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAttemptRecord(record: AttemptRecord): AttemptRecord[] {
  const current = loadAttemptHistory();
  const updated = [record, ...current].slice(0, 10);
  try {
    window.localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // Bezpečné ignorování chyby úložiště
  }
  return updated;
}

export function clearAllStoredProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_BEST_KEY);
    window.localStorage.removeItem(STORAGE_HISTORY_KEY);
  } catch {
    // Bezpečné ignorování chyby úložiště
  }
}

export function getFilterLabel(filter: MapFilter): string {
  switch (filter) {
    case 'povrch':
      return 'Povrch';
    case 'pobrezi':
      return 'Pobřeží';
    default:
      return 'Všechny tvary';
  }
}

export function getModeLabel(mode: MapMode): string {
  return mode === 'uceni' ? 'Učení s nápovědou' : 'Test na skóre';
}
