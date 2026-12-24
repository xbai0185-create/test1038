import { ActiveCustomer, PlaystyleId } from '../types/game';
import { PLAYSTYLES } from '../data/upgrades';
import { nextRand } from './rng';

export interface CounterofferOutcome {
  accepted: boolean;
  walkedOut: boolean;
  newAskingPrice: number;
  patienceLost: number;
  dialogue: string;
  revealedHint?: string;
  nextState: number;
}

export function evaluateCounteroffer(
  customer: ActiveCustomer,
  offerPrice: number,
  reputation: number,
  negotiationLevel: number,
  playstyle: PlaystyleId,
  rngState: number
): CounterofferOutcome {
  let state = rngState;
  const ps = PLAYSTYLES[playstyle];
  const repBonusPct = (reputation - 50) * 0.0015; // +/- 7.5%
  const upgradeSlackPct = negotiationLevel * 0.035 + ps.negotiationBonus * 0.025;

  // Effective minimum the customer is willing to accept
  const effectiveMin = Math.max(
    10,
    Math.round(customer.minAcceptablePrice * (1 - repBonusPct - upgradeSlackPct))
  );

  // Check if offer is insulting (too far below minAcceptablePrice)
  const insultRatio = customer.personality === 'Arrogant' ? 0.78 : customer.personality === 'Greedy' ? 0.65 : 0.52;
  const isInsulting = offerPrice < effectiveMin * insultRatio;

  if (offerPrice >= effectiveMin) {
    // Immediate accept or slight chance stubborn/greedy pushes 1 step if first attempt and well below asking
    const roll = nextRand(state);
    state = roll.nextState;
    if (
      customer.personality === 'Greedy' &&
      customer.negotiationAttempts === 0 &&
      offerPrice < customer.askingPrice * 0.78 &&
      roll.value < 0.35
    ) {
      const counter = Math.max(offerPrice + 5, Math.round((customer.askingPrice + offerPrice) / 2));
      return {
        accepted: false,
        walkedOut: false,
        newAskingPrice: counter,
        patienceLost: 1,
        dialogue: `"Come on, meet me halfway at ${counter} Soul Coins and we shake on it."`,
        nextState: state,
      };
    }

    return {
      accepted: true,
      walkedOut: false,
      newAskingPrice: offerPrice,
      patienceLost: 0,
      dialogue: customer.dialogue,
      nextState: state,
    };
  }

  // Offer is below effectiveMin
  const patienceCost = isInsulting ? 2 : 1;
  const remainingPatience = customer.patience - patienceCost;

  if (remainingPatience <= 0) {
    return {
      accepted: false,
      walkedOut: true,
      newAskingPrice: customer.askingPrice,
      patienceLost: patienceCost,
      dialogue:
        isInsulting && customer.personality === 'Arrogant'
          ? 'Insulting! Keep your dusty coins—I am taking my business elsewhere!'
          : 'Enough haggling. I am done here.',
      nextState: state,
    };
  }

  // Customer counters by stepping closer to effectiveMin
  const concedeRate =
    customer.personality === 'Desperate' || customer.personality === 'Naive'
      ? 0.65
      : customer.personality === 'Stubborn' || customer.personality === 'Arrogant'
      ? 0.25
      : 0.45;

  const stepped = Math.max(
    effectiveMin,
    Math.round(customer.askingPrice - (customer.askingPrice - effectiveMin) * concedeRate)
  );
  const newAsking = Math.min(customer.askingPrice, stepped);

  const hintRoll = nextRand(state);
  state = hintRoll.nextState;
  const revealsHint = hintRoll.value < 0.4 && customer.offeredItem.curseId && !customer.offeredItem.curseRevealed;

  return {
    accepted: false,
    walkedOut: false,
    newAskingPrice: newAsking,
    patienceLost: patienceCost,
    dialogue: isInsulting
      ? `Watch yourself—${offerPrice} is way too low. Best I can move to right now is ${newAsking} coins.`
      : `Hmm, ${offerPrice} won’t cover my underworld bills. How about ${newAsking} Soul Coins?`,
    revealedHint: revealsHint ? 'They nervously adjust the wrapping—something cursed twitches inside.' : undefined,
    nextState: state,
  };
}

export function applyNegotiationAbility(
  customer: ActiveCustomer,
  ability: 'empathy' | 'pressure' | 'loophole',
  rngState: number
): {
  newAskingPrice: number;
  newMinPrice: number;
  patienceDelta: number;
  curseRevealed: boolean;
  dialogue: string;
  nextState: number;
} {
  const step = nextRand(rngState);
  if (ability === 'empathy') {
    const drop = Math.round(customer.askingPrice * 0.14);
    const minDrop = Math.round(customer.minAcceptablePrice * 0.12);
    return {
      newAskingPrice: Math.max(15, customer.askingPrice - drop),
      newMinPrice: Math.max(12, customer.minAcceptablePrice - minDrop),
      patienceDelta: 1,
      curseRevealed: customer.personality === 'Shy' || customer.personality === 'Naive',
      dialogue:
        'You pour them warm brimstone tea and listen patiently. They soften their stance and lower their price!',
      nextState: step.nextState,
    };
  }

  if (ability === 'pressure') {
    const works = customer.personality !== 'Arrogant' && (step.value < 0.72 || customer.personality === 'Desperate');
    if (works) {
      const drop = Math.round(customer.askingPrice * 0.22);
      const minDrop = Math.round(customer.minAcceptablePrice * 0.18);
      return {
        newAskingPrice: Math.max(15, customer.askingPrice - drop),
        newMinPrice: Math.max(12, customer.minAcceptablePrice - minDrop),
        patienceDelta: -1,
        curseRevealed: false,
        dialogue: 'You tap the Hell Ledger sternly. They flinch and slash their asking price!',
        nextState: step.nextState,
      };
    }
    return {
      newAskingPrice: customer.askingPrice,
      newMinPrice: customer.minAcceptablePrice,
      patienceDelta: -1,
      curseRevealed: false,
      dialogue: 'They glare right back through your intimidation attempt—patience wears thin!',
      nextState: step.nextState,
    };
  }

  // Contract loophole
  const reveal = Boolean(customer.offeredItem.curseId);
  const drop = Math.round(customer.askingPrice * 0.15);
  return {
    newAskingPrice: Math.max(15, customer.askingPrice - drop),
    newMinPrice: Math.max(12, customer.minAcceptablePrice - Math.round(customer.minAcceptablePrice * 0.1)),
    patienceDelta: 0,
    curseRevealed: reveal,
    dialogue: reveal
      ? 'You cite Clause 13-B of the Abyssal Pawn Code—forcing them to reveal a hidden curse and cut the price!'
      : 'You cite Clause 13-B of the Abyssal Pawn Code, trimming 15% off their demand.',
    nextState: step.nextState,
  };
}
