import { COLLATERAL_BY_ID } from '../data/collaterals';
import { CURSE_BY_ID, CURSES } from '../data/curses';
import { ENDINGS, PLAYSTYLES, UPGRADES } from '../data/upgrades';
import {
  ActiveCustomer,
  DailyLog,
  EventChoice,
  GameScreen,
  GameState,
  MetaProgress,
  OwnedItem,
  PlaystyleId,
  ShareCardData,
  SpecialContract,
} from '../types/game';
import { getAppraisalCosts, runAppraisal } from './AppraisalSystem';
import { SoundCategory } from './AudioSystem';
import { generateCollateralByCriteria, instantiateCollateral } from './CollateralSystem';
import { getUsedStorageSlots, summarizeActiveCurses } from './CurseSystem';
import { generateDailyCustomerQueue } from './CustomerSystem';
import {
  computeDailyRent,
  createInitialContracts,
  evaluateEnding,
  generateBlackMarketOffers,
  getSellPrice,
} from './EconomySystem';
import { rollDailyRandomEvent } from './EventSystem';
import { executeFusion, getFusionServiceCost } from './FusionSystem';
import { advanceMarketDay, applyMarketDelta, createInitialMarket } from './MarketSystem';
import { applyNegotiationAbility, evaluateCounteroffer } from './NegotiationSystem';
import { getTodaySeedString, hashStringToSeed, nextRand, randChoice } from './rng';

export interface ActionOutcome {
  state: GameState;
  meta: MetaProgress;
  sound?: SoundCategory;
  toast?: string;
}

function emptyDailyLog(day: number): DailyLog {
  return {
    day,
    revenue: 0,
    expenses: 0,
    rentPaid: 0,
    curseCost: 0,
    netProfit: 0,
    itemsAcquired: 0,
    itemsSold: 0,
    itemsFused: 0,
    cursesTriggered: [],
    reputationDelta: 0,
    eventsOccurred: [],
  };
}

export function getMaxCapacity(state: GameState): number {
  const storageLv = state.upgrades['upg_storage_vault'] ?? 0;
  return state.baseCapacity + storageLv * 2;
}

export function getShopLevelFromState(state: GameState): number {
  const totalUpgrades = Object.values(state.upgrades).reduce((a, b) => a + b, 0);
  if (state.day >= 6 || totalUpgrades >= 9 || state.totalDealsDone >= 16) return 5;
  if (state.day >= 4 || totalUpgrades >= 6 || state.totalDealsDone >= 11) return 4;
  if (state.day >= 3 || totalUpgrades >= 4 || state.totalDealsDone >= 7) return 3;
  if (state.day >= 2 || totalUpgrades >= 2 || state.totalDealsDone >= 3) return 2;
  return 1;
}

function recordDiscovery(
  meta: MetaProgress,
  item?: OwnedItem,
  customerId?: string,
  recipeId?: string | null
): MetaProgress {
  let changed = false;
  const next = { ...meta };

  if (item && !next.discoveredItemIds.includes(item.defId)) {
    next.discoveredItemIds = [...next.discoveredItemIds, item.defId];
    changed = true;
  }
  if (item?.curseId && item.curseRevealed && !next.discoveredCurseIds.includes(item.curseId)) {
    next.discoveredCurseIds = [...next.discoveredCurseIds, item.curseId];
    changed = true;
  }
  if (customerId && !next.encounteredCustomerIds.includes(customerId)) {
    next.encounteredCustomerIds = [...next.encounteredCustomerIds, customerId];
    changed = true;
  }
  if (recipeId && !next.discoveredRecipeIds.includes(recipeId)) {
    next.discoveredRecipeIds = [...next.discoveredRecipeIds, recipeId];
    changed = true;
  }

  return changed ? next : meta;
}

function updateContractsProgress(state: GameState): {
  contracts: SpecialContract[];
  bonusCoins: number;
  bonusRep: number;
  newlyCompleted: number;
} {
  let bonusCoins = 0;
  let bonusRep = 0;
  let newlyCompleted = 0;

  const contracts = state.activeContracts.map((c) => {
    if (c.completed || c.failed) return c;
    let progress = c.progress;
    if (c.targetType === 'sell_count') progress = state.totalItemsSold;
    if (c.targetType === 'fuse_count') progress = state.totalItemsFused;
    if (c.targetType === 'reach_coins') progress = state.coins;

    if (progress >= c.targetValue) {
      bonusCoins += c.rewardCoins;
      bonusRep += c.rewardReputation;
      newlyCompleted += 1;
      return { ...c, progress, completed: true };
    }
    return { ...c, progress };
  });

  return { contracts, bonusCoins, bonusRep, newlyCompleted };
}

function buildShareCard(
  item: OwnedItem,
  purchasePrice: number,
  actualValue: number,
  day: number
): ShareCardData {
  const diff = actualValue - purchasePrice;
  const curseName = item.curseId ? CURSE_BY_ID[item.curseId]?.description ?? 'MYSTERIOUS CURSE.' : 'NONE (MIRACULOUSLY CLEAN).';

  let headline = "TODAY'S PAWNSHOP DEAL";
  let verdict = 'SOLID HELLISH TRADE.';

  if (diff <= -120 || (item.curseId && diff < 0)) {
    headline = "TODAY'S WORST DEAL";
    verdict = 'LEGENDARY FINANCIAL DISASTER.';
  } else if (diff >= 120 || item.rarity === 'Legendary' || item.rarity === 'Epic') {
    headline = "TODAY'S GREATEST STEAL";
    verdict = 'DEMONS ARE TAKING NOTES.';
  }

  return {
    headline,
    itemName: item.name.toUpperCase(),
    purchasePrice,
    actualValue,
    curseText: curseName.toUpperCase(),
    verdict,
    day,
  };
}

