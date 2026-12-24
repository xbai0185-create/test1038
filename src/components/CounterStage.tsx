import React from 'react';
import { Volume2 } from 'lucide-react';
import { tIdentity, tPersonality } from '../i18n';
import { ActiveCustomer, Language } from '../types/game';
import { CustomerMood } from '../systems/VoiceProfile';
import { CustomerPuppet } from './CustomerPuppet';
import { ItemArtwork } from './ItemArtwork';

interface CounterStageProps {
  lang: Language;
  customer: ActiveCustomer;
  customerIndex: number;
  custLoc: {
    name: string;
    title: string;
    motivation: string;
    specialTrait: string;
    dialogue: string;
  };
  itemName: string;
  typedText: string;
  isSpeaking: boolean;
  mood: CustomerMood;
  offerInput: number;
  onReplayVoice: () => void;
}

const CandlestickSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 48 96" className={`w-9 h-18 sm:w-11 sm:h-22 overflow-visible ${className}`} fill="none">
    <ellipse cx="24" cy="18" rx="14" ry="14" fill="#d4a34b" fillOpacity="0.16" className="animate-candle" />
    <path
      d="M24 4 C29 12, 30 19, 24 23 C18 19, 19 12, 24 4 Z"
      fill="#fbbf24"
      className="animate-candle-flame"
    />
    <path
      d="M24 10 C26.5 14, 27 18, 24 21 C21 18, 21.5 14, 24 10 Z"
      fill="#fef3c7"
      className="animate-candle-flame"
    />
    <rect x="20" y="23" width="8" height="24" rx="2" fill="#f2e8d5" />
    <path d="M14 47 H34 L30 53 H18 Z" fill="#d4a34b" stroke="#855e20" strokeWidth="1.2" />
    <rect x="21" y="53" width="6" height="28" fill="#b78634" />
    <path d="M11 81 H37 L40 90 H8 Z" fill="#d4a34b" stroke="#755118" strokeWidth="1.4" />
  </svg>
);

