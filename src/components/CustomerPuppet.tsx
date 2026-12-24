import React from 'react';
import { CustomerIdentity, CustomerPersonality } from '../types/game';
import { CustomerMood } from '../systems/VoiceProfile';

interface CustomerPuppetProps {
  templateId: string;
  name: string;
  identity: CustomerIdentity;
  personality: CustomerPersonality;
  mood: CustomerMood;
  isSpeaking: boolean;
  className?: string;
}

const IDENTITY_PALETTES: Record<
  CustomerIdentity,
  {
    aura: string;
    skin: string;
    coat: string;
    trim: string;
    eye: string;
    hair: string;
  }
> = {
  Human: {
    aura: '#d4a34b',
    skin: '#e6c5b0',
    coat: '#2d2024',
    trim: '#d4a34b',
    eye: '#1e1418',
    hair: '#4a3129',
  },
  'Demon employee': {
    aura: '#b83336',
    skin: '#c44643',
    coat: '#1e1c24',
    trim: '#94a3b8',
    eye: '#fde68a',
    hair: '#1f1114',
  },
  'Hell noble': {
    aura: '#d4a34b',
    skin: '#d9c6cf',
    coat: '#3b152a',
    trim: '#e5b963',
    eye: '#f43f5e',
    hair: '#e2d9e6',
  },
  'Fallen angel': {
    aura: '#cbd5e1',
    skin: '#ece6ef',
    coat: '#1e2436',
    trim: '#fde68a',
    eye: '#7dd3fc',
    hair: '#cbd5e1',
  },
  'Failed businessman': {
    aura: '#d97706',
    skin: '#dfc2ae',
    coat: '#2b241f',
    trim: '#b83336',
    eye: '#1e1915',
    hair: '#5c4b3f',
  },
  Collector: {
    aura: '#a78bfa',
    skin: '#d6cbd9',
    coat: '#251d36',
    trim: '#c4b5fd',
    eye: '#ddd6fe',
    hair: '#3a2d4f',
  },
  Merchant: {
    aura: '#d4a34b',
    skin: '#dfbe9f',
    coat: '#2e2214',
    trim: '#f59e0b',
    eye: '#261b12',
    hair: '#2d2016',
  },
  Ghost: {
    aura: '#7dd3fc',
    skin: '#a5d8e8',
    coat: '#1c3440',
    trim: '#bae6fd',
    eye: '#e0f2fe',
    hair: '#7dd3fc',
  },
  'Cursed traveler': {
    aura: '#4d9a82',
    skin: '#b7c7bc',
    coat: '#1b2821',
    trim: '#6cc4a7',
    eye: '#a7f3d0',
    hair: '#22332a',
  },
  'Unknown entity': {
    aura: '#c084fc',
    skin: '#211333',
    coat: '#170d26',
    trim: '#d8b4fe',
    eye: '#f0abfc',
    hair: '#4c1d95',
  },
};

