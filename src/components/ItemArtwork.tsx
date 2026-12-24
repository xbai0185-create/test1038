import React from 'react';
import { CollateralCategory, Rarity } from '../types/game';

interface ItemArtworkProps {
  category: CollateralCategory;
  rarity: Rarity;
  cursed?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const RARITY_COLORS: Record<Rarity, { border: string; text: string; bg: string }> = {
  Common: { border: 'rgba(181,163,153,0.28)', text: '#c7bab2', bg: '#21181c' },
  Uncommon: { border: 'rgba(77,154,130,0.48)', text: '#6cc4a7', bg: '#16231f' },
  Rare: { border: 'rgba(96,165,250,0.52)', text: '#93c5fd', bg: '#151e2b' },
  Epic: { border: 'rgba(192,132,252,0.55)', text: '#d8b4fe', bg: '#22152b' },
  Legendary: { border: 'rgba(212,163,75,0.78)', text: '#f3c669', bg: '#2a1e10' },
};

export const ItemArtwork: React.FC<ItemArtworkProps> = ({
  category,
  rarity,
  cursed = false,
  size = 'md',
}) => {
  const style = RARITY_COLORS[rarity];
  const dims = size === 'sm' ? 'w-11 h-11' : size === 'lg' ? 'w-20 h-20' : 'w-14 h-14';

  return (
    <div
      className={`relative rounded-lg flex items-center justify-center shrink-0 ${dims}`}
      style={{
        backgroundColor: style.bg,
        border: `1.5px solid ${cursed ? '#b83336' : style.border}`,
        boxShadow: rarity === 'Legendary' ? '0 0 18px rgba(212,163,75,0.22)' : undefined,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="w-3/4 h-3/4" fill="none">
        {category === 'Emotion' && (
          <>
            <path d="M18 10H30M20 10V16L13 27C11.5 30 13.5 38 24 38C34.5 38 36.5 30 35 27L28 16V10" stroke={style.text} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M16 29C19 27 29 31 32 28" stroke="#b83336" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {category === 'Memory' && (
          <>
            <path d="M15 10H33M15 38H33M17 10C17 19 24 21 24 24C24 27 17 29 17 38M31 10C31 19 24 21 24 24C24 27 31 29 31 38" stroke={style.text} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="24" cy="33" r="2.2" fill={style.text} />
          </>
        )}
        {category === 'Personality' && (
          <>
            <path d="M12 14C12 28 18 36 24 38C30 36 36 28 36 14C30 12 18 12 12 14Z" stroke={style.text} strokeWidth="2.2" />
            <path d="M17 21L21 22M27 22L31 21M19 29C22 27 26 27 29 29" stroke={style.text} strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {category === 'Habit' && (
          <>
            <circle cx="24" cy="24" r="11" stroke={style.text} strokeWidth="2.2" />
            <path d="M24 17V24L29 27" stroke={style.text} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M13 13L17 10M35 13L31 10" stroke={style.text} strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {category === 'Social Experience' && (
          <>
            <path d="M11 13H37V30H22L15 36V30H11V13Z" stroke={style.text} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="19" cy="21" r="1.8" fill={style.text} />
            <circle cx="24" cy="21" r="1.8" fill={style.text} />
            <circle cx="29" cy="21" r="1.8" fill={style.text} />
          </>
        )}
        {category === 'Desire' && (
          <>
            <circle cx="24" cy="24" r="12" stroke={style.text} strokeWidth="2.2" />
            <path d="M24 15V33M28 19C28 17 20 17 20 20C20 23 28 23 28 27C28 30 20 30 20 28" stroke="#d4a34b" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}
        {category === 'Relationship' && (
          <>
            <path d="M24 36C24 36 11 27 11 18C11 13.5 14.5 11 18.5 11C21 11 23 12.5 24 14.5C25 12.5 27 11 29.5 11C33.5 11 37 13.5 37 18C37 27 24 36 24 36Z" stroke={style.text} strokeWidth="2.2" />
            <path d="M24 15L21 23L26 26L23 34" stroke="#b83336" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
        {category === 'Supernatural Defect' && (
          <>
            <path d="M9 24C14 16 34 16 39 24C34 32 14 32 9 24Z" stroke={style.text} strokeWidth="2.2" />
            <circle cx="24" cy="24" r="4.5" fill={style.text} />
            <circle cx="24" cy="24" r="1.8" fill="#0f090c" />
          </>
        )}
      </svg>
    </div>
  );
};
