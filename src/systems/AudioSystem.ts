import { CustomerIdentity, CustomerPersonality, GameSettings } from '../types/game';
import { CustomerMood, getCustomerVoiceProfile, VoiceProfile } from './VoiceProfile';

export type SoundCategory =
  | 'arrival'
  | 'click'
  | 'appraise'
  | 'deal'
  | 'fail'
  | 'fusion'
  | 'curse'
  | 'coin'
  | 'summary'
  | 'victory'
  | 'defeat';

class ProceduralAudioEngine {
  private ctx: AudioContext | null = null;
  private sfxVolume = 0.65;
  private musicVolume = 0.35;
  private ambientInterval: number | null = null;
  private lastVoiceAt = 0;

  public applySettings(settings: GameSettings): void {
    this.sfxVolume = settings.sfxVolume;
    this.musicVolume = settings.musicVolume;
  }

  public getSfxVolume(): number {
    return this.sfxVolume;
  }

  private getCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private tone(freq: number, duration: number, type: OscillatorType, gainPeak: number, delay = 0): void {
    if (this.sfxVolume <= 0.01) return;
    const ctx = this.getCtx();
    if (!ctx) return;

    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.001, gainPeak * this.sfxVolume), now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Ignore audio errors cleanly
    }
  }

  public playVoiceSyllable(profile: VoiceProfile, char?: string, delay = 0): void {
    if (this.sfxVolume <= 0.01) return;
    if (char && /[\s，。！？、,.!?…—\-:："'“”‘’()（）]/.test(char)) return;
    const nowMs = performance.now();
    if (delay === 0 && nowMs - this.lastVoiceAt < 34) return;
    if (delay === 0) this.lastVoiceAt = nowMs;

    const ctx = this.getCtx();
    if (!ctx) return;

    try {
      const now = ctx.currentTime + delay;
      const charSeed = char ? (char.charCodeAt(0) % 17) / 16 : Math.random();
      const startFreq = Math.max(65, profile.baseFreq + (charSeed - 0.45) * profile.freqRange);
      const endFreq = Math.max(60, startFreq * (0.94 + Math.random() * 0.14));

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = profile.waveform;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + profile.duration);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(profile.filterFreq, now);
      filter.Q.setValueAtTime(profile.filterQ, now);

      const peak = Math.max(0.002, profile.gain * this.sfxVolume);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + profile.duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + profile.duration + 0.02);
    } catch {
      // Ignore audio context errors
    }
  }

  public playVoicePhrase(
    identity: CustomerIdentity,
    personality: CustomerPersonality,
    mood: CustomerMood,
    text = 'hellopawn'
  ): void {
    const profile = getCustomerVoiceProfile(identity, personality, mood);
    const cleaned = text.replace(/[\s，。！？、,.!?…—\-:："'“”‘’()（）]/g, '');
    const count = Math.min(7, Math.max(3, Math.ceil(cleaned.length / 4)));
    for (let i = 0; i < count; i++) {
      const ch = cleaned[i % Math.max(1, cleaned.length)] ?? 'a';
      this.playVoiceSyllable(profile, ch, i * 0.068);
    }
  }

  public playVoiceReaction(
    identity: CustomerIdentity,
    personality: CustomerPersonality,
    reaction: 'arrive' | 'happy' | 'angry' | 'nervous'
  ): void {
    const mood: CustomerMood = reaction === 'arrive' ? 'neutral' : reaction;
    const profile = getCustomerVoiceProfile(identity, personality, mood);
    if (reaction === 'arrive') {
      this.playVoiceSyllable(profile, 'h', 0.04);
      this.playVoiceSyllable(profile, 'i', 0.12);
      this.playVoiceSyllable(profile, '!', 0.2);
    } else if (reaction === 'happy') {
      this.playVoiceSyllable({ ...profile, baseFreq: profile.baseFreq * 1.05 }, 'o', 0);
      this.playVoiceSyllable({ ...profile, baseFreq: profile.baseFreq * 1.2 }, 'k', 0.08);
    } else if (reaction === 'angry') {
      this.playVoiceSyllable({ ...profile, baseFreq: profile.baseFreq * 0.9 }, 'h', 0);
      this.playVoiceSyllable({ ...profile, baseFreq: profile.baseFreq * 0.78 }, 'm', 0.09);
    } else {
      this.playVoiceSyllable(profile, 'e', 0);
      this.playVoiceSyllable({ ...profile, baseFreq: profile.baseFreq * 1.08 }, 'r', 0.08);
    }
  }

  public play(sound: SoundCategory): void {
    switch (sound) {
      case 'click':
        this.tone(420, 0.06, 'triangle', 0.08);
        break;
      case 'arrival':
        this.tone(587.3, 0.14, 'sine', 0.11, 0);
        this.tone(880, 0.22, 'sine', 0.1, 0.09);
        break;
      case 'appraise':
        this.tone(440, 0.12, 'triangle', 0.1, 0);
        this.tone(554.4, 0.14, 'triangle', 0.1, 0.08);
        this.tone(659.3, 0.2, 'sine', 0.11, 0.16);
        break;
      case 'coin':
      case 'deal':
        this.tone(987.8, 0.09, 'sine', 0.12, 0);
        this.tone(1318.5, 0.2, 'sine', 0.13, 0.07);
        break;
      case 'fail':
        this.tone(220, 0.16, 'sawtooth', 0.08, 0);
        this.tone(174.6, 0.24, 'sawtooth', 0.08, 0.12);
        break;
      case 'curse':
        this.tone(146.8, 0.22, 'sawtooth', 0.1, 0);
        this.tone(138.6, 0.3, 'sawtooth', 0.1, 0.14);
        break;
      case 'fusion':
        this.tone(329.6, 0.14, 'triangle', 0.1, 0);
        this.tone(440, 0.14, 'triangle', 0.1, 0.1);
        this.tone(659.3, 0.22, 'triangle', 0.12, 0.2);
        this.tone(880, 0.32, 'sine', 0.14, 0.3);
        break;
      case 'summary':
        this.tone(392, 0.15, 'triangle', 0.09, 0);
        this.tone(493.9, 0.2, 'triangle', 0.09, 0.12);
        break;
      case 'victory':
        this.tone(523.3, 0.15, 'triangle', 0.12, 0);
        this.tone(659.3, 0.15, 'triangle', 0.12, 0.12);
        this.tone(784, 0.18, 'triangle', 0.13, 0.24);
        this.tone(1046.5, 0.38, 'sine', 0.15, 0.36);
        break;
      case 'defeat':
        this.tone(196, 0.25, 'sawtooth', 0.1, 0);
        this.tone(164.8, 0.28, 'sawtooth', 0.1, 0.22);
        this.tone(130.8, 0.45, 'sawtooth', 0.11, 0.46);
        break;
    }
  }

  public startAmbientPulse(): void {
    if (this.ambientInterval !== null || typeof window === 'undefined') return;
    this.ambientInterval = window.setInterval(() => {
      if (this.musicVolume <= 0.01) return;
      const ctx = this.getCtx();
      if (!ctx || ctx.state !== 'running') return;
      try {
        const notes = [110, 130.8, 146.8, 164.8];
        const freq = notes[Math.floor(Math.random() * notes.length)];
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.028 * this.musicVolume, now + 0.6);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 2.5);
      } catch {
        // Ignore
      }
    }, 3200);
  }
}

export const audioEngine = new ProceduralAudioEngine();