export function startNewRun(
  playstyle: PlaystyleId,
  isDailyChallenge: boolean,
  meta: MetaProgress,
  options?: { autoOpenShop?: boolean; seedOverride?: number; showTutorial?: boolean }
): ActionOutcome {
  const dailySeedStr = getTodaySeedString();
  const baseSeed =
    options?.seedOverride ??
    (isDailyChallenge ? hashStringToSeed(`SOUL_DAILY_${dailySeedStr}`) : hashStringToSeed(`RUN_${Date.now()}_${Math.random()}`));

  const ps = PLAYSTYLES[playstyle];
  const hasSeedCash = meta.unlockedPerkIds.includes('perk_seed_capital');
  const hasExtraShelf = meta.unlockedPerkIds.includes('perk_extra_shelf');
  const hasCurseSense = meta.unlockedPerkIds.includes('perk_curse_sense');
  const hasVipBell = meta.unlockedPerkIds.includes('perk_vip_bell');

  const startingCoins = ps.startingCoins + (hasSeedCash ? 120 : 0);
  const baseCapacity = 5 + (hasExtraShelf ? 2 : 0);
  const upgrades: Record<string, number> = {};
  if (hasCurseSense) upgrades['upg_curse_ward'] = 1;
  if (hasVipBell) upgrades['upg_marketing_neon'] = 1;

  const initMarket = createInitialMarket(baseSeed);
  let rng = initMarket.nextState;

  const custGen = generateDailyCustomerQueue(
    1,
    upgrades['upg_marketing_neon'] ?? 0,
    0,
    playstyle,
    initMarket.market,
    0,
    rng
  );
  rng = custGen.nextState;

  const bmGen = generateBlackMarketOffers(1, 1, rng);
  rng = bmGen.nextState;

  // Give starter item for Defect Alchemist so fusion can be tested early, or 1 cheap starter relic
  let starterInventory: OwnedItem[] = [];
  if (playstyle === 'alchemist') {
    const defA = COLLATERAL_BY_ID['col_hab_01'];
    const itemA = instantiateCollateral(defA, rng, 1, { noCurse: true });
    rng = itemA.nextState;
    starterInventory = [{ ...itemA.item, appraisedTier: 1, estimatedValue: itemA.item.actualValue }];
  }

  const autoOpen = options?.autoOpenShop ?? false;
  const firstCust = custGen.customers[0];
  let nextMeta: MetaProgress = {
    ...meta,
    totalRuns: meta.totalRuns + 1,
  };
  if (autoOpen && firstCust) {
    nextMeta = recordDiscovery(nextMeta, undefined, firstCust.templateId);
  }

  const state: GameState = {
    version: 1,
    runActive: true,
    screen: 'pawnshop',
    day: 1,
    maxDays: 7,
    stage: autoOpen ? 'business' : 'morning',
    playstyle,
    isDailyChallenge,
    dailySeedStr,
    rngState: rng,
    coins: startingCoins,
    debt: 0,
    debtLimit: 600,
    reputation: 50 + (hasVipBell ? 12 : 0),
    shopLevel: 1,
    rentDue: computeDailyRent(1),
    inventory: starterInventory,
    baseCapacity,
    upgrades,
    market: initMarket.market,
    customerQueue: custGen.customers,
    currentCustomerIndex: 0,
    blackMarketOffers: bmGen.offers,
    activeContracts: createInitialContracts(),
    completedContractsCount: 0,
    activeEvent: null,
    dailyLog: emptyDailyLog(1),
    historyLogs: [],
    transactions: [],
    lastShareCard: null,
    streamerBanner: null,
    tutorial: {
      active: options?.showTutorial ?? (!autoOpen && meta.totalRuns === 0),
      step: 0,
      dismissed: autoOpen || meta.totalRuns > 0,
    },
    endingId: null,
    gameOverReason: null,
    totalItemsSold: 0,
    totalItemsFused: 0,
    totalDealsDone: 0,
    fusionSlotAId: null,
    fusionSlotBId: null,
    lastFusionOutcome: null,
    lastSavedAt: null,
  };

  return {
    state,
    meta: nextMeta,
    sound: autoOpen ? 'arrival' : 'click',
  };
}

export function openPawnshopForBusiness(state: GameState, meta: MetaProgress): ActionOutcome {
  if (state.stage !== 'morning') {
    return { state: { ...state, screen: 'pawnshop' }, meta };
  }
  const firstCustomer = state.customerQueue[0];
  const nextMeta = firstCustomer ? recordDiscovery(meta, undefined, firstCustomer.templateId) : meta;
  return {
    state: {
      ...state,
      stage: 'business',
      screen: 'pawnshop',
      currentCustomerIndex: 0,
      tutorial: state.tutorial.active && state.tutorial.step === 0 ? { ...state.tutorial, step: 1 } : state.tutorial,
    },
    meta: nextMeta,
    sound: 'arrival',
  };
}

export function navigateScreen(state: GameState, screen: GameScreen): GameState {
  return {
    ...state,
    screen,
    streamerBanner: null,
  };
}

export function getActiveCustomer(state: GameState): ActiveCustomer | null {
  if (state.stage !== 'business') return null;
  return state.customerQueue[state.currentCustomerIndex] ?? null;
}

export function inspectCustomerItem(state: GameState, meta: MetaProgress): ActionOutcome {
  const cust = getActiveCustomer(state);
  if (!cust || cust.status !== 'active') return { state, meta };

  const updatedQueue = state.customerQueue.map((c, idx) =>
    idx === state.currentCustomerIndex
      ? {
          ...c,
          inspected: true,
          dialogue:
            c.lyingAboutCurse && !c.curseScanned
              ? `${c.offeredItem.flavorText} ("Clean as a whistle, I swear!")`
              : c.offeredItem.flavorText,
        }
      : c
  );

  return {
    state: {
      ...state,
      customerQueue: updatedQueue,
      tutorial: state.tutorial.active && state.tutorial.step === 1 ? { ...state.tutorial, step: 2 } : state.tutorial,
    },
    meta: recordDiscovery(meta, cust.offeredItem, cust.templateId),
    sound: 'click',
  };
}

