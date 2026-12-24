import { CURSE_BY_ID } from '../data/curses';
import { CollateralCategory, OwnedItem } from '../types/game';

export interface ActiveCurseSummary {
  curseCount: number;
  dailyCoinLoss: number;
  extraStorageSlots: number;
  patiencePenalty: number;
  appraisalAccuracyPenalty: number;
  fusionFailureBonus: number;
  badEventChanceBonus: number;
  sellBonusPct: number;
  reputationDrain: number;
  marketPenalties: Partial<Record<CollateralCategory, number>>;
  activeCurseNames: string[];
}

export function summarizeActiveCurses(
  inventory: OwnedItem[],
  curseResearchLevel = 0
): ActiveCurseSummary {
  const reductionFactor = Math.max(0.35, 1 - curseResearchLevel * 0.15);

  const summary: ActiveCurseSummary = {
    curseCount: 0,
    dailyCoinLoss: 0,
    extraStorageSlots: 0,
    patiencePenalty: 0,
    appraisalAccuracyPenalty: 0,
    fusionFailureBonus: 0,
    badEventChanceBonus: 0,
    sellBonusPct: 0,
    reputationDrain: 0,
    marketPenalties: {},
    activeCurseNames: [],
  };

  for (const item of inventory) {
    if (!item.curseId) continue;
    const curse = CURSE_BY_ID[item.curseId];
    if (!curse) continue;

    summary.curseCount += 1;
    summary.activeCurseNames.push(curse.name);
    const e = curse.effect;

    if (e.dailyCoinLoss) {
      summary.dailyCoinLoss += Math.round(e.dailyCoinLoss * reductionFactor);
    }
    if (e.extraStorageSlots) {
      summary.extraStorageSlots += e.extraStorageSlots;
    }
    if (e.patiencePenalty) {
      summary.patiencePenalty += e.patiencePenalty;
    }
    if (e.appraisalAccuracyPenalty) {
      summary.appraisalAccuracyPenalty += Math.round(e.appraisalAccuracyPenalty * reductionFactor);
    }
    if (e.fusionFailureBonus) {
      summary.fusionFailureBonus += Math.round(e.fusionFailureBonus * reductionFactor);
    }
    if (e.badEventChanceBonus) {
      summary.badEventChanceBonus += Math.round(e.badEventChanceBonus * reductionFactor);
    }
    if (e.sellBonusPct) {
      summary.sellBonusPct += e.sellBonusPct;
    }
    if (e.reputationDrain) {
      summary.reputationDrain += Math.max(1, Math.round(e.reputationDrain * reductionFactor));
    }
    if (e.marketCategory && e.marketPenaltyPct) {
      const prev = summary.marketPenalties[e.marketCategory] ?? 0;
      summary.marketPenalties[e.marketCategory] = prev + Math.round(e.marketPenaltyPct * reductionFactor);
    }
  }

  return summary;
}

export function getUsedStorageSlots(inventory: OwnedItem[]): number {
  let total = 0;
  for (const item of inventory) {
    total += 1;
    if (item.curseId) {
      const curse = CURSE_BY_ID[item.curseId];
      if (curse?.effect.extraStorageSlots) {
        total += curse.effect.extraStorageSlots;
      }
    }
  }
  return total;
}
