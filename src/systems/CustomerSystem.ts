import { CUSTOMERS } from '../data/customers';
import { PLAYSTYLES } from '../data/upgrades';
import { ActiveCustomer, MarketState, PlaystyleId } from '../types/game';
import { generateCollateralByCriteria } from './CollateralSystem';
import { calculateItemMarketValue } from './MarketSystem';
import { nextRand, randChoice } from './rng';

export function generateDailyCustomerQueue(
  day: number,
  marketingLevel: number,
  negotiationLevel: number,
  playstyle: PlaystyleId,
  market: MarketState,
  cursePatiencePenalty: number,
  rngState: number
): { customers: ActiveCustomer[]; nextState: number } {
  let state = rngState;
  const baseCount = 3 + (marketingLevel >= 2 ? 1 : 0) + (marketingLevel >= 4 ? 1 : 0);
  const count = Math.min(5, baseCount + (day >= 3 && baseCount < 5 ? 1 : 0));
  const ps = PLAYSTYLES[playstyle];
  const rareBonus = ps.rareWeightBonus + marketingLevel * 0.08;

  const customers: ActiveCustomer[] = [];
  const usedIds = new Set<string>();

  for (let i = 0; i < count; i++) {
    let tpl = CUSTOMERS[0];
    for (let tries = 0; tries < 6; tries++) {
      const pick = randChoice(state, CUSTOMERS);
      state = pick.nextState;
      tpl = pick.value;
      if (!usedIds.has(tpl.id)) {
        usedIds.add(tpl.id);
        break;
      }
    }

    const col = generateCollateralByCriteria(state, day, {
      preferredCategories: tpl.preferredCategories,
      rareWeightBonus: rareBonus + (tpl.identity === 'Collector' || tpl.identity === 'Hell noble' ? 0.08 : 0),
      fromCustomerName: tpl.name,
      forceCurse: tpl.personality === 'Dishonest' || tpl.identity === 'Cursed traveler' ? undefined : undefined,
    });
    state = col.nextState;

    const marketVal = calculateItemMarketValue(col.item, market);

    // Asking price varies by customer personality!
    const rAsk = nextRand(state);
    state = rAsk.nextState;
    let askMult = 0.85 + rAsk.value * 0.35; // default ~0.85..1.20 of market
    let minRatio = 0.65;

    if (tpl.personality === 'Greedy') {
      askMult = 1.1 + rAsk.value * 0.35;
      minRatio = 0.78;
    } else if (tpl.personality === 'Arrogant') {
      askMult = 1.15 + rAsk.value * 0.3;
      minRatio = 0.82;
    } else if (tpl.personality === 'Dishonest' || tpl.personality === 'Manipulative') {
      askMult = 1.05 + rAsk.value * 0.4;
      minRatio = 0.68;
    } else if (tpl.personality === 'Desperate') {
      askMult = 0.68 + rAsk.value * 0.22;
      minRatio = 0.50;
    } else if (tpl.personality === 'Naive' || tpl.personality === 'Shy') {
      askMult = 0.74 + rAsk.value * 0.22;
      minRatio = 0.56;
    }

    const discountMult = Math.max(0.75, 1 - ps.buyDiscountPct / 100);
    const askingPrice = Math.max(20, Math.round(marketVal * askMult * discountMult));
    const minAcceptablePrice = Math.max(12, Math.round(askingPrice * minRatio));

    const greetingStep = randChoice(state, tpl.greetings);
    state = greetingStep.nextState;

    const bonusPatience = Math.floor(negotiationLevel / 2);
    const maxPatience = Math.max(2, tpl.patienceMax + bonusPatience - cursePatiencePenalty);

    const lieRoll = nextRand(state);
    state = lieRoll.nextState;
    const isDeceptive = tpl.personality === 'Dishonest' || tpl.personality === 'Manipulative';

    customers.push({
      templateId: tpl.id,
      name: tpl.name,
      title: tpl.title,
      identity: tpl.identity,
      personality: tpl.personality,
      motivation: tpl.motivation,
      negotiationDifficulty: tpl.negotiationDifficulty,
      patience: maxPatience,
      patienceMax: maxPatience,
      portraitKey: tpl.portraitKey,
      specialTrait: tpl.specialTrait,
      dialogue: greetingStep.value,
      mode: 'pawning',
      offeredItem: col.item,
      askingPrice,
      initialAskingPrice: askingPrice,
      minAcceptablePrice,
      inspected: false,
      appraisedBasic: false,
      appraisedAdvanced: false,
      curseScanned: false,
      abilityUsed: false,
      negotiationAttempts: 0,
      lyingAboutValue: isDeceptive && lieRoll.value < 0.72,
      lyingAboutCurse: isDeceptive && Boolean(col.item.curseId) && lieRoll.value < 0.85,
      status: 'active',
    });
  }

  return { customers, nextState: state };
}