export function appraiseCustomerItem(
  state: GameState,
  meta: MetaProgress,
  tier: 'basic' | 'advanced' | 'curse'
): ActionOutcome {
  const cust = getActiveCustomer(state);
  if (!cust || cust.status !== 'active') return { state, meta };

  const appraisalLv = state.upgrades['upg_appraisal_lens'] ?? 0;
  const curseLv = state.upgrades['upg_curse_ward'] ?? 0;
  const costs = getAppraisalCosts(appraisalLv, curseLv);
  const cost = tier === 'basic' ? costs.basic : tier === 'advanced' ? costs.advanced : costs.curseScan;

  if (state.coins < cost) {
    return { state, meta, sound: 'fail', toast: 'Not enough Soul Coins for appraisal fee.' };
  }

  const curseSummary = summarizeActiveCurses(state.inventory, curseLv);
  const res = runAppraisal(
    cust,
    tier,
    state.market,
    appraisalLv,
    curseLv,
    curseSummary.appraisalAccuracyPenalty,
    state.rngState
  );

  const nextItem: OwnedItem = {
    ...cust.offeredItem,
    appraisedTier:
      tier === 'advanced' ? 2 : tier === 'basic' ? Math.max(cust.offeredItem.appraisedTier, 1) as 0 | 1 | 2 : cust.offeredItem.appraisedTier,
    estimatedValue: tier === 'curse' ? cust.offeredItem.estimatedValue : res.estimatedValue,
    curseRevealed: tier === 'curse' ? Boolean(res.curseDetected) : cust.offeredItem.curseRevealed,
  };

  const updatedQueue = state.customerQueue.map((c, idx) =>
    idx === state.currentCustomerIndex
      ? {
          ...c,
          inspected: true,
          appraisedBasic: c.appraisedBasic || tier === 'basic',
          appraisedAdvanced: c.appraisedAdvanced || tier === 'advanced',
          curseScanned: c.curseScanned || tier === 'curse',
          offeredItem: nextItem,
          dialogue: res.note,
        }
      : c
  );

  let nextMeta = recordDiscovery(meta, nextItem, cust.templateId);
  const nextDailyLog: DailyLog = {
    ...state.dailyLog,
    expenses: state.dailyLog.expenses + res.cost,
    netProfit: state.dailyLog.netProfit - res.cost,
  };

  return {
    state: {
      ...state,
      coins: state.coins - res.cost,
      rngState: res.nextState,
      customerQueue: updatedQueue,
      dailyLog: nextDailyLog,
      tutorial: state.tutorial.active && state.tutorial.step === 2 ? { ...state.tutorial, step: 3 } : state.tutorial,
    },
    meta: nextMeta,
    sound: tier === 'curse' && res.curseDetected ? 'curse' : 'appraise',
  };
}

export function useCustomerNegotiationAbility(
  state: GameState,
  meta: MetaProgress,
  ability: 'empathy' | 'pressure' | 'loophole'
): ActionOutcome {
  const cust = getActiveCustomer(state);
  if (!cust || cust.status !== 'active' || cust.abilityUsed) return { state, meta };

  const res = applyNegotiationAbility(cust, ability, state.rngState);

  const nextItem: OwnedItem = {
    ...cust.offeredItem,
    curseRevealed: cust.offeredItem.curseRevealed || res.curseRevealed,
  };

  const nextPatience = Math.max(1, Math.min(cust.patienceMax, cust.patience + res.patienceDelta));
  const updatedQueue = state.customerQueue.map((c, idx) =>
    idx === state.currentCustomerIndex
      ? {
          ...c,
          askingPrice: res.newAskingPrice,
          minAcceptablePrice: res.newMinPrice,
          patience: nextPatience,
          abilityUsed: true,
          dialogue: res.dialogue,
          offeredItem: nextItem,
        }
      : c
  );

  return {
    state: {
      ...state,
      rngState: res.nextState,
      customerQueue: updatedQueue,
    },
    meta: recordDiscovery(meta, nextItem),
    sound: res.curseRevealed ? 'curse' : 'appraise',
  };
}

export function submitCounteroffer(
  state: GameState,
  meta: MetaProgress,
  offerPrice: number
): ActionOutcome {
  const cust = getActiveCustomer(state);
  if (!cust || cust.status !== 'active') return { state, meta };

  if (offerPrice <= 0 || offerPrice > state.coins) {
    return { state, meta, sound: 'fail', toast: 'Offer exceeds your available Soul Coins.' };
  }

  const negLv = state.upgrades['upg_negotiation_charisma'] ?? 0;
  const outcome = evaluateCounteroffer(cust, offerPrice, state.reputation, negLv, state.playstyle, state.rngState);

  if (outcome.accepted) {
    // Customer agrees to sell at offerPrice -> complete acquisition immediately
    const agreedCustomer: ActiveCustomer = {
      ...cust,
      askingPrice: offerPrice,
      negotiationAttempts: cust.negotiationAttempts + 1,
    };
    const tempQueue = state.customerQueue.map((c, i) =>
      i === state.currentCustomerIndex ? agreedCustomer : c
    );
    return acceptCustomerDeal({ ...state, rngState: outcome.nextState, customerQueue: tempQueue }, meta);
  }

  const nextPatience = Math.max(0, cust.patience - outcome.patienceLost);
  const walkedOut = outcome.walkedOut || nextPatience <= 0;
  const updatedQueue = state.customerQueue.map((c, idx) =>
    idx === state.currentCustomerIndex
      ? {
          ...c,
          askingPrice: outcome.newAskingPrice,
          patience: nextPatience,
          negotiationAttempts: c.negotiationAttempts + 1,
          status: walkedOut ? ('walked_out' as const) : ('active' as const),
          dialogue: outcome.revealedHint ? `${outcome.dialogue} (${outcome.revealedHint})` : outcome.dialogue,
        }
      : c
  );

  const repDelta = walkedOut ? -2 : 0;
  return {
    state: {
      ...state,
      rngState: outcome.nextState,
      customerQueue: updatedQueue,
      reputation: Math.max(0, Math.min(100, state.reputation + repDelta)),
      dailyLog: {
        ...state.dailyLog,
        reputationDelta: state.dailyLog.reputationDelta + repDelta,
      },
      tutorial: state.tutorial.active && state.tutorial.step === 3 ? { ...state.tutorial, step: 4 } : state.tutorial,
    },
    meta,
    sound: walkedOut ? 'fail' : 'click',
  };
}

