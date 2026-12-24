import { ActiveCustomer, MarketState } from '../types/game';
import { calculateItemMarketValue } from './MarketSystem';
import { nextRand } from './rng';

export interface AppraisalResult {
  cost: number;
  estimatedValue: number;
  minRange: number;
  maxRange: number;
  curseDetected: boolean | null;
  note: string;
  nextState: number;
}

export function getAppraisalCosts(appraisalLevel: number, curseResearchLevel: number) {
  const discount = Math.max(0.4, 1 - appraisalLevel * 0.15);
  const curseDiscount = Math.max(0.25, 1 - curseResearchLevel * 0.25);
  return {
    inspect: 0,
    basic: Math.max(5, Math.round(20 * discount)),
    advanced: Math.max(12, Math.round(45 * discount)),
    curseScan: Math.max(8, Math.round(35 * curseDiscount)),
  };
}

export function runAppraisal(
  customer: ActiveCustomer,
  tier: 'basic' | 'advanced' | 'curse',
  market: MarketState,
  appraisalLevel: number,
  curseResearchLevel: number,
  curseAccuracyPenalty: number,
  rngState: number
): AppraisalResult {
  const costs = getAppraisalCosts(appraisalLevel, curseResearchLevel);
  let state = rngState;
  const trueMarketValue = calculateItemMarketValue(customer.offeredItem, market);

  if (tier === 'curse') {
    const r = nextRand(state);
    state = r.nextState;
    const detectChance = Math.min(0.98, 0.78 + curseResearchLevel * 0.06);
    const hasCurse = Boolean(customer.offeredItem.curseId);
    const accurate = r.value <= detectChance;
    const detected = accurate ? hasCurse : false;

    return {
      cost: costs.curseScan,
      estimatedValue: customer.offeredItem.estimatedValue ?? trueMarketValue,
      minRange: 0,
      maxRange: 0,
      curseDetected: hasCurse ? detected : false,
      note: hasCurse
        ? detected
          ? 'Sulphur residue flares violet! Hidden curse unmasked.'
          : 'The scanner sputters ambiguously—curse traces remain faint.'
        : 'Salt crystal stays clear. No active curse detected.',
      nextState: state,
    };
  }

  // Value estimation with error margin affected by upgrades, curses, and customer deception
  const baseError = tier === 'advanced' ? 0.14 : 0.28;
  const upgradeReduction = appraisalLevel * 0.04;
  const curseError = curseAccuracyPenalty / 100;
  const deceptionSkew = customer.lyingAboutValue && tier === 'basic' ? 0.18 : 0;
  const totalMargin = Math.max(0.04, baseError - upgradeReduction + curseError);

  const roll = nextRand(state);
  state = roll.nextState;
  // Directional noise centered near 0, or skewed upward if customer tricks basic lens
  const noise = (roll.value * 2 - 1) * totalMargin + deceptionSkew;
  const estimated = Math.max(15, Math.round(trueMarketValue * (1 + noise)));
  const spread = Math.round(estimated * totalMargin);

  return {
    cost: tier === 'advanced' ? costs.advanced : costs.basic,
    estimatedValue: estimated,
    minRange: Math.max(10, estimated - spread),
    maxRange: estimated + spread,
    curseDetected: null,
    note:
      tier === 'advanced'
        ? `Deep loupe scan narrows true resale range to ${Math.max(10, estimated - spread)}–${estimated + spread} Soul Coins.`
        : `Rough estimate places resale around ${estimated} Soul Coins (±${Math.round(totalMargin * 100)}%).`,
    nextState: state,
  };
}
