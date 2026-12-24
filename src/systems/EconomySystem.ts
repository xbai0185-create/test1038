import { PLAYSTYLES } from '../data/upgrades';
import { EndingId, GameState, OwnedItem, SpecialContract } from '../types/game';
import { generateCollateralByCriteria } from './CollateralSystem';
import { calculateItemMarketValue } from './MarketSystem';
import { nextRand } from './rng';

export function computeDailyRent(day: number): number {
  return 110 + (day - 1) * 45;
}

export function generateBlackMarketOffers(
  day: number,
  shopLevel: number,
  rngState: number
) {
  let state = rngState;
  const offers = [];
  const taglines = [
    'Fell off a Cerberus cargo cart',
    'No questions, no receipts',
    'Slightly radioactive with regret',
    'Auctioned by an anonymous archduke',
  ];

  for (let i = 0; i < 3; i++) {
    const rarities: Array<'Uncommon' | 'Rare' | 'Epic' | 'Legendary'> =
      shopLevel >= 3 ? ['Rare', 'Epic', 'Legendary'] : ['Uncommon', 'Rare', 'Epic'];
    const rStep = nextRand(state);
    state = rStep.nextState;
    const rarityIdx = Math.min(rarities.length - 1, Math.floor(rStep.value * rarities.length));
    const gen = generateCollateralByCriteria(state, day, {
      rarity: rarities[rarityIdx],
      fromCustomerName: 'Hell Black Market',
    });
    state = gen.nextState;
    const priceRoll = nextRand(state);
    state = priceRoll.nextState;
    // Black market sells at 0.75..1.05 of base actual value (good arbitrage if market is high!)
    const price = Math.max(45, Math.round(gen.item.actualValue * (0.75 + priceRoll.value * 0.3)));

    offers.push({
      offerId: `bm_d${day}_${i}`,
      item: {
        ...gen.item,
        appraisedTier: 1 as const,
        estimatedValue: gen.item.actualValue,
      },
      price,
      sold: false,
      tagline: taglines[i % taglines.length],
    });
  }

  return { offers, nextState: state };
}

export function createInitialContracts(): SpecialContract[] {
  return [
    {
      id: 'con_liquidator',
      title: 'Liquidator Quota',
      client: 'Demon Treasury',
      description: 'Sell at least 6 collateral items before the end of Day 7.',
      targetType: 'sell_count',
      targetValue: 6,
      progress: 0,
      rewardCoins: 240,
      rewardReputation: 10,
      penaltyCoins: 80,
      deadlineDay: 7,
      completed: false,
      failed: false,
    },
    {
      id: 'con_alchemist',
      title: 'Chimera Syndicate Order',
      client: 'Defect Research Guild',
      description: 'Perform 2 Defect Fusions in the Laboratory by Day 7.',
      targetType: 'fuse_count',
      targetValue: 2,
      progress: 0,
      rewardCoins: 280,
      rewardReputation: 12,
      penaltyCoins: 90,
      deadlineDay: 7,
      completed: false,
      failed: false,
    },
    {
      id: 'con_tycoon',
      title: 'Obsidian Reserve Benchmark',
      client: 'Mammon Branch #9',
      description: 'Hold at least 900 Soul Coins in liquid cash by Day 7.',
      targetType: 'reach_coins',
      targetValue: 900,
      progress: 0,
      rewardCoins: 300,
      rewardReputation: 15,
      penaltyCoins: 100,
      deadlineDay: 7,
      completed: false,
      failed: false,
    },
  ];
}

export function getSellPrice(state: GameState, item: OwnedItem, marketPenaltyPct = 0): number {
  const playstyleBonus = PLAYSTYLES[state.playstyle].sellBonusPct;
  return calculateItemMarketValue(item, state.market, marketPenaltyPct, playstyleBonus);
}

export function evaluateEnding(state: GameState): EndingId {
  const netWorth =
    state.coins -
    state.debt +
    state.inventory.reduce((acc, item) => acc + item.actualValue, 0);

  const highRarityCount = state.inventory.filter(
    (i) => i.rarity === 'Rare' || i.rarity === 'Epic' || i.rarity === 'Legendary'
  ).length;

  // Ending D: Legendary Bankrupt (scraped through with tiny cash or heavy debt)
  if (state.coins < 120 || state.debt >= 400 || state.reputation < 25) {
    return 'ending_d_bankrupt';
  }

  // Ending B: The Great Collector
  if (
    (state.playstyle === 'collector' && highRarityCount >= 2) ||
    highRarityCount >= 4
  ) {
    return 'ending_b_collector';
  }

  // Ending C: Master of Contracts
  if (state.completedContractsCount >= 2 || (state.reputation >= 78 && state.totalDealsDone >= 10)) {
    return 'ending_c_contracts';
  }

  // Ending A: Hell's Richest Pawnbroker
  if (netWorth >= 1000 || state.coins >= 850) {
    return 'ending_a_richest';
  }

  // Fallback based on strongest metric
  if (highRarityCount >= 2) return 'ending_b_collector';
  if (state.completedContractsCount >= 1 || state.reputation >= 60) return 'ending_c_contracts';
  return 'ending_a_richest';
}