export function acceptCustomerDeal(state: GameState, meta: MetaProgress): ActionOutcome {
  const cust = getActiveCustomer(state);
  if (!cust || cust.status !== 'active') return { state, meta };

  const price = cust.askingPrice;
  if (state.coins < price) {
    return { state, meta, sound: 'fail', toast: 'Not enough Soul Coins to buy this collateral!' };
  }

  // Check inventory capacity (including curse extra slots!)
  const extraSlots = cust.offeredItem.curseId
    ? CURSE_BY_ID[cust.offeredItem.curseId]?.effect.extraStorageSlots ?? 0
    : 0;
  const used = getUsedStorageSlots(state.inventory);
  const maxCap = getMaxCapacity(state);
  if (used + 1 + extraSlots > maxCap) {
    return {
      state,
      meta,
      sound: 'fail',
      toast: `Vault full (${used}/${maxCap} slots)! Sell items or upgrade Storage first.`,
    };
  }

  // Reveal curse upon acquiring into your vault
  const acquiredItem: OwnedItem = {
    ...cust.offeredItem,
    purchasePrice: price,
    curseRevealed: Boolean(cust.offeredItem.curseId),
  };

  const shareCard = buildShareCard(acquiredItem, price, acquiredItem.actualValue, state.day);

  const repGain =
    acquiredItem.rarity === 'Legendary' || acquiredItem.rarity === 'Epic'
      ? state.playstyle === 'collector'
        ? 4
        : 3
      : 1;

  const updatedQueue = state.customerQueue.map((c, idx) =>
    idx === state.currentCustomerIndex
      ? {
          ...c,
          status: 'accepted' as const,
          offeredItem: acquiredItem,
          dialogue: `"Pleasure doing business! Keep ${acquiredItem.name} out of direct sunlight."`,
        }
      : c
  );

  let streamerBanner = state.streamerBanner;
  if (acquiredItem.rarity === 'Legendary') {
    streamerBanner = {
      id: `leg_${acquiredItem.instanceId}`,
      title: 'LEGENDARY COLLATERAL ACQUIRED!',
      subtitle: `${acquiredItem.name} entered your vault for ${price} Soul Coins.`,
      tone: 'gold',
    };
  } else if (acquiredItem.curseId && price > acquiredItem.actualValue * 1.35) {
    streamerBanner = {
      id: `bad_${acquiredItem.instanceId}`,
      title: 'CATASTROPHIC OVERPAY + CURSE!',
      subtitle: `Paid ${price} coins for ${acquiredItem.name} (worth ${acquiredItem.actualValue}) + ${CURSE_BY_ID[acquiredItem.curseId]?.name ?? 'Curse'}!`,
      tone: 'crimson',
    };
  }

  const nextState: GameState = {
    ...state,
    coins: state.coins - price,
    reputation: Math.min(100, state.reputation + repGain),
    inventory: [...state.inventory, acquiredItem],
    customerQueue: updatedQueue,
    totalDealsDone: state.totalDealsDone + 1,
    lastShareCard: shareCard,
    streamerBanner,
    dailyLog: {
      ...state.dailyLog,
      expenses: state.dailyLog.expenses + price,
      netProfit: state.dailyLog.netProfit - price,
      itemsAcquired: state.dailyLog.itemsAcquired + 1,
      reputationDelta: state.dailyLog.reputationDelta + repGain,
    },
    transactions: [
      {
        id: `tx_${Date.now()}_${acquiredItem.instanceId}`,
        day: state.day,
        type: 'buy',
        itemName: acquiredItem.name,
        price,
        actualValue: acquiredItem.actualValue,
        profitOrDelta: acquiredItem.actualValue - price,
        curseName: acquiredItem.curseId ? CURSE_BY_ID[acquiredItem.curseId]?.name ?? null : null,
        customerName: cust.name,
        label: `Bought from ${cust.name}`,
      },
      ...state.transactions.slice(0, 29),
    ],
    tutorial: state.tutorial.active && state.tutorial.step <= 4 ? { ...state.tutorial, step: 5 } : state.tutorial,
  };
  nextState.shopLevel = getShopLevelFromState(nextState);

  return {
    state: nextState,
    meta: recordDiscovery(meta, acquiredItem, cust.templateId),
    sound: acquiredItem.curseId ? 'curse' : 'deal',
  };
}

export function rejectCustomerDeal(state: GameState, meta: MetaProgress): ActionOutcome {
  const cust = getActiveCustomer(state);
  if (!cust || cust.status !== 'active') return { state, meta };

  const updatedQueue = state.customerQueue.map((c, idx) =>
    idx === state.currentCustomerIndex
      ? {
          ...c,
          status: 'rejected' as const,
          dialogue: 'They pack up their strange artifact and step back into the brimstone alley.',
        }
      : c
  );

  return {
    state: {
      ...state,
      customerQueue: updatedQueue,
    },
    meta,
    sound: 'click',
  };
}

