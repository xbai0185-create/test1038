import test from 'node:test';
import assert from 'node:assert/strict';
import { CustomerIdentity } from '../types/game';
import { deriveCustomerMood, getCustomerVoiceProfile } from './VoiceProfile';

const ALL_IDENTITIES: CustomerIdentity[] = [
  'Human',
  'Demon employee',
  'Hell noble',
  'Fallen angel',
  'Failed businessman',
  'Collector',
  'Merchant',
  'Ghost',
  'Cursed traveler',
  'Unknown entity',
];

test('every customer identity produces a valid distinct voice profile', () => {
  const seenBaseFreqs = new Set<number>();
  for (const id of ALL_IDENTITIES) {
    const profile = getCustomerVoiceProfile(id, 'Greedy', 'neutral');
    assert.ok(profile.baseFreq >= 80 && profile.baseFreq <= 600);
    assert.ok(profile.duration > 0.02 && profile.duration < 0.2);
    assert.ok(profile.gain > 0 && profile.gain <= 0.2);
    seenBaseFreqs.add(profile.baseFreq);
  }
  assert.ok(seenBaseFreqs.size >= 8, 'identities should have varied voice pitches');
});

test('mood modifiers alter voice pitch and expression', () => {
  const neutral = getCustomerVoiceProfile('Human', 'Greedy', 'neutral');
  const angry = getCustomerVoiceProfile('Human', 'Greedy', 'angry');
  const happy = getCustomerVoiceProfile('Human', 'Greedy', 'happy');

  assert.ok(angry.baseFreq < neutral.baseFreq, 'angry mood lowers pitch');
  assert.ok(happy.baseFreq > neutral.baseFreq, 'happy mood raises pitch');
});

test('deriveCustomerMood maps active, low patience, curse hint, and finished states accurately', () => {
  assert.equal(
    deriveCustomerMood({
      status: 'accepted',
      patience: 2,
      patienceMax: 4,
      isSpeaking: false,
      hasCurseHint: false,
    }),
    'happy'
  );
  assert.equal(
    deriveCustomerMood({
      status: 'active',
      patience: 1,
      patienceMax: 4,
      isSpeaking: true,
      hasCurseHint: true,
    }),
    'angry'
  );
  assert.equal(
    deriveCustomerMood({
      status: 'active',
      patience: 3,
      patienceMax: 4,
      isSpeaking: false,
      hasCurseHint: true,
    }),
    'nervous'
  );
  assert.equal(
    deriveCustomerMood({
      status: 'active',
      patience: 3,
      patienceMax: 4,
      isSpeaking: true,
      hasCurseHint: false,
    }),
    'speaking'
  );
});
