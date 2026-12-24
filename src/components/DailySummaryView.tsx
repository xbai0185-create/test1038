import React from 'react';
import { localizeCurseName, translateDynamicText } from '../i18n';
import { GameState, Language } from '../types/game';

interface DailySummaryViewProps {
  lang: Language;
  state: GameState;
  onPayRentAndContinue: () => void;
}

export const DailySummaryView: React.FC<DailySummaryViewProps> = ({
  lang,
  state,
  onPayRentAndContinue,
}) => {
  const zh = lang === 'zh';
  const log = state.dailyLog;
  const canAffordRent = state.coins >= state.rentDue;
  const projectedBalance = state.coins - state.rentDue;

  const localizedCurses = log.cursesTriggered.map((name) => localizeCurseName(name, lang));
  const localizedEvents = log.eventsOccurred.map((title) => translateDynamicText(title, lang));

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-8 flex items-center justify-center">
      <div className="w-full max-w-2xl rounded-2xl border border-[#d4a34b]/40 bg-[#1b1116] p-6 sm:p-8 flex flex-col gap-6 shadow-2xl">
        <div className="border-b border-white/10 pb-4 flex items-baseline justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-[#d4a34b] font-semibold">
              {zh ? '每夜打烊结算' : 'Nightly Settlement'}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f2e8d5] mt-1">
              {zh ? `第 ${state.day} 天财务总账单` : `Day ${state.day} Financial Ledger`}
            </h2>
          </div>
          <span className="font-mono-num text-sm text-[#b5a399]">
            {state.day}/{state.maxDays}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="rounded-lg bg-[#120b0e] p-3 border border-white/10">
            <div className="text-[11px] text-[#b5a399]">{zh ? '营业收入' : 'Revenue'}</div>
            <div className="font-mono-num text-lg font-bold text-[#6cc4a7]">+{log.revenue}</div>
          </div>
          <div className="rounded-lg bg-[#120b0e] p-3 border border-white/10">
            <div className="text-[11px] text-[#b5a399]">{zh ? '收购与支出' : 'Expenses'}</div>
            <div className="font-mono-num text-lg font-bold text-[#e05b5d]">-{log.expenses}</div>
          </div>
          <div className="rounded-lg bg-[#120b0e] p-3 border border-white/10">
            <div className="text-[11px] text-[#b5a399]">{zh ? '诅咒扣损' : 'Curse Drain'}</div>
            <div className="font-mono-num text-lg font-bold text-[#fca5a5]">-{log.curseCost}</div>
          </div>
          <div className="rounded-lg bg-[#120b0e] p-3 border border-white/10">
            <div className="text-[11px] text-[#b5a399]">{zh ? '应缴地狱房租' : 'Rent Due'}</div>
            <div className="font-mono-num text-lg font-bold text-[#d4a34b]">-{state.rentDue}</div>
          </div>
        </div>

        <div className="rounded-lg bg-[#120b0e] p-4 border border-white/10 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[#b5a399]">
              {zh ? '收货 / 售出 / 合成数量' : 'Items Acquired / Sold / Fused'}
            </span>
            <span className="font-mono-num text-[#f2e8d5]">
              {log.itemsAcquired} / {log.itemsSold} / {log.itemsFused}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#b5a399]">{zh ? '当日声望变化' : 'Reputation Change'}</span>
            <span className="font-mono-num text-[#f2e8d5]">
              {log.reputationDelta >= 0 ? `+${log.reputationDelta}` : log.reputationDelta}{' '}
              {zh ? `（当前 ${state.reputation}）` : `(Now ${state.reputation})`}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#b5a399]">
              {zh ? '缴租后预计结余' : 'Projected Balance After Rent'}
            </span>
            <span
              className={`font-mono-num font-bold ${
                canAffordRent ? 'text-[#6cc4a7]' : 'text-[#e05b5d]'
              }`}
            >
              {projectedBalance} {zh ? '魂币' : 'Soul Coins'}
            </span>
          </div>
        </div>

        {localizedCurses.length > 0 && (
          <div className="rounded-lg bg-[#2e1316] border border-[#b83336]/40 p-3.5 text-xs text-[#fecaca]">
            <strong>{zh ? '今夜触发的诅咒：' : 'Curses Active Tonight:'}</strong>{' '}
            {localizedCurses.join(zh ? '、' : ', ')}
          </div>
        )}

        {localizedEvents.length > 0 && (
          <div className="rounded-lg bg-[#25171e] p-3.5 text-xs text-[#f2e8d5]">
            <strong className="text-[#d4a34b]">{zh ? '本日奇遇记录：' : 'Events Logged:'}</strong>{' '}
            {localizedEvents.join(zh ? '、' : ', ')}
          </div>
        )}

        <button
          type="button"
          onClick={onPayRentAndContinue}
          className={`w-full py-3.5 rounded-xl font-display font-bold text-sm uppercase tracking-wider cursor-pointer ${
            canAffordRent
              ? 'bg-[#d4a34b] hover:bg-[#e1b45f] text-[#120b0e]'
              : 'bg-[#b83336] hover:bg-[#c94144] text-white'
          }`}
        >
          {canAffordRent
            ? state.day >= state.maxDays
              ? zh
                ? `缴清最终房租 (${state.rentDue} 魂币) 并揭晓结局`
                : `Pay Final Rent (${state.rentDue} SC) & Claim Ending`
              : zh
                ? `缴纳房租 (${state.rentDue} 魂币) 并开启第 ${state.day + 1} 天`
                : `Pay Rent (${state.rentDue} SC) & Begin Day ${state.day + 1}`
            : zh
              ? `无力缴租，宣告违约 (${state.coins}/${state.rentDue} 魂币)`
              : `Default on Rent (${state.coins}/${state.rentDue} SC)`}
        </button>
      </div>
    </div>
  );
};
