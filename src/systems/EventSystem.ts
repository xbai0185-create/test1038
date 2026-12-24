import { RANDOM_EVENTS } from '../data/events';
import { ActiveRandomEvent, RandomEventDef } from '../types/game';
import { nextRand, randChoice } from './rng';

export function rollDailyRandomEvent(
  badEventChanceBonus: number,
  rngState: number
): { event: ActiveRandomEvent | null; nextState: number } {
  let state = rngState;
  const triggerRoll = nextRand(state);
  state = triggerRoll.nextState;

  // High chance (72% + curse bonus) so players experience rich random events regularly
  const threshold = Math.min(0.95, 0.72 + badEventChanceBonus / 100);
  if (triggerRoll.value > threshold) {
    return { event: null, nextState: state };
  }

  // Slightly weight towards negative/cursed events if badEventChanceBonus > 0
  let pool: RandomEventDef[] = RANDOM_EVENTS;
  if (badEventChanceBonus >= 15) {
    const weighted = RANDOM_EVENTS.filter((e) => e.category === 'Curse' || e.category === 'Financial' || e.rarity === 'streamer');
    const rW = nextRand(state);
    state = rW.nextState;
    if (rW.value < 0.5 && weighted.length > 0) {
      pool = weighted;
    }
  }

  const pick = randChoice(state, pool);
  state = pick.nextState;
  const def = pick.value;

  return {
    event: {
      eventId: def.id,
      title: def.title,
      category: def.category,
      rarity: def.rarity,
      description: def.description,
      choices: def.choices,
      resolvedText: null,
    },
    nextState: state,
  };
}