function hashSeed(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export const CustomerPuppet: React.FC<CustomerPuppetProps> = ({
  templateId,
  name,
  identity,
  personality,
  mood,
  isSpeaking,
  className = '',
}) => {
  const palette = IDENTITY_PALETTES[identity];
  const seed = hashSeed(templateId);
  const floatType = identity === 'Ghost' || identity === 'Fallen angel' || identity === 'Unknown entity';

  const bodyAnimClass =
    mood === 'happy'
      ? 'animate-puppet-happy'
      : mood === 'nervous'
      ? 'animate-puppet-nervous'
      : mood === 'angry'
      ? 'animate-curse-shake'
      : isSpeaking
      ? 'animate-puppet-talk'
      : floatType
      ? 'animate-puppet-float'
      : 'animate-puppet-breathe';

  const coatShades = [palette.coat, '#231922', '#261c1a', '#1e212b'];
  const activeCoat = seed % 2 === 0 ? palette.coat : coatShades[seed % coatShades.length];

  return (
    <div
      className={`relative select-none flex items-end justify-center ${
        mood === 'departed' ? 'opacity-45 grayscale-[30%] transition-all duration-300' : 'transition-opacity duration-300'
      } ${className}`}
      role="img"
      aria-label={name}
    >
      <svg
        viewBox="0 0 220 220"
        className={`w-full h-full overflow-visible ${bodyAnimClass}`}
        fill="none"
      >
        <defs>
          <radialGradient id={`aura-${templateId}`} cx="50%" cy="44%" r="48%">
            <stop offset="0%" stopColor={palette.aura} stopOpacity={mood === 'angry' ? '0.38' : '0.26'} />
            <stop offset="100%" stopColor="#0f090c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`coatGrad-${templateId}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={activeCoat} />
            <stop offset="100%" stopColor="#120a0e" />
          </linearGradient>
        </defs>

        {/* Back Aura */}
        <circle cx="110" cy="108" r="94" fill={`url(#aura-${templateId})`} />

        {/* Fallen Angel Wings behind shoulders */}
        {identity === 'Fallen angel' && (
          <g opacity="0.92">
            <path
              d="M66 155 C30 132, 14 90, 22 56 C44 76, 58 100, 74 134 Z"
              fill="#192133"
              stroke={palette.aura}
              strokeWidth="2"
            />
            <path
              d="M154 155 C190 132, 206 90, 198 56 C176 76, 162 100, 146 134 Z"
              fill="#192133"
              stroke={palette.aura}
              strokeWidth="2"
            />
            <path d="M32 78 L60 116 M42 70 L66 110" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="1.5" />
            <path d="M188 78 L160 116 M178 70 L154 110" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="1.5" />
          </g>
        )}

        {/* Torso / Shoulders anchored cleanly to counter edge y=220 */}
        {identity === 'Ghost' ? (
          <path
            d="M44 220 C46 158, 68 134, 110 134 C152 134, 174 158, 176 220 L154 208 L134 220 L110 206 L86 220 L66 208 Z"
            fill={`url(#coatGrad-${templateId})`}
            stroke={palette.trim}
            strokeWidth="2.2"
          />
        ) : (
          <g>
            {/* Outer coat & sleeves reaching counter edge */}
            <path
              d="M28 220 C34 156, 66 138, 110 138 C154 138, 186 156, 192 220 Z"
              fill={`url(#coatGrad-${templateId})`}
              stroke={palette.trim}
              strokeOpacity="0.6"
              strokeWidth="2"
            />
            {/* Inner vest / shirt V */}
            <path d="M84 140 L110 202 L136 140 Z" fill="#170f14" />
            {/* Lapels */}
            <path d="M84 140 L99 182 L75 170 Z" fill="#2b1c24" stroke={palette.trim} strokeOpacity="0.5" strokeWidth="1.4" />
            <path d="M136 140 L121 182 L145 170 Z" fill="#2b1c24" stroke={palette.trim} strokeOpacity="0.5" strokeWidth="1.4" />
            {/* Subtle sleeve creases */}
            <path d="M52 178 Q64 196 68 218" stroke="#0b0608" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M168 178 Q156 196 152 218" stroke="#0b0608" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
            {/* Neck + chin shadow */}
            <rect x="97" y="120" width="26" height="24" rx="8" fill={palette.skin} />
            <path d="M97 124 Q110 134 123 124 L123 132 Q110 138 97 132 Z" fill="#120a0e" fillOpacity="0.22" />
          </g>
        )}

        {/* Identity Chest Props */}
        {identity === 'Demon employee' && (
          <g>
            {/* Crooked corporate tie & badge */}
            <path d="M106 144 L114 144 L117 190 L110 200 L103 190 Z" fill="#b83336" />
            <rect x="134" y="168" width="22" height="14" rx="2" fill="#f2e8d5" stroke="#d4a34b" strokeWidth="1.2" />
            <line x1="138" y1="173" x2="152" y2="173" stroke="#1e1c24" strokeWidth="2" />
            <line x1="138" y1="178" x2="148" y2="178" stroke="#b83336" strokeWidth="1.5" />
          </g>
        )}
        {identity === 'Failed businessman' && (
          <g>
            <path d="M106 144 L114 144 L119 188 L109 198 L102 186 Z" fill="#d97706" opacity="0.92" />
            <path d="M95 140 L110 152 L125 140" stroke="#e2d9d0" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
        {identity === 'Hell noble' && (
          <>
            <path d="M70 148 Q110 176 150 148" stroke="#e5b963" strokeWidth="3.2" fill="none" />
            <polygon points="110,162 117,172 110,182 103,172" fill="#b83336" stroke="#fde68a" strokeWidth="1.2" />
          </>
        )}
        {identity === 'Merchant' && (
          <circle cx="136" cy="170" r="7" fill="#d4a34b" stroke="#120b0e" strokeWidth="1.5" />
        )}

        {/* Head Base */}
        {identity === 'Unknown entity' ? (
          <g>
            <circle
              cx="110"
              cy="86"
              r="42"
              fill={palette.skin}
              stroke={palette.trim}
              strokeWidth="2.5"
              strokeDasharray="7 4"
            />
            <circle cx="110" cy="86" r="26" stroke={palette.aura} strokeOpacity="0.45" strokeWidth="1.5" />
            {/* Orbiting glyph eyes */}
            <g className="animate-eye-blink">
              <ellipse cx="92" cy="82" rx="6.5" ry="5" fill={palette.eye} />
              <ellipse cx="128" cy="82" rx="6.5" ry="5" fill={palette.eye} />
              <circle cx="110" cy="62" r="4.5" fill="#fde68a" />
            </g>
            {/* Resonating void mouth */}
            <ellipse
              cx="110"
              cy="106"
              rx="12"
              ry={isSpeaking ? 7 : 3}
              fill="#0a050f"
              stroke={palette.eye}
              strokeWidth="1.8"
              className={isSpeaking ? 'animate-mouth-speak' : ''}
            />
          </g>
        ) : (
          <g>
            {/* Ears */}
            {identity === 'Demon employee' || identity === 'Hell noble' ? (
              <>
                <path d="M68 82 L52 70 L67 96 Z" fill={palette.skin} stroke="#120b0e" strokeWidth="1.4" />
                <path d="M152 82 L168 70 L153 96 Z" fill={palette.skin} stroke="#120b0e" strokeWidth="1.4" />
              </>
            ) : (
              <>
                <circle cx="70" cy="88" r="7" fill={palette.skin} stroke="#1b1116" strokeWidth="1.2" />
                <circle cx="150" cy="88" r="7" fill={palette.skin} stroke="#1b1116" strokeWidth="1.2" />
              </>
            )}

            {/* Face Silhouette */}
            <path
              d="M72 80 C72 52, 88 42, 110 42 C132 42, 148 52, 148 80 C148 110, 132 130, 110 130 C88 130, 72 110, 72 80 Z"
              fill={palette.skin}
              stroke={identity === 'Ghost' ? palette.trim : '#1b1116'}
              strokeWidth="2"
            />
            {/* Subtle cheek shadow */}
            <path d="M78 100 Q84 122 110 126 Q136 122 142 100 Q132 116 110 118 Q88 116 78 100 Z" fill="#120a0e" fillOpacity="0.08" />

            {/* Hair / Hood / Headgear */}
            {identity === 'Cursed traveler' ? (
              <path
                d="M62 104 C60 44, 92 30, 110 30 C128 30, 160 44, 158 104 C144 82, 130 68, 110 68 C90 68, 76 82, 62 104 Z"
                fill={activeCoat}
                stroke={palette.trim}
                strokeWidth="2"
              />
            ) : identity === 'Ghost' ? (
              <path
                d="M71 84 C74 42, 146 42, 149 84 C138 66, 122 58, 110 64 C98 58, 82 66, 71 84 Z"
                fill="#7dd3fc"
                fillOpacity="0.35"
              />
            ) : (
              <path
                d={
                  seed % 2 === 0
                    ? 'M70 82 C70 38, 150 38, 150 82 C138 60, 118 56, 110 64 C96 55, 82 62, 70 82 Z'
                    : 'M69 86 C68 36, 152 36, 151 86 C142 54, 78 54, 69 86 Z'
                }
                fill={palette.hair}
              />
            )}

            {/* Horns / Halo / Hat */}
            {(identity === 'Demon employee' || identity === 'Hell noble') && (
              <g>
                <path
                  d="M84 54 C74 36, 76 22, 90 18 C85 30, 88 42, 96 50 Z"
                  fill={identity === 'Hell noble' ? '#d4a34b' : '#2a1619'}
                  stroke="#f2e8d5"
                  strokeOpacity="0.4"
                  strokeWidth="1.4"
                />
                <path
                  d="M136 54 C146 36, 144 22, 130 18 C135 30, 132 42, 124 50 Z"
                  fill={identity === 'Hell noble' ? '#d4a34b' : '#2a1619'}
                  stroke="#f2e8d5"
                  strokeOpacity="0.4"
                  strokeWidth="1.4"
                />
              </g>
            )}

            {identity === 'Fallen angel' && (
              <ellipse
                cx="110"
                cy="27"
                rx="32"
                ry="7.5"
                stroke="#fde68a"
                strokeWidth="3"
                strokeDasharray="16 5 9 4"
                transform="rotate(-9 110 27)"
              />
            )}

            {identity === 'Merchant' && (
              <g>
                <path d="M74 52 L146 52 L134 24 L86 24 Z" fill="#4f1e24" stroke="#d4a34b" strokeWidth="2" />
                <circle cx="110" cy="38" r="4.5" fill="#d4a34b" />
              </g>
            )}

            {/* Eyes + Mood Expressions */}
            <g className="animate-eye-blink">
              {mood === 'happy' ? (
                <>
                  <path d="M87 86 Q95 78 103 86" stroke={palette.eye} strokeWidth="3" strokeLinecap="round" />
                  <path d="M117 86 Q125 78 133 86" stroke={palette.eye} strokeWidth="3" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <ellipse cx="94" cy="86" rx="5.5" ry="6.2" fill="#ffffff" fillOpacity={identity === 'Ghost' ? 0.2 : 0.9} />
                  <ellipse cx="126" cy="86" rx="5.5" ry="6.2" fill="#ffffff" fillOpacity={identity === 'Ghost' ? 0.2 : 0.9} />
                  <circle
                    cx={mood === 'nervous' ? 96 : 94}
                    cy="86"
                    r="3.2"
                    fill={palette.eye}
                  />
                  <circle
                    cx={mood === 'nervous' ? 128 : 126}
                    cy="86"
                    r="3.2"
                    fill={palette.eye}
                  />
                  {/* Eye sparkle */}
                  <circle cx="92.5" cy="84" r="1.1" fill="#ffffff" />
                  <circle cx="124.5" cy="84" r="1.1" fill="#ffffff" />
                </>
              )}
            </g>

            {/* Eyebrows */}
            {mood === 'angry' ? (
              <>
                <path d="M84 74 L103 80" stroke="#1b1116" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M136 74 L117 80" stroke="#1b1116" strokeWidth="3.2" strokeLinecap="round" />
              </>
            ) : mood === 'nervous' ? (
              <>
                <path d="M84 78 Q94 72 103 75" stroke="#1b1116" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M117 75 Q126 72 136 78" stroke="#1b1116" strokeWidth="2.6" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M85 75 Q94 72 102 75" stroke="#1b1116" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M118 75 Q126 72 135 75" stroke="#1b1116" strokeWidth="2.4" strokeLinecap="round" />
              </>
            )}

            {/* Collector Monocle / Failed businessman glasses */}
            {identity === 'Collector' && (
              <g>
                <circle cx="126" cy="86" r="10.5" fill="rgba(167,139,250,0.18)" stroke="#d4a34b" strokeWidth="2.2" />
                <path d="M136 90 L144 128" stroke="#d4a34b" strokeWidth="1.4" />
              </g>
            )}
            {identity === 'Failed businessman' && (
              <g opacity="0.85">
                <rect x="83" y="79" width="21" height="14" rx="3" stroke="#94a3b8" strokeWidth="1.8" />
                <rect x="116" y="79" width="21" height="14" rx="3" stroke="#94a3b8" strokeWidth="1.8" />
                <line x1="104" y1="86" x2="116" y2="86" stroke="#94a3b8" strokeWidth="1.8" />
              </g>
            )}

            {/* Nose */}
            <path d="M110 88 L107 98 L113 99" stroke="#1b1116" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

            {/* Animated Mouth */}
            {isSpeaking ? (
              <ellipse
                cx="110"
                cy="112"
                rx="9"
                ry="5.5"
                fill="#290f13"
                stroke="#1b1116"
                strokeWidth="1.8"
                className="animate-mouth-speak"
              />
            ) : mood === 'happy' ? (
              <path d="M98 109 Q110 120 122 109" stroke="#290f13" strokeWidth="2.8" strokeLinecap="round" />
            ) : mood === 'angry' ? (
              <path d="M98 115 Q110 106 122 115" stroke="#290f13" strokeWidth="2.8" strokeLinecap="round" />
            ) : mood === 'nervous' ? (
              <path d="M99 112 Q105 109 110 112 Q115 115 121 112" stroke="#290f13" strokeWidth="2.4" strokeLinecap="round" />
            ) : (
              <path
                d={personality === 'Arrogant' ? 'M101 112 Q112 109 121 111' : 'M100 112 Q110 115 120 112'}
                stroke="#290f13"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            )}
          </g>
        )}

        {/* Hands resting along the counter rim / gesturing subtly when speaking */}
        <g style={{ transition: 'transform 180ms ease' }} transform={isSpeaking ? 'translate(0, -5)' : 'translate(0, 0)'}>
          <ellipse cx="64" cy="214" rx="13" ry="7.5" fill={palette.skin} stroke="#1b1116" strokeWidth="1.6" />
          <path d="M58 214 V219 M64 214 V219 M70 214 V219" stroke="#1b1116" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" />
          <ellipse cx="156" cy="214" rx="13" ry="7.5" fill={palette.skin} stroke="#1b1116" strokeWidth="1.6" />
          <path d="M150 214 V219 M156 214 V219 M162 214 V219" stroke="#1b1116" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* Live Emotional Emotes */}
        {mood === 'nervous' && (
          <path
            d="M148 56 C148 56 155 66 155 71 C155 75 152 78 148 78 C144 78 141 75 141 71 C141 66 148 56 148 56 Z"
            fill="#7dd3fc"
            stroke="#e0f2fe"
            strokeWidth="1.2"
          />
        )}
        {mood === 'angry' && (
          <g stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round">
            <path d="M142 52 L149 59 M156 52 L149 59" />
            <path d="M142 66 L149 59 M156 66 L149 59" />
          </g>
        )}
        {mood === 'happy' && (
          <g fill="#fde68a">
            <path d="M158 48 L161 55 L168 58 L161 61 L158 68 L155 61 L148 58 L155 55 Z" />
            <path d="M60 58 L62 63 L67 65 L62 67 L60 72 L58 67 L53 65 L58 63 Z" />
          </g>
        )}
      </svg>
    </div>
  );
};
