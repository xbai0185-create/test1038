import { GameSettings, GameState, MetaProgress } from '../types/game';

const RUN_STORAGE_KEY = 'soul_pawnshop_run_v1';
const META_STORAGE_KEY = 'soul_pawnshop_meta_v1';
const SETTINGS_STORAGE_KEY = 'soul_pawnshop_settings_v1';

export const DEFAULT_SETTINGS: GameSettings = {
  language: 'en',
  musicVolume: 0.35,
  sfxVolume: 0.65,
  textSpeed: 'normal',
  animationsEnabled: true,
  streamerMode: false,
};

export const DEFAULT_META: MetaProgress = {
  soulMarks: 0,
  totalRuns: 0,
  victories: 0,
  discoveredItemIds: [],
  discoveredCurseIds: [],
  discoveredRecipeIds: [],
  encounteredCustomerIds: [],
  unlockedEndingIds: [],
  unlockedPerkIds: [],
  bestNetWorth: 0,
  dailyChallengeCompletedDates: [],
};

export function saveRunState(state: GameState): void {
  try {
    const payload = {
      ...state,
      lastSavedAt: new Date().toISOString(),
    };
    localStorage.setItem(RUN_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadRunState(): GameState | null {
  try {
    const raw = localStorage.getItem(RUN_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameState;
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      typeof parsed.day !== 'number' ||
      typeof parsed.coins !== 'number' ||
      !Array.isArray(parsed.inventory) ||
      !parsed.market ||
      !parsed.market.categories
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearRunState(): void {
  try {
    localStorage.removeItem(RUN_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function saveMetaProgress(meta: MetaProgress): void {
  try {
    localStorage.setItem(META_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // Ignore
  }
}

export function loadMetaProgress(): MetaProgress {
  try {
    const raw = localStorage.getItem(META_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_META };
    const parsed = JSON.parse(raw) as Partial<MetaProgress>;
    return {
      ...DEFAULT_META,
      ...parsed,
      discoveredItemIds: Array.isArray(parsed.discoveredItemIds) ? parsed.discoveredItemIds : [],
      discoveredCurseIds: Array.isArray(parsed.discoveredCurseIds) ? parsed.discoveredCurseIds : [],
      discoveredRecipeIds: Array.isArray(parsed.discoveredRecipeIds) ? parsed.discoveredRecipeIds : [],
      encounteredCustomerIds: Array.isArray(parsed.encounteredCustomerIds) ? parsed.encounteredCustomerIds : [],
      unlockedEndingIds: Array.isArray(parsed.unlockedEndingIds) ? parsed.unlockedEndingIds : [],
      unlockedPerkIds: Array.isArray(parsed.unlockedPerkIds) ? parsed.unlockedPerkIds : [],
      dailyChallengeCompletedDates: Array.isArray(parsed.dailyChallengeCompletedDates)
        ? parsed.dailyChallengeCompletedDates
        : [],
    };
  } catch {
    return { ...DEFAULT_META };
  }
}

export function saveSettings(settings: GameSettings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore
  }
}

export function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function resetAllSavedData(): void {
  try {
    localStorage.removeItem(RUN_STORAGE_KEY);
    localStorage.removeItem(META_STORAGE_KEY);
    localStorage.removeItem(SETTINGS_STORAGE_KEY);
  } catch {
    // Ignore
  }
}