export function advanceToNextCustomerOrEvent(state: GameState, meta: MetaProgress): ActionOutcome {
  const nextIndex = state.currentCustomerIndex + 1;
  if (nextIndex < state.customerQueue.length) {
    const nextCust = state.customerQueue[nextIndex];
    return {
      state: {
        ...state,
        currentCustomerIndex: nextIndex,
        streamerBanner: null,
      },
      meta: recordDiscovery(meta, undefined, nextCust.templateId),
      sound: 'arrival',
    };
  }

  // All daily customers served -> roll Random Event before Daily Summary if none active
  const curseLv = state.upgrades['upg_curse_ward'] ?? 0;
  const curseSummary = summarizeActiveCurses(state.inventory, curseLv);
  const evtRoll = rollDailyRandomEvent(curseSummary.badEventChanceBonus, state.rngState);

  if (evtRoll.event) {
    return {
      state: {
        ...state,
        rngState: evtRoll.nextState,
        activeEvent: evtRoll.event,
        streamerBanner:
          evtRoll.event.rarity === 'streamer'
            ? {
                id: evtRoll.event.eventId,
                title: 'RARE UNDERWORLD ENCOUNTER!',
                subtitle: evtRoll.event.title,
                tone: 'cursed',
              }
            : null,
      },
      meta,
      sound: evtRoll.event.rarity === 'streamer' ? 'curse' : 'arrival',
    };
  }

  return enterNightSettlement({ ...state, rngState: evtRoll.nextState }, meta);
}

export function resolveRandomEventChoice(
  state: GameState,
  meta: MetaProgress,
  choice: EventChoice
): ActionOutcome {
  if (!state.activeEvent) return { state, meta };

  let nextCoins = state.coins;
  let nextRep = state.reputation;
  let nextRent = state.rentDue;
  let nextMarket = state.market;
  let nextInventory = [...state.inventory];
  let rng = state.rngState;
  let nextMeta = meta;
  let resultNote = choice.resultText;

  if (choice.coinDelta) {
    if (choice.coinDelta < 0 && nextCoins < Math.abs(choice.coinDelta)) {
      return { state, meta, sound: 'fail', toast: 'Not enough Soul Coins for that option.' };
    }
    nextCoins += choice.coinDelta;
  }

  if (choice.reputationDelta) {
    nextRep = Math.max(0, Math.min(100, nextRep + choice.reputationDelta));
  }

  if (choice.rentDelta) {
    nextRent = Math.max(40, nextRent + choice.rentDelta);
  }

  if (choice.marketCategory && choice.marketDeltaPct) {
    nextMarket = applyMarketDelta(nextMarket, choice.marketCategory, choice.marketDeltaPct);
  }

  if (choice.grantRarity) {
    const gen = generateCollateralByCriteria(rng, state.day, {
      rarity: choice.grantRarity,
      fromCustomerName: state.activeEvent.title,
    });
    rng = gen.nextState;
    const item = { ...gen.item, purchasePrice: Math.max(0, -(choice.coinDelta ?? 0)), curseRevealed: Boolean(gen.item.curseId) };
    const maxCap = getMaxCapacity(state);
    if (getUsedStorageSlots(nextInventory) < maxCap) {
      nextInventory.push(item);
      nextMeta = recordDiscovery(nextMeta, item);
    } else {
      // Auto-liquidate at 75% if vault full
      const fallbackCash = Math.round(item.actualValue * 0.75);
      nextCoins += fallbackCash;
      resultNote = `${choice.resultText} (Vault full—immediately brokered for +${fallbackCash} coins!)`;
    }
  }

  if (choice.removeRandomCurse) {
    const cursedIdx = nextInventory.findIndex((i) => Boolean(i.curseId));
    if (cursedIdx >= 0) {
      const removedName = CURSE_BY_ID[nextInventory[cursedIdx].curseId!]?.name ?? 'Curse';
      nextInventory[cursedIdx] = { ...nextInventory[cursedIdx], curseId: null, curseRevealed: false };
      resultNote = `${choice.resultText} Cleansed: ${removedName}.`;
    } else {
      resultNote = `${choice.resultText} (Your vault was already curse-free!)`;
    }
  }

  if (choice.addRandomCurse && nextInventory.length > 0) {
    const cleanIdx = nextInventory.findIndex((i) => !i.curseId);
    const targetIdx = cleanIdx >= 0 ? cleanIdx : 0;
    const cPick = randChoice(rng, CURSES);
    rng = cPick.nextState;
    nextInventory[targetIdx] = {
      ...nextInventory[targetIdx],
      curseId: cPick.value.id,
      curseRevealed: true,
    };
    nextMeta = recordDiscovery(nextMeta, nextInventory[targetIdx]);
  }

  if (choice.duplicateRandomItem && nextInventory.length > 0) {
    const pick = randChoice(rng, nextInventory);
    rng = pick.nextState;
    if (getUsedStorageSlots(nextInventory) < getMaxCapacity(state)) {
      const twin: OwnedItem = {
        ...pick.value,
        instanceId: `${pick.value.instanceId}_twin_${state.day}`,
      };
      nextInventory.push(twin);
    }
  }

  if (choice.loseRandomItem && nextInventory.length > 0) {
    const pickIdx = Math.floor(nextRand(rng).value * nextInventory.length);
    nextInventory.splice(pickIdx, 1);
  }

  const nextState: GameState = {
    ...state,
    coins: nextCoins,
    reputation: nextRep,
    rentDue: nextRent,
    market: nextMarket,
    inventory: nextInventory,
    rngState: rng,
    activeEvent: {
      ...state.activeEvent,
      resolvedText: resultNote,
    },
    dailyLog: {
      ...state.dailyLog,
      revenue: state.dailyLog.revenue + Math.max(0, choice.coinDelta ?? 0),
      expenses: state.dailyLog.expenses + Math.max(0, -(choice.coinDelta ?? 0)),
      netProfit: state.dailyLog.netProfit + (choice.coinDelta ?? 0),
      reputationDelta: state.dailyLog.reputationDelta + (choice.reputationDelta ?? 0),
      eventsOccurred: [...state.dailyLog.eventsOccurred, state.activeEvent.title],
    },
  };

  return {
    state: nextState,
    meta: nextMeta,
    sound: choice.addRandomCurse ? 'curse' : 'coin',
  };
}

