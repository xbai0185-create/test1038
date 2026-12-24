import React from 'react';
import { UPGRADES } from '../data/upgrades';
import { localizeUpgrade, tUpgradeCategory } from '../i18n';
import { GameScreen, GameState, Language } from '../types/game';

interface UpgradeShopViewProps {
  lang: Language;
  state: GameState;
  toast: string | null;
  onBuyUpgrade: (upgradeId: string) => void;
  onNavigate: (screen: GameScreen) => void;
}

export const UpgradeShopView: React.FC<UpgradeShopViewProps> = ({
  lang,
  state,
  toast,
  onBuyUpgrade,
  onNavigate,
}) => {
  const zh = lang === 'zh';

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 max-w-[1360px] w-full mx-auto flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#d4a34b] font-semibold">
            {zh
              ? `店铺基础设施 · 等级 ${state.shopLevel}`
              : `Shop Infrastructure · Level ${state.shopLevel}`}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f2e8d5] mt-1">
            {zh ? '当铺设施升级与法器' : 'Pawnshop Upgrades & Tools'}
          </h2>
          <p className="text-sm text-[#b5a399]">
            {zh
              ? '打磨鉴定镜片、添置银舌墨水、扩建货架与驱咒结界，撑过水涨船高的地狱房租。'
              : 'Upgrade your lenses, contract ink, vault shelves, and arcane wards to survive higher rents.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('pawnshop')}
          className="px-4 py-2 rounded-lg bg-[#d4a34b] text-[#120b0e] font-bold text-xs cursor-pointer whitespace-nowrap"
        >
          {zh ? '返回典当柜台' : 'Back to Counter'}
        </button>
      </div>

      {toast && (
        <div className="rounded-lg border border-[#b83336]/60 bg-[#351317] px-4 py-2 text-xs sm:text-sm text-[#fecaca]">
          {toast}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {UPGRADES.map((u) => {
          const loc = localizeUpgrade(u, lang);
          const lv = state.upgrades[u.id] ?? 0;
          const isMax = lv >= u.maxLevel;
          const cost = u.baseCost + lv * u.costStep;
          return (
            <div
              key={u.id}
              className="rounded-xl border border-[#d4a34b]/25 bg-[#1b1116] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#d4a34b] font-semibold tracking-wider uppercase">
                    {tUpgradeCategory(u.category, lang)}
                  </span>
                  <span className="font-mono-num text-[#f2e8d5]">
                    Lv {lv}/{u.maxLevel}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#f2e8d5] mt-1">{loc.name}</h3>
                <p className="text-xs text-[#b5a399] mt-1.5 leading-relaxed">{loc.description}</p>
                <div className="mt-3 text-xs text-[#6cc4a7] font-medium">{loc.effectPerLevel}</div>

                <div className="flex gap-1.5 mt-3" aria-hidden="true">
                  {Array.from({ length: u.maxLevel }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 flex-1 rounded-full ${
                        idx < lv ? 'bg-[#d4a34b]' : 'bg-[#2a1d24]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                disabled={isMax || state.coins < cost}
                onClick={() => onBuyUpgrade(u.id)}
                className="w-full py-2.5 rounded-lg bg-[#d4a34b] hover:bg-[#e1b45f] disabled:opacity-45 text-[#120b0e] font-bold text-xs uppercase tracking-wider cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
              >
                {isMax
                  ? zh
                    ? '已升至满级'
                    : 'Max Level Reached'
                  : zh
                    ? `升级设施 (${cost} 魂币)`
                    : `Upgrade (${cost} SC)`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
