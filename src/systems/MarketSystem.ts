import { CollateralCategory, MarketCategoryState, MarketState, OwnedItem } from '../types/game';
import { nextRand } from './rng';

export const ALL_CATEGORIES: CollateralCategory[] = [
  'Emotion',
  'Memory',
  'Personality',
  'Habit',
  'Social Experience',
  'Desire',
  'Relationship',
  'Supernatural Defect',
];

const MARKET_HEADLINES = [
  'Circle 4 Nobles Crave Fresh Regret After Royal Banquet',
  'Underworld Bureaucrats Panic-Buy Pretend Competence',
  'Lethe Mist Depresses Nostalgia Futures Across Limbo',
  'Demon Clerks Trade Sleepless Habits at Record Premiums',
  'Midnight Gossip Fuels Volatile Relationship Index',
  'Supernatural Anomalies Spike Near Obsidian Exchange',
  'Brimstone Investors Hedge Against Social Embarrassment',
];

export function createInitialMarket(rngState: number): { market: MarketState; nextState: number } {
  let state = rngState;
  const categories = {} as Record<CollateralCategory, MarketCategoryState>;

  for (const cat of ALL_CATEGORIES) {
    const r = nextRand(state);
    state = r.nextState;
    const rawMult = 0.85 + r.value * 0.4; // 0.85 .. 1.25
    const mult = Math.round(rawMult * 100) / 100;
    categories[cat] = {
      category: cat,
      multiplier: mult,
      previousMultiplier: 1.0,
      trend: mult > 1.03 ? 'up' : mult < 0.97 ? 'down' : 'stable',
      history: [1.0, mult],
    };
  }

  const hStep = nextRand(state);
  state = hStep.nextState;
  const headline = MARKET_HEADLINES[Math.floor(hStep.value * MARKET_HEADLINES.length)];

  return {
    market: {
      day: 1,
      headline,
      categories,
    },
    nextState: state,
  };
}

export function advanceMarketDay(
  prevMarket: MarketState,
  newDay: number,
  rngState: number
): { market: MarketState; nextState: number } {
  let state = rngState;
  const categories = {} as Record<CollateralCategory, MarketCategoryState>;

  for (const cat of ALL_CATEGORIES) {
    const prev = prevMarket.categories[cat];
    const r1 = nextRand(state);
    state = r1.nextState;
    // Mean-reverting wave + volatility from -0.28 to +0.34
    const revertPull = (1.05 - prev.multiplier) * 0.35;
    const swing = (r1.value - 0.46) * 0.52;
    const clamped = Math.max(0.65, Math.min(1.65, prev.multiplier + revertPull + swing));
    const mult = Math.round(clamped * 100) / 100;
    const delta = mult - prev.multiplier;

    categories[cat] = {
      category: cat,
      multiplier: mult,
      previousMultiplier: prev.multiplier,
      trend: delta > 0.04 ? 'up' : delta < -0.04 ? 'down' : 'stable',
      history: [...prev.history.slice(-6), mult],
    };
  }

  const hStep = nextRand(state);
  state = hStep.nextState;
  const headline = MARKET_HEADLINES[Math.floor(hStep.value * MARKET_HEADLINES.length)];

  return {
    market: {
      day: newDay,
      headline,
      categories,
    },
    nextState: state,
  };
}

export function applyMarketDelta(
  market: MarketState,
  category: CollateralCategory,
  deltaPct: number
): MarketState {
  const target = market.categories[category];
  if (!target) return market;
  const nextMult = Math.max(0.55, Math.min(1.85, Math.round((target.multiplier + deltaPct / 100) * 100) / 100));
  return {
    ...market,
    categories: {
      ...market.categories,
      [category]: {
        ...target,
        previousMultiplier: target.multiplier,
        multiplier: nextMult,
        trend: nextMult > target.multiplier ? 'up' : nextMult < target.multiplier ? 'down' : 'stable',
        history: [...target.history.slice(0, -1), nextMult],
      },
    },
  };
}

export function calculateItemMarketValue(
  item: Pick<OwnedItem, 'actualValue' | 'category' | 'marketSensitivity'>,
  market: MarketState,
  curseCategoryPenaltyPct = 0,
  sellBonusPct = 0
): number {
  const catState = market.categories[item.category];
  const baseMult = catState ? catState.multiplier : 1.0;
  // Market sensitivity amplifies deviations from 1.0
  const adjustedMult = 1 + (baseMult - 1) * item.marketSensitivity;
  const curseFactor = Math.max(0.4, 1 - curseCategoryPenaltyPct / 100);
  const bonusFactor = 1 + sellBonusPct / 100;
  return Math.max(10, Math.round(item.actualValue * adjustedMult * curseFactor * bonusFactor));
}
