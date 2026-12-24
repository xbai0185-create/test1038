import React, { useState } from 'react';
import { CustomerIdentity, CustomerPersonality } from '../types/game';

const PORTRAIT_IMAGES: Record<string, string> = {
  demon_clerk: '/src/assets/images/portrait_demon_clerk_1797153756299.jpg',
  hell_noble: '/src/assets/images/portrait_hell_noble_1797153758112.jpg',
  cursed_human: '/src/assets/images/portrait_cursed_human_1797153757122.jpg',
};

interface PortraitArtProps {
  portraitKey: string;
  identity: CustomerIdentity;
  personality: CustomerPersonality;
  name: string;
  className?: string;
}

const IDENTITY_COLORS: Record<CustomerIdentity, { bg: string; accent: string; crest: string }> = {
  Human: { bg: '#20181b', accent: '#d4a34b', crest: '#f2e8d5' },
  'Demon employee': { bg: '#2a1216', accent: '#b83336', crest: '#f5b895' },
  'Hell noble': { bg: '#221222', accent: '#d4a34b', crest: '#e6c57a' },
  'Fallen angel': { bg: '#181b26', accent: '#cbd5e1', crest: '#fde68a' },
  'Failed businessman': { bg: '#1d1914', accent: '#d97706', crest: '#fcd34d' },
  Collector: { bg: '#1c1624', accent: '#a78bfa', crest: '#ede9fe' },
  Merchant: { bg: '#1e1a12', accent: '#d4a34b', crest: '#fef3c7' },
  Ghost: { bg: '#131d21', accent: '#7dd3fc', crest: '#e0f2fe' },
  'Cursed traveler': { bg: '#171d18', accent: '#4d9a82', crest: '#d1fae5' },
  'Unknown entity': { bg: '#140f1c', accent: '#c084fc', crest: '#f3e8ff' },
};

export const PortraitArt: React.FC<PortraitArtProps> = ({
  portraitKey,
  identity,
  name,
  className = 'w-28 h-28',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const imgSrc = PORTRAIT_IMAGES[portraitKey];
  const palette = IDENTITY_COLORS[identity];

  if (imgSrc && !imgFailed) {
    return (
      <div className={`relative overflow-hidden rounded-lg border border-[#d4a34b]/35 bg-[#120b0e] shrink-0 ${className}`}>
        <img
          src={imgSrc}
          alt={`${name} (${identity})`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>
    );
  }

  // Bespoke stylized SVG portraits for the remaining 7 identities or fallback
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-[#d4a34b]/35 shrink-0 flex items-center justify-center ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 35%, ${palette.bg} 0%, #0d070a 100%)`,
      }}
      aria-label={`${name} (${identity})`}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
        <defs>
          <radialGradient id={`glow-${identity.replace(/\s+/g, '')}`} cx="50%" cy="35%" r="55%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0d070a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="120" height="120" fill={`url(#glow-${identity.replace(/\s+/g, '')})`} />
        <circle cx="60" cy="60" r="52" stroke={palette.accent} strokeOpacity="0.25" strokeWidth="1.5" />
        {/* Shoulders & Lapels */}
        <path
          d="M18 116C20 86 36 76 60 76C84 76 100 86 102 116"
          fill="#1b1216"
          stroke={palette.accent}
          strokeWidth="2"
        />
        <path d="M46 78L60 96L74 78" fill="#120b0e" stroke={palette.crest} strokeOpacity="0.35" strokeWidth="1.4" />
        {/* Identity-specific silhouette details */}
        {identity === 'Fallen angel' && (
          <>
            <ellipse cx="60" cy="18" rx="19" ry="4.5" stroke={palette.crest} strokeWidth="2" strokeDasharray="4 2" transform="rotate(-8 60 18)" />
            <path d="M22 86L6 54L28 66M98 86L114 54L92 66" fill="#1b202e" stroke={palette.accent} strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {identity === 'Failed businessman' && (
          <path d="M55 78L60 102L65 78" fill="#b83336" stroke={palette.accent} strokeWidth="1.5" />
        )}
        {identity === 'Ghost' && (
          <>
            <path d="M34 48C34 24 86 24 86 48V94L74 84L60 96L46 84L34 94V48Z" fill="#1f343d" stroke={palette.accent} strokeWidth="2" />
            <circle cx="51" cy="48" r="3" fill={palette.crest} />
            <circle cx="69" cy="48" r="3" fill={palette.crest} />
            <ellipse cx="60" cy="61" rx="4" ry="5" fill="#0d171c" stroke={palette.accent} strokeWidth="1.2" />
          </>
        )}
        {identity === 'Unknown entity' && (
          <>
            <circle cx="60" cy="51" r="24" fill="#1e132d" stroke={palette.accent} strokeWidth="2" strokeDasharray="5 3" />
            <circle cx="51" cy="49" r="3.6" fill={palette.crest} />
            <circle cx="69" cy="49" r="3.6" fill={palette.crest} />
            <circle cx="60" cy="62" r="2.6" fill={palette.accent} />
          </>
        )}
        {identity !== 'Ghost' && identity !== 'Unknown entity' && (
          <>
            <ellipse cx="60" cy="50" rx="20" ry="22" fill="#322329" stroke={palette.crest} strokeWidth="2" />
            <path d="M40 46C42 30 78 30 80 46" fill="#1a1115" />
            <circle cx="52" cy="49" r="2.5" fill={palette.crest} />
            <circle cx="68" cy="49" r="2.5" fill={palette.crest} />
            <path d="M53 60C57 63 63 63 67 60" stroke={palette.accent} strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {identity === 'Collector' && (
          <>
            <circle cx="68" cy="49" r="7" fill="rgba(167,139,250,0.16)" stroke={palette.accent} strokeWidth="1.8" />
            <path d="M75 51L82 68" stroke={palette.accent} strokeWidth="1.2" />
          </>
        )}
        {identity === 'Merchant' && (
          <path d="M35 37H85L75 21H45L35 37Z" fill="#2d2216" stroke={palette.accent} strokeWidth="2" />
        )}
        {identity === 'Cursed traveler' && (
          <path d="M33 45C38 20 82 20 87 45L78 36H42L33 45Z" fill="#1c2720" stroke={palette.accent} strokeWidth="2" />
        )}
      </svg>
    </div>
  );
};
