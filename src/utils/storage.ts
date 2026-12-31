import { SavedProgress } from '../types';
import { TOTAL_EXAM_SECONDS } from '../data/questions';

const STORAGE_KEY = 'pm_gacor_mister_jonas_2_v1';

export function createInitialProgress(): SavedProgress {
  return {
    version: 1,
    activeMode: 'cover',
    currentSlideIndex: 0,
    answers: {},
    flagged: {},
    tryoutRemainingSec: TOTAL_EXAM_SECONDS,
    tryoutSubmitted: false,
    tryoutStarted: false,
    lastUpdated: Date.now(),
    tableDrafts: {},
  };
}

export function loadProgress(): SavedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    if (parsed.version !== 1) return createInitialProgress();

    return {
      version: 1,
      activeMode:
        parsed.activeMode === 'latihan' ||
        parsed.activeMode === 'tryout' ||
        parsed.activeMode === 'hasil'
          ? parsed.activeMode
          : 'cover',
      currentSlideIndex:
        typeof parsed.currentSlideIndex === 'number' &&
        parsed.currentSlideIndex >= 0 &&
        parsed.currentSlideIndex <= 4
          ? parsed.currentSlideIndex
          : 0,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flagged: parsed.flagged && typeof parsed.flagged === 'object' ? parsed.flagged : {},
      tryoutRemainingSec:
        typeof parsed.tryoutRemainingSec === 'number' &&
        parsed.tryoutRemainingSec >= 0 &&
        parsed.tryoutRemainingSec <= TOTAL_EXAM_SECONDS
          ? parsed.tryoutRemainingSec
          : TOTAL_EXAM_SECONDS,
      tryoutSubmitted: Boolean(parsed.tryoutSubmitted),
      tryoutStarted: Boolean(parsed.tryoutStarted),
      lastUpdated: typeof parsed.lastUpdated === 'number' ? parsed.lastUpdated : Date.now(),
      tableDrafts:
        parsed.tableDrafts && typeof parsed.tableDrafts === 'object' ? parsed.tableDrafts : {},
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: SavedProgress): void {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...progress, lastUpdated: Date.now() })
    );
  } catch {
    // Ignore storage quota or private mode failures silently
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
