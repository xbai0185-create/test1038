import { COLLATERAL_BY_ID } from '../data/collaterals';
import { CURSES } from '../data/curses';
import { FUSION_RECIPES } from '../data/fusions';
import { PLAYSTYLES } from '../data/upgrades';
import { FusionRecipe, OwnedItem, PlaystyleId } from '../types/game';
import { instantiateCollateral } from './CollateralSystem';
import { nextRand, randChoice } from './rng';

export function findMatchingRecipe(defIdA: string, defIdB: string): FusionRecipe | null {
  return (
    FUSION_RECIPES.find(
      (r) =>
        (r.ingredientAId === defIdA && r.ingredientBId === defIdB) ||
        (r.ingredientAId === defIdB && r.ingredientBId === defIdA)
    ) ?? null
  );
}

export function getFusionServiceCost(playstyle: PlaystyleId, itemA: OwnedItem, itemB: OwnedItem): number {
  const base = Math.max(25, Math.round((itemA.baseValue + itemB.baseValue) * 0.12));
  const discount = PLAYSTYLES[playstyle].fusionDiscountPct / 100;
  return Math.max(10, Math.round(base * (1 - discount)));
}

export function computeFusionSuccessChance(
  recipe: FusionRecipe | null,
  fusionUpgradeLevel: number,
  playstyle: PlaystyleId,
  curseFailureBonus: number
): number {
  const base = recipe ? 88 : 66;
  const upgradeBonus = fusionUpgradeLevel * 8;
  const styleBonus = PLAYSTYLES[playstyle].fusionSuccessBonus;
  return Math.max(25, Math.min(98, base + upgradeBonus + styleBonus - curseFailureBonus));
}

export interface FusionExecutionResult {
  success: boolean;
  mutated: boolean;
  recipeId: string | null;
  resultItem: OwnedItem;
  message: string;
  nextState: number;
}

export function executeFusion(
  itemA: OwnedItem,
  itemB: OwnedItem,
  day: number,
  fusionUpgradeLevel: number,
  playstyle: PlaystyleId,
  curseFailureBonus: number,
  rngState: number
): FusionExecutionResult {
  let state = rngState;
  const recipe = findMatchingRecipe(itemA.defId, itemB.defId);
  const successChance = computeFusionSuccessChance(recipe, fusionUpgradeLevel, playstyle, curseFailureBonus);

  const roll = nextRand(state);
  state = roll.nextState;

  if (roll.value * 100 > successChance) {
    // Failed fusion yields Alchemical Slag Lump
    const slagDef = COLLATERAL_BY_ID['col_fus_14'];
    const slag = instantiateCollateral(slagDef, state, day, {
      forceCurse: false,
      valueMultiplier: 1.0,
    });
    return {
      success: false,
      mutated: false,
      recipeId: null,
      resultItem: slag.item,
      message: 'The alembic hisses violently and cools into a lump of Alchemical Slag!',
      nextState: slag.nextState,
    };
  }

  // Mutation chance
  const mutRoll = nextRand(state);
  state = mutRoll.nextState;
  const mutationOdds = (10 + PLAYSTYLES[playstyle].mutationBonus + fusionUpgradeLevel * 4) / 100;
  const mutated = mutRoll.value < mutationOdds;

  const upgradeValMult = 1 + fusionUpgradeLevel * 0.1;

  if (recipe) {
    const def = COLLATERAL_BY_ID[recipe.resultDefId];
    const valueMult = recipe.bonusValueMultiplier * upgradeValMult * (mutated ? 1.35 : 1.0);
    const created = instantiateCollateral(def, state, day, {
      valueMultiplier: valueMult,
    });
    state = created.nextState;

    const finalItem: OwnedItem = {
      ...created.item,
      name: mutated ? `Mutated ${created.item.name}` : created.item.name,
      appraisedTier: 2,
      estimatedValue: created.item.actualValue,
      curseRevealed: Boolean(created.item.curseId),
    };

    return {
      success: true,
      mutated,
      recipeId: recipe.id,
      resultItem: finalItem,
      message: mutated
        ? `MUTATION SURGE! ${recipe.name} crystallized with 35% bonus purity!`
        : `Recipe Discovered: ${recipe.name}!`,
      nextState: state,
    };
  }

  // Generic compatible fusion: synthesizes Cursed Chimera Defect with combined value
  const chimeraDef = COLLATERAL_BY_ID['col_fus_13'];
  const combinedBase = Math.round((itemA.actualValue + itemB.actualValue) * 0.72 * upgradeValMult * (mutated ? 1.3 : 1.0));
  const created = instantiateCollateral(chimeraDef, state, day, {
    valueMultiplier: Math.max(1.0, combinedBase / chimeraDef.baseValue),
  });
  state = created.nextState;

  // Inherit or roll curse if either ingredient was cursed
  let curseId = created.item.curseId;
  if ((itemA.curseId || itemB.curseId) && !curseId) {
    const cRoll = nextRand(state);
    state = cRoll.nextState;
    if (cRoll.value < 0.45) {
      const cPick = randChoice(state, CURSES);
      state = cPick.nextState;
      curseId = cPick.value.id;
    }
  }

  const hybridTitle = mutated
    ? `Radiant ${itemA.category}-${itemB.category} Anomaly`
    : `Fused ${itemA.name.split(' ')[0]} & ${itemB.name.split(' ')[0]}`;

  return {
    success: true,
    mutated,
    recipeId: null,
    resultItem: {
      ...created.item,
      name: hybridTitle,
      actualValue: Math.max(95, combinedBase),
      curseId,
      curseRevealed: Boolean(curseId),
      appraisedTier: 2,
      estimatedValue: Math.max(95, combinedBase),
    },
    message: mutated
      ? `Alchemical Mutation! Your defects merged into ${hybridTitle}!`
      : `Synthesis complete! Created ${hybridTitle}.`,
    nextState: state,
  };
}
