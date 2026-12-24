import React from 'react';
import { Language } from '../types/game';

interface TitleEmblemProps {
  lang: Language;
}

export const TitleEmblem: React.FC<TitleEmblemProps> = ({ lang }) => {
  const isZh = lang === 'zh';

  return (
    <div className="flex flex-col gap-3 select-none">
      <div className="flex items-center gap-3">
        <svg
          width="52"
          height="52"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx="32" cy="32" r="29" stroke="#d4a34b" strokeWidth="1.75" strokeOpacity="0.55" />
          <path d="M32 10V52" stroke="#d4a34b" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M22 52H42" stroke="#d4a34b" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M13 22H51" stroke="#d4a34b" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M16 22L10 37H22L16 22Z" stroke="#f2e8d5" strokeWidth="1.6" fill="#25171e" />
          <path d="M48 22L42 37H54L48 22Z" stroke="#f2e8d5" strokeWidth="1.6" fill="#25171e" />
          <circle cx="32" cy="14" r="3" fill="#b83336" stroke="#d4a34b" strokeWidth="1.4" />
        </svg>
        <div className="text-xs tracking-[0.22em] uppercase text-[#d4a34b] font-semibold">
          {isZh ? '第四层地狱典当总账与奇珍阁' : 'Circle Four Ledger & Curiosities'}
        </div>
      </div>

      <h1
        className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#f2e8d5] leading-[1.08]"
        style={{ textWrap: 'balance', textShadow: '0 4px 24px rgba(0,0,0,0.85)' }}
      >
        {isZh ? '灵魂拍卖行' : 'Soul Pawnshop'}
      </h1>
      <div className="font-display text-lg sm:text-xl tracking-[0.14em] uppercase text-[#d4a34b]">
        {isZh ? '只收奇葩抵押品' : 'Weird Collaterals'}
      </div>
      <p className="text-sm sm:text-base text-[#b5a399] max-w-md leading-relaxed">
        {isZh
          ? '“世间万物皆有价码，哪怕是你最难堪的回忆。”'
          : '“Everything has a price. Even your worst memories.”'}
      </p>
    </div>
  );
};