export function dismissEventAndGoToSummary(state: GameState, meta: MetaProgress): ActionOutcome {
  return enterNightSettlement({ ...state, activeEvent: null }, meta);
}

export function enterNightSettlement(state: GameState, meta: MetaProgress): ActionOutcome {
  const curseLv = state.upgrades['upg_curse_ward'] ?? 0;
  const curseSummary = summarizeActiveCurses(state.inventory, curseLv);

  // Loan interest (12% per night on existing debt)
  const debtInterest = state.debt > 0 ? Math.round(state.debt * 0.12) : 0;
  const nextDebt = state.debt + debtInterest;

  // Apply nightly curse drain & reputation drain
  const curseCoinCost = curseSummary.dailyCoinLoss;
  const nextCoins = state.coins - curseCoinCost;
  const nextRep = Math.max(0, Math.min(100, state.reputation - curseSummary.reputationDrain));

  const nextLog: DailyLog = {
    ...state.dailyLog,
    curseCost: curseCoinCost,
    cursesTriggered: curseSummary.activeCurseNames,
    netProfit: state.dailyLog.netProfit - curseCoinCost,
    reputationDelta: state.dailyLog.reputationDelta - curseSummary.reputationDrain,
  };

  return {
    state: {
      ...state,
      stage: 'night',
      screen: 'daily_summary',
      coins: nextCoins,
      debt: nextDebt,
      reputation: nextRep,
      dailyLog: nextLog,
    },
    meta,
    sound: 'summary',
  };
}

export function payRentAndAdvanceDay(state: GameState, meta: MetaProgress): ActionOutcome {
  const rent = state.rentDue;
  if (state.coins < rent) {
    return {
      state: {
        ...state,
        runActive: false,
        screen: 'gameover',
        gameOverReason: `Failed to pay Day ${state.day} rent of ${rent} Soul Coins (had ${state.coins}). The Demon Landlord repossessed your brass scales.`,
      },
      meta,
      sound: 'defeat',
    };
  }

  if (state.reputation <= 0) {
    return {
      state: {
        ...state,
        runActive: false,
        screen: 'gameover',
        gameOverReason: 'Reputation fell to 0. Even the ghosts refuse to cross your threshold.',
      },
      meta,
      sound: 'defeat',
    };
  }

  if (state.debt > state.debtLimit) {
    return {
      state: {
        ...state,
        runActive: false,
        screen: 'gameover',
        gameOverReason: `Debt (${state.debt} Soul Coins) exceeded Demon Bank’s limit of ${state.debtLimit}.`,
      },
      meta,
      sound: 'defeat',
    };
  }

  const coinsAfterRent = state.coins - rent;
  const finalizedLog: DailyLog = {
    ...state.dailyLog,
    rentPaid: rent,
    netProfit: state.dailyLog.netProfit - rent,
  };

  // Evaluate contracts on Day 7 completion
  const contractEval = updateContractsProgress({ ...state, coins: coinsAfterRent });
  const finalCoins = coinsAfterRent + contractEval.bonusCoins;
  const finalRep = Math.min(100, state.reputation + contractEval.bonusRep);
  const completedCount = state.completedContractsCount + contractEval.newlyCompleted;

  // Check Day 7 Victory!
  if (state.day >= state.maxDays) {
    const winStateBase: GameState = {
      ...state,
      coins: finalCoins,
      reputation: finalRep,
      activeContracts: contractEval.contracts,
      completedContractsCount: completedCount,
      historyLogs: [...state.historyLogs, finalizedLog],
    };
    const endingId = evaluateEnding(winStateBase);
    const endingDef = ENDINGS[endingId];

    const netWorth =
      finalCoins - state.debt + state.inventory.reduce((acc, i) => acc + i.actualValue, 0);

    const unlockedEndings = meta.unlockedEndingIds.includes(endingId)
      ? meta.unlockedEndingIds
      : [...meta.unlockedEndingIds, endingId];

    const dailyDates =
      state.isDailyChallenge && !meta.dailyChallengeCompletedDates.includes(state.dailySeedStr)
        ? [...meta.dailyChallengeCompletedDates, state.dailySeedStr]
        : meta.dailyChallengeCompletedDates;

    const nextMeta: MetaProgress = {
      ...meta,
      victories: meta.victories + 1,
      soulMarks: meta.soulMarks + endingDef.soulMarksReward + (state.playstyle === 'collector' ? 15 : 0),
      unlockedEndingIds: unlockedEndings,
      bestNetWorth: Math.max(meta.bestNetWorth, netWorth),
      dailyChallengeCompletedDates: dailyDates,
    };

    return {
      state: {
        ...winStateBase,
        runActive: false,
        endingId,
        screen: 'victory',
      },
      meta: nextMeta,
      sound: 'victory',
    };
  }

  // Advance to Next Day (Morning)
  const nextDay = state.day + 1;
  const mktAdvance = advanceMarketDay(state.market, nextDay, state.rngState);
  let rng = mktAdvance.nextState;

  const curseLv = state.upgrades['upg_curse_ward'] ?? 0;
  const curseSummary = summarizeActiveCurses(state.inventory, curseLv);
  const nextShopLevel = getShopLevelFromState({ ...state, day: nextDay });

  const custGen = generateDailyCustomerQueue(
    nextDay,
    state.upgrades['upg_marketing_neon'] ?? 0,
    state.upgrades['upg_negotiation_charisma'] ?? 0,
    state.playstyle,
    mktAdvance.market,
    curseSummary.patiencePenalty,
    rng
  );
  rng = custGen.nextState;

  const bmGen = generateBlackMarketOffers(nextDay, nextShopLevel, rng);
  rng = bmGen.nextState;

  return {
    state: {
      ...state,
      day: nextDay,
      stage: 'morning',
      screen: 'pawnshop',
      shopLevel: nextShopLevel,
      coins: finalCoins,
      reputation: finalRep,
      rentDue: computeDailyRent(nextDay),
      market: mktAdvance.market,
      customerQueue: custGen.customers,
      currentCustomerIndex: 0,
      blackMarketOffers: bmGen.offers,
      activeContracts: contractEval.contracts,
      completedContractsCount: completedCount,
      historyLogs: [...state.historyLogs, finalizedLog],
      dailyLog: emptyDailyLog(nextDay),
      streamerBanner: null,
      rngState: rng,
    },
    meta,
    sound: 'coin',
  };
}