export const CounterStage: React.FC<CounterStageProps> = ({
  lang,
  customer,
  customerIndex,
  custLoc,
  itemName,
  typedText,
  isSpeaking,
  mood,
  offerInput,
  onReplayVoice,
}) => {
  const isZh = lang === 'zh';
  const ratio = customer.askingPrice > 0 ? offerInput / customer.askingPrice : 1;
  // Low offer tilts left (-14deg), fair/asking offer levels out (0deg)
  const scaleTiltDeg = Math.max(-14, Math.min(10, Math.round((ratio - 0.9) * 40)));
  const item = customer.offeredItem;

  return (
    <section
      data-testid="counter-stage"
      className="relative rounded-2xl border border-[#d4a34b]/35 bg-[#140c10] overflow-hidden shadow-2xl"
    >
      {/* Atmospheric Pawnshop Wall & Candlelight Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/src/assets/images/pawnshop_counter_1797153756000.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f090c]/60 via-[#150d11]/55 to-[#1b1014]" />
        {/* Floating Embers */}
        <span
          className="hidden sm:block absolute bottom-16 left-[18%] w-1.5 h-1.5 rounded-full bg-[#fbbf24]/70 animate-ember"
          style={{ animationDelay: '0s' }}
        />
        <span
          className="hidden sm:block absolute bottom-20 left-[46%] w-1 h-1 rounded-full bg-[#e05b5d]/70 animate-ember"
          style={{ animationDelay: '1.8s' }}
        />
        <span
          className="hidden sm:block absolute bottom-14 right-[22%] w-1.5 h-1.5 rounded-full bg-[#d4a34b]/75 animate-ember"
          style={{ animationDelay: '3.2s' }}
        />
      </div>

      {/* Stage Content: Customer + Speech Bubble standing behind Mahogany Counter */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-end gap-4 px-4 sm:px-7 pt-5 pb-0">
        {/* Left/Center: Animated Customer Standing Behind the Counter */}
        <div
          key={`${customerIndex}-${customer.templateId}`}
          className="lg:col-span-5 flex flex-col items-center justify-end relative min-h-[210px] sm:min-h-[245px] animate-customer-enter"
        >
          {/* Left Candlestick sitting on counter */}
          <div className="hidden sm:block absolute left-0 bottom-0 pointer-events-none opacity-90">
            <CandlestickSvg />
          </div>

          <CustomerPuppet
            templateId={customer.templateId}
            name={custLoc.name}
            identity={customer.identity}
            personality={customer.personality}
            mood={mood}
            isSpeaking={isSpeaking}
            className="w-44 h-44 sm:w-52 sm:h-52"
          />

          {/* Item on Velvet Tray right on the counter edge */}
          <div className="hidden sm:flex absolute right-1 bottom-1.5 flex-col items-center pointer-events-none">
            <div className="px-2.5 py-1.5 rounded-lg bg-[#241219]/95 border border-[#d4a34b]/45 shadow-lg">
              <ItemArtwork
                category={item.category}
                rarity={item.rarity}
                cursed={item.curseRevealed && Boolean(item.curseId)}
                size="sm"
              />
            </div>
            <div className="mt-1 px-2 py-0.5 rounded bg-[#0f090c]/90 border border-[#d4a34b]/25 text-[10px] text-[#f2e8d5] max-w-[116px] truncate">
              {itemName}
            </div>
          </div>

          {/* Mobile counter ledge directly beneath the customer */}
          <div className="lg:hidden w-[calc(100%+2rem)] sm:w-[calc(100%+3.5rem)] h-2.5 border-t-2 border-[#d4a34b]/60 bg-gradient-to-b from-[#3a1f19] to-[#1e100d] shadow-md" />
        </div>

        {/* Right: Customer Identity Header, Patience & Animated Voice Speech Bubble */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-3 pb-5">
          {/* Customer Nameplate & Patience */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h2 className="font-display text-2xl sm:text-[26px] font-bold text-[#f2e8d5] leading-tight">
                  {custLoc.name}
                </h2>
                <span className="text-xs font-medium text-[#d4a34b]">{custLoc.title}</span>
              </div>
              <div className="text-xs text-[#cbb9ad] mt-0.5">
                {tIdentity(customer.identity, lang)} · {tPersonality(customer.personality, lang)} ·{' '}
                {isZh
                  ? `谈判难度 ${customer.negotiationDifficulty}/10`
                  : `Difficulty ${customer.negotiationDifficulty}/10`}
              </div>
            </div>

            {/* Patience Meter */}
            <div className="w-full sm:w-44 bg-[#110a0d]/85 rounded-lg px-3 py-2 border border-white/10">
              <div className="flex justify-between text-[11px] text-[#cbb9ad] mb-1">
                <span>{isZh ? '顾客耐心' : 'Patience'}</span>
                <span className="font-mono-num text-[#f2e8d5] font-semibold">
                  {customer.patience}/{customer.patienceMax}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#0a0507] overflow-hidden border border-white/10">
                <div
                  className="h-full transition-all duration-200"
                  style={{
                    width: `${(customer.patience / Math.max(1, customer.patienceMax)) * 100}%`,
                    backgroundColor:
                      customer.patience <= 1 ? '#b83336' : customer.patience <= 2 ? '#d4a34b' : '#4d9a82',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Speech Bubble with Live Voice Indicator & Replay Voice Button */}
          <div className="relative rounded-xl bg-[#120b0e]/95 border border-[#d4a34b]/35 p-4 shadow-xl">
            <div className="flex items-center justify-between gap-3 mb-2">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-[#d4a34b]">
                <span>{isZh ? '顾客台词' : 'Customer Dialogue'}</span>
                {isSpeaking && (
                  <span
                    className="inline-flex items-end gap-0.5 h-3"
                    aria-label={isZh ? '正在说话' : 'Speaking'}
                  >
                    <span className="w-0.5 h-2.5 bg-[#d4a34b] rounded-full animate-sound-bar" />
                    <span
                      className="w-0.5 h-3 bg-[#f2e8d5] rounded-full animate-sound-bar"
                      style={{ animationDelay: '0.12s' }}
                    />
                    <span
                      className="w-0.5 h-2 bg-[#d4a34b] rounded-full animate-sound-bar"
                      style={{ animationDelay: '0.24s' }}
                    />
                  </span>
                )}
              </div>

              <button
                type="button"
                data-testid="replay-voice-btn"
                onClick={onReplayVoice}
                aria-label={isZh ? '播放顾客对话声音' : 'Play customer voice'}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#25171e] hover:bg-[#33212a] text-[11px] font-semibold text-[#f2e8d5] border border-[#d4a34b]/30 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#d4a34b]" />
                <span>{isZh ? '重听语音' : 'Replay Voice'}</span>
              </button>
            </div>

            <p
              data-testid="customer-dialogue-text"
              className="text-sm sm:text-base text-[#f2e8d5] leading-relaxed min-h-[48px]"
            >
              {typedText}
              {isSpeaking && <span className="inline-block w-1.5 h-4 bg-[#d4a34b] ml-1 align-middle animate-pulse" />}
            </p>

            <div className="mt-3 pt-2.5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#cbb9ad]">
              <div>
                <strong className="text-[#d4a34b]">{isZh ? '典当动机：' : 'Motivation: '}</strong>
                {custLoc.motivation}
              </div>
              <div>
                <strong className="text-[#d4a34b]">{isZh ? '性格特点：' : 'Trait: '}</strong>
                {custLoc.specialTrait}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Foreground Mahogany Pawnshop Counter Surface + Dynamic Brass Scales */}
      <div className="relative z-20 border-t-2 border-[#d4a34b]/55 bg-gradient-to-b from-[#341c17] via-[#261411] to-[#170b0a] px-4 sm:px-7 py-2.5 flex flex-wrap items-center justify-between gap-4">
        {/* Brass Scales Indicator reacting dynamically to counteroffer ratio */}
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 64 40" className="w-12 h-8 shrink-0 overflow-visible" aria-hidden="true">
            {/* Base */}
            <path d="M22 36 H42 L38 32 H26 Z" fill="#d4a34b" />
            <rect x="30.5" y="10" width="3" height="22" fill="#d4a34b" />
            {/* Tilting Beam */}
            <g
              style={{
                transform: `rotate(${scaleTiltDeg}deg)`,
                transformOrigin: '32px 12px',
                transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <line x1="10" y1="12" x2="54" y2="12" stroke="#f2e8d5" strokeWidth="2.2" strokeLinecap="round" />
              {/* Left pan */}
              <path d="M10 12 L5 24 H15 Z" stroke="#d4a34b" strokeWidth="1.1" fill="none" />
              <path d="M4 24 H16 L14 27 H6 Z" fill="#d4a34b" />
              {/* Right pan */}
              <path d="M54 12 L49 24 H59 Z" stroke="#d4a34b" strokeWidth="1.1" fill="none" />
              <path d="M48 24 H60 L58 27 H50 Z" fill="#d4a34b" />
            </g>
            <circle cx="32" cy="12" r="2.8" fill="#fde68a" />
          </svg>
          <div className="text-xs">
            <div className="text-[#d4a34b] font-semibold">
              {isZh ? '黄铜议价天平' : 'Brass Haggling Scales'}
            </div>
            <div className="text-[#cbb9ad] font-mono-num">
              {customer.status === 'accepted'
                ? isZh
                  ? '已成交落印'
                  : 'Deal Sealed'
                : customer.status === 'walked_out' || customer.status === 'rejected'
                ? isZh
                  ? '交易终止'
                  : 'Counter Closed'
                : isZh
                ? `出价占开价 ${Math.round(ratio * 100)}%`
                : `Offer at ${Math.round(ratio * 100)}% of ask`}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="text-[#cbb9ad]">
            {isZh ? '柜台抵押物：' : 'On Counter: '}
            <strong className="text-[#f2e8d5]">{itemName}</strong>
          </span>
          <div className="hidden md:block pointer-events-none">
            <CandlestickSvg className="w-6 h-12 opacity-90" />
          </div>
        </div>
      </div>
    </section>
  );
};
