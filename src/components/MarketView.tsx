import React from 'react';
import { localizeMarketHeadline, localizeOwnedItem, tCategory } from '../i18n';
import { summarizeActiveCurses } from '../systems/CurseSystem';
import { getSellPrice } from '../systems/EconomySystem';
import { ALL_CATEGORIES } from '../systems/MarketSystem';
import { GameScreen, GameState, Language } from '../types/game';

interface MarketViewProps {
  lang: Language;
  state: GameState;
  onSellItem: (instanceId: string) => void;
  onNavigate: (screen: GameScreen) => void;
}

export const MarketView: React.FC<MarketViewProps> = ({ lang, state, onSellItem, onNavigate }) => {
  const isZh = lang === 'zh';
  const curseLv = state.upgrades['upg_curse_ward'] ?? 0;
  const curseSummary = summarizeActiveCurses(state.inventory, curseLv);

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 max-w-[1360px] w-full mx-auto flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#d4a34b] font-semibold">
            {isZh ? `第四层地狱商品交易所 · 第 ${state.day} 天` : `Circle Four Commodity Exchange · Day ${state.day}`}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f2e8d5] mt-1">
            {localizeMarketHeadline(state.market.headline, lang)}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('pawnshop')}
          className="px-4 py-2 rounded-lg bg-[#d4a34b] text-[#120b0e] font-bold text-xs cursor-pointer whitespace-nowrap"
        >
          {isZh ? '返回柜台' : 'Back to Counter'}
        </button>
      </div>

      {/* 8-Category Price Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ALL_CATEGORIES.map((cat) => {
          const m = state.market.categories[cat];
          const pct = Math.round((m.multiplier - 1) * 100);
          const matchingOwned = state.inventory.filter((i) => i.category === cat);
          const cursePenalty = curseSummary.marketPenalties[cat] ?? 0;

          // Build mini sparkline points
          const hist = m.history;
          const pts = hist
            .map((val, idx) => {
              const x = hist.length === 1 ? 50 : (idx / (hist.length - 1)) * 100;
              const y = 36 - Math.max(0, Math.min(1, (val - 0.55) / 1.15)) * 32;
              return `${x.toFixed(1)},${y.toFixed(1)}`;
            })
            .join(' ');

          const trendLabel = isZh
            ? m.trend === 'up'
              ? '需求飙升'
              : m.trend === 'down'
              ? '行情回落'
              : '走势平稳'
            : m.trend === 'up'
            ? 'Rising Demand'
            : m.trend === 'down'
            ? 'Cooling Dip'
            : 'Stable';

          return (
            <div
              key={cat}
              className="rounded-xl border border-[#d4a34b]/22 bg-[#1b1116] p-4 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-base font-bold text-[#f2e8d5]">{tCategory(cat, lang)}</h3>
                  <div className="text-[11px] text-[#b5a399]">{trendLabel}</div>
                </div>
                <div
                  className={`font-mono-num text-lg font-bold ${
                    pct > 0 ? 'text-[#6cc4a7]' : pct < 0 ? 'text-[#e05b5d]' : 'text-[#f2e8d5]'
                  }`}
                >
                  {pct >= 0 ? `+${pct}%` : `${pct}%`}
                </div>
              </div>

              <svg viewBox="0 0 100 40" className="w-full h-10" aria-hidden="true">
                <polyline
                  fill="none"
                  stroke={pct >= 0 ? '#4d9a82' : '#b83336'}
                  strokeWidth="2.5"
                  points={pts}
                />
              </svg>

              {cursePenalty > 0 && (
                <div className="text-[11px] text-[#fca5a5]">
                  {isZh ? `金库诅咒压价：-${cursePenalty}%` : `Vault Curse Penalty: -${cursePenalty}%`}
                </div>
              )}

              <div className="border-t border-white/10 pt-2.5 text-xs">
                {matchingOwned.length === 0 ? (
                  <span className="text-[#b5a399]">{isZh ? '金库暂无此类藏品' : 'None in vault'}</span>
                ) : (
                  <div className="flex flex-col gap-1.5">
                    {matchingOwned.map((item) => {
                      const price = getSellPrice(state, item, cursePenalty);
                      const itemLoc = localizeOwnedItem(item, lang);
                      return (
                        <div key={item.instanceId} className="flex items-center justify-between gap-2">
                          <span className="text-[#f2e8d5] truncate">{itemLoc.name}</span>
                          <button
                            type="button"
                            onClick={() => onSellItem(item.instanceId)}
                            className="px-2.5 py-1 rounded bg-[#d4a34b] hover:bg-[#e1b45f] text-[#120b0e] font-mono-num font-bold text-[11px] shrink-0 cursor-pointer"
                          >
                            {isZh ? `卖出 ${price}` : `Sell ${price}`}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