export function sellInventoryItem(
  state: GameState,
  meta: MetaProgress,
  instanceId: string
): ActionOutcome {
  const idx = state.inventory.findIndex((i) => i.instanceId === instanceId);
  if (idx < 0) return { state, meta, sound: 'fail', toast: 'Item not found in vault.' };

  const item = state.inventory[idx];
  const curseLv = state.upgrades['upg_curse_ward'] ?? 0;
  const curseSummary = summarizeActiveCurses(state.inventory, curseLv);
  const catPenalty = curseSummary.marketPenalties[item.category] ?? 0;
  const salePrice = getSellPrice(state, item, catPenalty + (curseSummary.sellBonusPct ? -curseSummary.sellBonusPct : 0));

  const nextInventory = state.inventory.filter((i) => i.instanceId !== instanceId);
  const nextTotalSold = state.totalItemsSold + 1;
  const nextCoins = state.coins + salePrice;

  const contractCheck = updateContractsProgress({
    ...state,
    coins: nextCoins,
    totalItemsSold: nextTotalSold,
  });

  const profit = item.purchasePrice > 0 ? salePrice - item.purchasePrice : salePrice;
  const nextState: GameState = {
    ...state,
    coins: nextCoins + contractCheck.bonusCoins,
    reputation: Math.min(100, state.reputation + contractCheck.bonusRep),
    inventory: nextInventory,
    totalItemsSold: nextTotalSold,
    activeContracts: contractCheck.contracts,
    completedContractsCount: state.completedContractsCount + contractCheck.newlyCompleted,
    fusionSlotAId: state.fusionSlotAId === instanceId ? null : state.fusionSlotAId,
    fusionSlotBId: state.fusionSlotBId === instanceId ? null : state.fusionSlotBId,
    dailyLog: {
      ...state.dailyLog,
      revenue: state.dailyLog.revenue + salePrice + contractCheck.bonusCoins,
      netProfit: state.dailyLog.netProfit + salePrice + contractCheck.bonusCoins,
      itemsSold: state.dailyLog.itemsSold + 1,
    },
    transactions: [
      {
        id: `sell_${Date.now()}_${item.instanceId}`,
        day: state.day,
        type: 'sell',
        itemName: item.name,
        price: salePrice,
        actualValue: item.actualValue,
        profitOrDelta: profit,
        curseName: item.curseId ? CURSE_BY_ID[item.curseId]?.name ?? null : null,
        label: 'Sold to Hell Market',
      },
      ...state.transactions.slice(0, 29),
    ],
  };

  return {
    state: nextState,
    meta: recordDiscovery(meta, item),
    sound: 'coin',
  };
}

export function performItemFusion(
  state: GameState,
  meta: MetaProgress,
  slotAId: string,
  slotBId: string
): ActionOutcome {
  if (slotAId === slotBId) {
    return { state, meta, sound: 'fail', toast: 'Select two distinct items to fuse.' };
  }
  const itemA = state.inventory.find((i) => i.instanceId === slotAId);
  const itemB = state.inventory.find((i) => i.instanceId === slotBId);
  if (!itemA || !itemB) {
    return { state, meta, sound: 'fail', toast: 'Both selected items must be in your vault.' };
  }

  const cost = getFusionServiceCost(state.playstyle, itemA, itemB);
  if (state.coins < cost) {
    return { state, meta, sound: 'fail', toast: `Need ${cost} Soul Coins for fusion catalyst.` };
  }

  const fusionLv = state.upgrades['upg_fusion_cauldron'] ?? 0;
  const curseLv = state.upgrades['upg_curse_ward'] ?? 0;
  const curseSummary = summarizeActiveCurses(state.inventory, curseLv);

  const result = executeFusion(
    itemA,
    itemB,
    state.day,
    fusionLv,
    state.playstyle,
    curseSummary.fusionFailureBonus,
    state.rngState
  );

  // Consume BOTH ingredients strictly so no duplication is ever possible
  const remaining = state.inventory.filter(
    (i) => i.instanceId !== slotAId && i.instanceId !== slotBId
  );
  const nextInventory = [...remaining, result.resultItem];
  const nextTotalFused = state.totalItemsFused + 1;
  const nextCoins = state.coins - cost;

  const contractCheck = updateContractsProgress({
    ...state,
    coins: nextCoins,
    totalItemsFused: nextTotalFused,
  });

  const nextMeta = recordDiscovery(meta, result.resultItem, undefined, result.recipeId);

  const nextState: GameState = {
    ...state,
    coins: nextCoins + contractCheck.bonusCoins,
    reputation: Math.min(100, state.reputation + (result.success ? 2 : 0) + contractCheck.bonusRep),
    inventory: nextInventory,
    rngState: result.nextState,
    totalItemsFused: nextTotalFused,
    activeContracts: contractCheck.contracts,
    completedContractsCount: state.completedContractsCount + contractCheck.newlyCompleted,
    fusionSlotAId: null,
    fusionSlotBId: null,
    lastFusionOutcome: {
      success: result.success,
      mutated: result.mutated,
      item: result.resultItem,
      message: result.message,
    },
    streamerBanner: result.mutated
      ? {
          id: `mut_${result.resultItem.instanceId}`,
          title: 'ALCHEMICAL MUTATION SURGE!',
          subtitle: `${result.resultItem.name} forged in the Defect Lab!`,
          tone: 'cursed',
        }
      : state.streamerBanner,
    dailyLog: {
      ...state.dailyLog,
      expenses: state.dailyLog.expenses + cost,
      netProfit: state.dailyLog.netProfit - cost + contractCheck.bonusCoins,
      itemsFused: state.dailyLog.itemsFused + 1,
    },
  };

  return {
    state: nextState,
    meta: nextMeta,
    sound: result.success ? 'fusion' : 'fail',
  };
}

