import test from 'node:test';
import assert from 'node:assert/strict';
import { COLLATERAL_BY_ID, PAWNABLE_COLLATERALS } from '../data/collaterals';
import { CURSES } from '../data/curses';
import { CUSTOMERS } from '../data/customers';
import { RANDOM_EVENTS } from '../data/events';
import { FUSION_RECIPES } from '../data/fusions';
import { DEFAULT_META } from './SaveSystem';
import {
  acceptCustomerDeal,
  buyUpgrade,
  openPawnshopForBusiness,
  payRentAndAdvanceDay,
  performItemFusion,
  rejectCustomerDeal,
  sellInventoryItem,
  startNewRun,
  submitCounteroffer,
  takeDemonBankLoan,
  repayDemonBankLoan,
} from './GameManager';
import { instantiateCollateral } from './CollateralSystem';
import { advanceMarketDay, createInitialMarket } from './MarketSystem';

test('content libraries satisfy prompt minimums', () => {
  assert.ok(PAWNABLE_COLLATERALS.length >= 100, `Expected >=100 pawnable collaterals, got ${PAWNABLE_COLLATERALS.length}`);
  assert.ok(CURSES.length >= 40, `Expected >=40 curses, got ${CURSES.length}`);
  assert.ok(CUSTOMERS.length >= 30, `Expected >=30 customers, got ${CUSTOMERS.length}`);
  assert.ok(FUSION_RECIPES.length >= 30, `Expected >=30 fusion recipes, got ${FUSION_RECIPES.length}`);
  assert.ok(RANDOM_EVENTS.length >= 50, `Expected >=50 events, got ${RANDOM_EVENTS.length}`);
});

test('daily challenge seed produces identical deterministic market and customer queue', () => {
  const runA = startNewRun('merchant', true, DEFAULT_META, { autoOpenShop: true, seedOverride: 987654 });
  const runB = startNewRun('merchant', true, DEFAULT_META, { autoOpenShop: true, seedOverride: 987654 });

  assert.deepEqual(runA.state.market.categories, runB.state.market.categories);
  assert.equal(runA.state.customerQueue[0].name, runB.state.customerQueue[0].name);
  assert.equal(runA.state.customerQueue[0].offeredItem.name, runB.state.customerQueue[0].offeredItem.name);
  assert.equal(runA.state.customerQueue[0].askingPrice, runB.state.customerQueue[0].askingPrice);
});

test('negotiation, accepting deal, and selling item update coins and inventory accurately', () => {
  const start = startNewRun('merchant', false, DEFAULT_META, { autoOpenShop: true, seedOverride: 4242 });
  let state = start.state;
  let meta = start.meta;
  const startingCoins = state.coins;
  const cust = state.customerQueue[0];

  // Offer right at minAcceptablePrice + 5 to ensure acceptance
  const offer = Math.min(cust.askingPrice, cust.minAcceptablePrice + 5);
  const negRes = submitCounteroffer(state, meta, offer);
  state = negRes.state;
  meta = negRes.meta;

  assert.equal(state.inventory.length, 1);
  assert.equal(state.coins, startingCoins - offer);
  assert.equal(state.customerQueue[0].status, 'accepted');

  const boughtId = state.inventory[0].instanceId;
  const sellRes = sellInventoryItem(state, meta, boughtId);
  state = sellRes.state;
  assert.equal(state.inventory.length, 0);
  assert.ok(state.coins > startingCoins - offer);
  assert.equal(state.totalItemsSold, 1);
});

test('item fusion consumes both ingredients strictly without duplication', () => {
  const start = startNewRun('alchemist', false, DEFAULT_META, { autoOpenShop: true, seedOverride: 1111 });
  let state = start.state;
  let meta = start.meta;

  // Give Procrastination + Perfectionism explicitly to test Recipe #1
  const proc = instantiateCollateral(COLLATERAL_BY_ID['col_hab_01'], 555, 1, { noCurse: true }).item;
  const perf = instantiateCollateral(COLLATERAL_BY_ID['col_per_01'], 777, 1, { noCurse: true }).item;
  state = {
    ...state,
    coins: 600,
    inventory: [proc, perf],
    upgrades: { ...state.upgrades, upg_fusion_cauldron: 4 },
  };

  const fused = performItemFusion(state, meta, proc.instanceId, perf.instanceId);
  state = fused.state;

  // Both ingredients consumed, 1 result created
  assert.equal(state.inventory.length, 1);
  assert.ok(!state.inventory.some((i) => i.instanceId === proc.instanceId || i.instanceId === perf.instanceId));
  assert.equal(state.totalItemsFused, 1);
});

test('rent payment failure triggers Game Over and Day 7 completion triggers Victory + Ending', () => {
  const start = startNewRun('collector', false, DEFAULT_META, { autoOpenShop: false, seedOverride: 2026 });
  let state = openPawnshopForBusiness(start.state, start.meta).state;
  let meta = start.meta;

  // Test bankrupt failure when coins < rentDue
  const brokeState = { ...state, coins: 20, rentDue: 110 };
  const failOutcome = payRentAndAdvanceDay(brokeState, meta);
  assert.equal(failOutcome.state.screen, 'gameover');
  assert.equal(failOutcome.state.runActive, false);

  // Test Day 7 victory
  const day7State = {
    ...state,
    day: 7,
    coins: 1200,
    rentDue: 200,
    reputation: 75,
  };
  const winOutcome = payRentAndAdvanceDay(day7State, meta);
  assert.equal(winOutcome.state.screen, 'victory');
  assert.ok(winOutcome.state.endingId !== null);
  assert.ok(winOutcome.meta.victories === 1);
  assert.ok(winOutcome.meta.soulMarks > 0);
});

test('market fluctuates across days and Demon Bank loans + upgrades work', () => {
  const m1 = createInitialMarket(12345);
  const m2 = advanceMarketDay(m1.market, 2, m1.nextState);
  assert.equal(m2.market.day, 2);

  const start = startNewRun('merchant', false, DEFAULT_META, { autoOpenShop: true, seedOverride: 3333 });
  let state = start.state;
  let meta = start.meta;

  const loanRes = takeDemonBankLoan(state, meta, 200);
  state = loanRes.state;
  assert.equal(state.debt, 200);
  assert.equal(state.coins, 760);

  const repayRes = repayDemonBankLoan(state, meta, 100);
  state = repayRes.state;
  assert.equal(state.debt, 100);
  assert.equal(state.coins, 660);

  const upgRes = buyUpgrade(state, meta, 'upg_storage_vault');
  state = upgRes.state;
  assert.equal(state.upgrades['upg_storage_vault'], 1);
  assert.equal(state.coins, 560);

  // Reject customer cleanly advances status
  const rej = rejectCustomerDeal(state, meta);
  assert.equal(rej.state.customerQueue[0].status, 'rejected');
});

test('acceptCustomerDeal prevents exceeding vault capacity', () => {
  const start = startNewRun('collector', false, DEFAULT_META, { autoOpenShop: true, seedOverride: 7777 });
  let state = {
    ...start.state,
    baseCapacity: 0, // force 0 capacity
    coins: 1000,
  };
  const res = acceptCustomerDeal(state, start.meta);
  assert.equal(res.state.inventory.length, 0);
  assert.equal(res.sound, 'fail');
});
