import { CustomerIdentity, CustomerPersonality } from '../types/game';

export type CustomerMood = 'neutral' | 'speaking' | 'nervous' | 'angry' | 'happy' | 'departed';

export interface VoiceProfile {
  baseFreq: number;
  freqRange: number;
  waveform: OscillatorType;
  filterFreq: number;
  filterQ: number;
  duration: number;
  vibratoHz: number;
  gain: number;
  stepChars: number;
}

const IDENTITY_BASE_VOICE: Record<CustomerIdentity, VoiceProfile> = {
  Human: {
    baseFreq: 210,
    freqRange: 55,
    waveform: 'triangle',
    filterFreq: 1200,
    filterQ: 1.4,
    duration: 0.055,
    vibratoHz: 4,
    gain: 0.11,
    stepChars: 2,
  },
  'Demon employee': {
    baseFreq: 118,
    freqRange: 32,
    waveform: 'sawtooth',
    filterFreq: 680,
    filterQ: 2.2,
    duration: 0.065,
    vibratoHz: 3,
    gain: 0.085,
    stepChars: 2,
  },
  'Hell noble': {
    baseFreq: 255,
    freqRange: 70,
    waveform: 'sawtooth',
    filterFreq: 1600,
    filterQ: 2.8,
    duration: 0.052,
    vibratoHz: 6,
    gain: 0.075,
    stepChars: 2,
  },
  'Fallen angel': {
    baseFreq: 370,
    freqRange: 85,
    waveform: 'sine',
    filterFreq: 2200,
    filterQ: 1.2,
    duration: 0.078,
    vibratoHz: 7,
    gain: 0.11,
    stepChars: 3,
  },
  'Failed businessman': {
    baseFreq: 185,
    freqRange: 65,
    waveform: 'square',
    filterFreq: 1050,
    filterQ: 1.8,
    duration: 0.045,
    vibratoHz: 8,
    gain: 0.06,
    stepChars: 2,
  },
  Collector: {
    baseFreq: 158,
    freqRange: 40,
    waveform: 'triangle',
    filterFreq: 980,
    filterQ: 2.5,
    duration: 0.05,
    vibratoHz: 2,
    gain: 0.1,
    stepChars: 2,
  },
  Merchant: {
    baseFreq: 175,
    freqRange: 48,
    waveform: 'triangle',
    filterFreq: 1350,
    filterQ: 1.6,
    duration: 0.058,
    vibratoHz: 4.5,
    gain: 0.1,
    stepChars: 2,
  },
  Ghost: {
    baseFreq: 440,
    freqRange: 110,
    waveform: 'sine',
    filterFreq: 1850,
    filterQ: 3.4,
    duration: 0.09,
    vibratoHz: 9,
    gain: 0.1,
    stepChars: 3,
  },
  'Cursed traveler': {
    baseFreq: 142,
    freqRange: 45,
    waveform: 'sawtooth',
    filterFreq: 820,
    filterQ: 3.0,
    duration: 0.068,
    vibratoHz: 6.5,
    gain: 0.075,
    stepChars: 2,
  },
  'Unknown entity': {
    baseFreq: 310,
    freqRange: 150,
    waveform: 'sine',
    filterFreq: 2400,
    filterQ: 4.0,
    duration: 0.075,
    vibratoHz: 12,
    gain: 0.095,
    stepChars: 2,
  },
};

export function getCustomerVoiceProfile(
  identity: CustomerIdentity,
  personality: CustomerPersonality,
  mood: CustomerMood = 'neutral'
): VoiceProfile {
  const base = IDENTITY_BASE_VOICE[identity] ?? IDENTITY_BASE_VOICE.Human;
  let { baseFreq, freqRange, duration, vibratoHz, gain, filterFreq } = base;

  // Personality inflection
  switch (personality) {
    case 'Shy':
    case 'Naive':
      baseFreq *= 1.12;
      gain *= 0.85;
      break;
    case 'Arrogant':
    case 'Manipulative':
      baseFreq *= 0.94;
      duration *= 1.08;
      break;
    case 'Impulsive':
    case 'Desperate':
      freqRange *= 1.25;
      duration *= 0.85;
      vibratoHz += 2;
      break;
    case 'Mysterious':
      vibratoHz += 3;
      filterFreq *= 1.1;
      break;
    default:
      break;
  }

  // Live emotional mood shifts
  if (mood === 'angry' || mood === 'departed') {
    baseFreq *= 0.84;
    freqRange *= 1.3;
    filterFreq *= 1.2;
    duration *= 0.9;
  } else if (mood === 'nervous') {
    baseFreq *= 1.08;
    vibratoHz += 4;
    freqRange *= 1.2;
  } else if (mood === 'happy') {
    baseFreq *= 1.14;
    freqRange *= 1.15;
    duration *= 1.05;
  }

  return {
    ...base,
    baseFreq: Math.round(baseFreq),
    freqRange: Math.round(freqRange),
    filterFreq: Math.round(filterFreq),
    duration: Number(duration.toFixed(3)),
    vibratoHz: Number(vibratoHz.toFixed(1)),
    gain: Number(gain.toFixed(3)),
  };
}

export function deriveCustomerMood(params: {
  status: 'active' | 'accepted' | 'rejected' | 'walked_out';
  patience: number;
  patienceMax: number;
  isSpeaking: boolean;
  hasCurseHint: boolean;
}): CustomerMood {
  if (params.status === 'accepted') return 'happy';
  if (params.status === 'walked_out') return 'angry';
  if (params.status === 'rejected') return 'departed';
  if (params.patience <= 1) return 'angry';
  if (params.hasCurseHint) return 'nervous';
  if (params.isSpeaking) return 'speaking';
  return 'neutral';
}