export function buyUpgrade(state: GameState, meta: MetaProgress, upgradeId: string): ActionOutcome {
  const def = UPGRADES.find((u) => u.id === upgradeId);
  if (!def) return { state, meta };
  const currentLv = state.upgrades[upgradeId] ?? 0;
  if (currentLv >= def.maxLevel) {
    return { state, meta, sound: 'fail', toast: 'Upgrade already at max level.' };
  }
  const cost = def.baseCost + currentLv * def.costStep;
  if (state.coins < cost) {
    return { state, meta, sound: 'fail', toast: `Need ${cost} Soul Coins.` };
  }

  const nextUpgrades = {
    ...state.upgrades,
    [upgradeId]: currentLv + 1,
  };
  const nextState: GameState = {
    ...state,
    coins: state.coins - cost,
    upgrades: nextUpgrades,
    dailyLog: {
      ...state.dailyLog,
      expenses: state.dailyLog.expenses + cost,
      netProfit: state.dailyLog.netProfit - cost,
    },
  };
  nextState.shopLevel = getShopLevelFromState(nextState);

  return {
    state: nextState,
    meta,
    sound: 'coin',
  };
}

export function buyBlackMarketOffer(state: GameState, meta: MetaProgress, offerId: string): ActionOutcome {
  const offer = state.blackMarketOffers.find((o) => o.offerId === offerId);
  if (!offer || offer.sold) return { state, meta };
  if (state.coins < offer.price) {
    return { state, meta, sound: 'fail', toast: 'Insufficient Soul Coins.' };
  }
  const extraSlots = offer.item.curseId
    ? CURSE_BY_ID[offer.item.curseId]?.effect.extraStorageSlots ?? 0
    : 0;
  if (getUsedStorageSlots(state.inventory) + 1 + extraSlots > getMaxCapacity(state)) {
    return { state, meta, sound: 'fail', toast: 'Vault full! Free space or upgrade Storage.' };
  }

  const boughtItem: OwnedItem = {
    ...offer.item,
    purchasePrice: offer.price,
    curseRevealed: Boolean(offer.item.curseId),
  };

  return {
    state: {
      ...state,
      coins: state.coins - offer.price,
      inventory: [...state.inventory, boughtItem],
      blackMarketOffers: state.blackMarketOffers.map((o) =>
        o.offerId === offerId ? { ...o, sold: true } : o
      ),
      dailyLog: {
        ...state.dailyLog,
        expenses: state.dailyLog.expenses + offer.price,
        netProfit: state.dailyLog.netProfit - offer.price,
        itemsAcquired: state.dailyLog.itemsAcquired + 1,
      },
    },
    meta: recordDiscovery(meta, boughtItem),
    sound: boughtItem.curseId ? 'curse' : 'deal',
  };
}

export function takeDemonBankLoan(state: GameState, meta: MetaProgress, amount: number): ActionOutcome {
  if (amount <= 0) return { state, meta };
  if (state.debt + amount > state.debtLimit) {
    return { state, meta, sound: 'fail', toast: `Cannot exceed Demon Bank debt cap of ${state.debtLimit} coins.` };
  }
  const nextCoins = state.coins + amount;
  const contractCheck = updateContractsProgress({ ...state, coins: nextCoins });
  return {
    state: {
      ...state,
      coins: nextCoins + contractCheck.bonusCoins,
      debt: state.debt + amount,
      activeContracts: contractCheck.contracts,
      completedContractsCount: state.completedContractsCount + contractCheck.newlyCompleted,
    },
    meta,
    sound: 'coin',
  };
}

export function repayDemonBankLoan(state: GameState, meta: MetaProgress, amount: number): ActionOutcome {
  const pay = Math.min(amount, state.debt, state.coins);
  if (pay <= 0) return { state, meta, sound: 'fail' };
  return {
    state: {
      ...state,
      coins: state.coins - pay,
      debt: state.debt - pay,
    },
    meta,
    sound: 'coin',
  };
}

export function cleanseItemCurseAtBank(state: GameState, meta: MetaProgress, instanceId: string): ActionOutcome {
  const idx = state.inventory.findIndex((i) => i.instanceId === instanceId);
  if (idx < 0 || !state.inventory[idx].curseId) return { state, meta };
  const fee = 90;
  if (state.coins < fee) {
    return { state, meta, sound: 'fail', toast: `Curse purification costs ${fee} Soul Coins.` };
  }
  const nextInv = [...state.inventory];
  nextInv[idx] = { ...nextInv[idx], curseId: null, curseRevealed: false };
  return {
    state: {
      ...state,
      coins: state.coins - fee,
      inventory: nextInv,
      dailyLog: {
        ...state.dailyLog,
        expenses: state.dailyLog.expenses + fee,
        netProfit: state.dailyLog.netProfit - fee,
      },
    },
    meta,
    sound: 'appraise',
  };
}
