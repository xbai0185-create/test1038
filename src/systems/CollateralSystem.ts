import { COLLATERAL_BY_ID, PAWNABLE_COLLATERALS } from '../data/collaterals';
import { CURSES } from '../data/curses';
import { CollateralCategory, CollateralDef, OwnedItem, Rarity } from '../types/game';
import { nextRand, randChoice } from './rng';

export function rollRarity(rngState: number, rareWeightBonus = 0): { rarity: Rarity; nextState: number } {
  const step = nextRand(rngState);
  // Base distribution: Common 50%, Uncommon 25%, Rare 15%, Epic 8%, Legendary 2%
  const roll = Math.min(0.9999, step.value + rareWeightBonus * 0.45);
  let rarity: Rarity = 'Common';
  if (roll >= 0.98) rarity = 'Legendary';
  else if (roll >= 0.90) rarity = 'Epic';
  else if (roll >= 0.75) rarity = 'Rare';
  else if (roll >= 0.50) rarity = 'Uncommon';

  return { rarity, nextState: step.nextState };
}

export function instantiateCollateral(
  def: CollateralDef,
  rngState: number,
  day: number,
  options?: {
    forceCurse?: boolean;
    noCurse?: boolean;
    valueMultiplier?: number;
    fromCustomerName?: string;
    instanceSalt?: number;
  }
): { item: OwnedItem; nextState: number } {
  let state = rngState;
  const varianceStep = nextRand(state);
  state = varianceStep.nextState;

  // Intrinsic value variance 0.85 .. 1.22
  const mult = options?.valueMultiplier ?? 1;
  const actualValue = Math.max(15, Math.round(def.baseValue * (0.85 + varianceStep.value * 0.37) * mult));

  // Curse determination
  const curseRoll = nextRand(state);
  state = curseRoll.nextState;
  let curseId: string | null = null;
  const shouldCurse =
    options?.forceCurse === true
      ? true
      : options?.noCurse === true
      ? false
      : curseRoll.value < def.defaultCurseChance;

  if (shouldCurse) {
    if (def.preferredCurseIds && def.preferredCurseIds.length > 0) {
      const cStep = randChoice(state, def.preferredCurseIds);
      state = cStep.nextState;
      curseId = cStep.value;
    } else {
      const cStep = randChoice(state, CURSES);
      state = cStep.nextState;
      curseId = cStep.value.id;
    }
  }

  const idRoll = nextRand(state);
  state = idRoll.nextState;
  const salt = options?.instanceSalt ?? Math.floor(idRoll.value * 1_000_000);

  const item: OwnedItem = {
    instanceId: `${def.id}_d${day}_${salt}`,
    defId: def.id,
    name: def.name,
    description: def.description,
    category: def.category,
    rarity: def.rarity,
    baseValue: def.baseValue,
    actualValue,
    purchasePrice: 0,
    marketSensitivity: def.marketSensitivity,
    specialEffect: def.specialEffect,
    flavorText: def.flavorText,
    fusionTags: def.fusionTags,
    curseId,
    curseRevealed: false,
    appraisedTier: 0,
    estimatedValue: null,
    acquiredDay: day,
    fromCustomerName: options?.fromCustomerName,
  };

  return { item, nextState: state };
}

export function generateCollateralByCriteria(
  rngState: number,
  day: number,
  criteria?: {
    rarity?: Rarity;
    preferredCategories?: CollateralCategory[];
    rareWeightBonus?: number;
    fromCustomerName?: string;
    forceCurse?: boolean;
  }
): { item: OwnedItem; nextState: number } {
  let state = rngState;
  let rarity = criteria?.rarity;
  if (!rarity) {
    const r = rollRarity(state, criteria?.rareWeightBonus ?? 0);
    rarity = r.rarity;
    state = r.nextState;
  }

  let pool = PAWNABLE_COLLATERALS.filter((c) => c.rarity === rarity);
  if (criteria?.preferredCategories && criteria.preferredCategories.length > 0) {
    const preferred = pool.filter((c) => criteria.preferredCategories!.includes(c.category));
    if (preferred.length > 0) {
      // 70% chance to pick from preferred categories
      const pStep = nextRand(state);
      state = pStep.nextState;
      if (pStep.value < 0.7) {
        pool = preferred;
      }
    }
  }

  if (pool.length === 0) {
    pool = PAWNABLE_COLLATERALS;
  }

  const pick = randChoice(state, pool);
  state = pick.nextState;

  return instantiateCollateral(pick.value, state, day, {
    fromCustomerName: criteria?.fromCustomerName,
    forceCurse: criteria?.forceCurse,
  });
}

export function getCollateralDef(defId: string): CollateralDef | undefined {
  return COLLATERAL_BY_ID[defId];
}
