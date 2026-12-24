import React from 'react';
import { GameScreen, GameState, Language } from '../types/game';

interface HellMapViewProps {
  lang: Language;
  state: GameState;
  onNavigate: (screen: GameScreen) => void;
}

export const HellMapView: React.FC<HellMapViewProps> = ({ lang, state, onNavigate }) => {
  const isZh = lang === 'zh';
  const blackMarketUnlocked = state.day >= 2 || state.shopLevel >= 2 || state.playstyle === 'merchant';
  const labUnlocked = state.day >= 2 || state.shopLevel >= 2 || state.playstyle === 'alchemist';
  const bankUnlocked = true;

  const availableDeals = state.blackMarketOffers.filter((o) => !o.sold).length;

  const pins: Array<{
    screen: GameScreen;
    name: string;
    subtitle: string;
    unlocked: boolean;
    unlockHint: string;
    posClass: string;
  }> = [
    {
      screen: 'pawnshop',
      name: isZh ? '灵魂拍卖行' : 'Soul Pawnshop',
      subtitle: isZh ? '主柜台与每日访客接待' : 'Main counter & daily customers',
      unlocked: true,
      unlockHint: isZh ? '全天候营业' : 'Always Open',
      posClass: 'top-[18%] left-[12%]',
    },
    {
      screen: 'black_market',
      name: isZh ? '地狱黑市' : 'Hell Black Market',
      subtitle: isZh ? `今日走私稀缺货：${availableDeals} 件待拍` : `${availableDeals} rare deals today`,
      unlocked: blackMarketUnlocked,
      unlockHint: isZh ? '第 2 天或店铺 Lv.2 解锁' : 'Unlocks Day 2 or Shop Lv.2',
      posClass: 'top-[18%] right-[12%]',
    },
    {
      screen: 'fusion',
      name: isZh ? '缺陷研究实验室' : 'Defect Research Lab',
      subtitle: isZh ? '将性格缺陷熔铸为罕见奇美拉' : 'Combine flaws into rare hybrids',
      unlocked: labUnlocked,
      unlockHint: isZh ? '第 2 天或选择炼金师解锁' : 'Unlocks Day 2 or Alchemist',
      posClass: 'bottom-[16%] left-[14%]',
    },
    {
      screen: 'bank',
      name: isZh ? '恶魔银行' : 'Demon Bank',
      subtitle: isZh
        ? `借贷授信 (${state.debt}/${state.debtLimit}) 与恶魔委托`
        : `Loans, debt (${state.debt}/${state.debtLimit}) & contracts`,
      unlocked: bankUnlocked,
      unlockHint: isZh ? '全天候营业' : 'Always Open',
      posClass: 'bottom-[16%] right-[12%]',
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 max-w-[1360px] w-full mx-auto flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#d4a34b] font-semibold">
            {isZh ? '第四层商业街区指南' : 'Circle Four District Directory'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f2e8d5] mt-1">
            {isZh ? '地狱金融街区全图' : "Map of Hell's Financial Quarter"}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('upgrades')}
          className="px-4 py-2 rounded-lg bg-[#d4a34b] text-[#120b0e] font-bold text-xs cursor-pointer"
        >
          {isZh ? `店铺设施升级 (Lv.${state.shopLevel})` : `Shop Upgrades (Lv.${state.shopLevel})`}
        </button>
      </div>

      {/* Illustrated Interactive Map */}
      <div className="relative w-full aspect-[16/9] min-h-[240px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#d4a34b]/35 bg-[#160e12] shadow-2xl">
        <img
          src="/src/assets/images/hell_map_bg_1797153756104.jpg"
          alt={isZh ? '地狱商业街区手绘地图' : 'Illustrated map of Hell commercial district'}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-black/20" />

        {pins.map((pin) => (
          <button
            key={pin.screen}
            type="button"
            disabled={!pin.unlocked}
            onClick={() => onNavigate(pin.screen)}
            className={`hidden sm:block absolute ${pin.posClass} max-w-[235px] text-left rounded-xl border px-4 py-3 transition-transform hover:scale-[1.02] cursor-pointer disabled:cursor-not-allowed shadow-2xl ${
              pin.unlocked
                ? 'bg-[#1b1116]/95 border-[#d4a34b]/65 text-[#f2e8d5]'
                : 'bg-[#120b0e]/95 border-white/25 text-[#cbb9ad]'
            }`}
          >
            <div className={`font-display text-sm sm:text-base font-bold ${pin.unlocked ? 'text-[#d4a34b]' : 'text-[#cbb9ad]'}`}>
              {pin.name}
            </div>
            <div className="text-xs mt-0.5 leading-snug">
              {pin.unlocked ? pin.subtitle : pin.unlockHint}
            </div>
          </button>
        ))}
      </div>

      {/* Mobile Location Cards */}
      <div className="grid grid-cols-1 gap-2.5 sm:hidden">
        {pins.map((pin) => (
          <button
            key={`mob_${pin.screen}`}
            type="button"
            disabled={!pin.unlocked}
            onClick={() => onNavigate(pin.screen)}
            className={`text-left rounded-xl border px-4 py-3 cursor-pointer disabled:cursor-not-allowed ${
              pin.unlocked
                ? 'bg-[#1b1116] border-[#d4a34b]/55 text-[#f2e8d5]'
                : 'bg-[#120b0e] border-white/20 text-[#cbb9ad]'
            }`}
          >
            <div className="font-display text-sm font-bold text-[#d4a34b]">{pin.name}</div>
            <div className="text-xs mt-0.5">{pin.unlocked ? pin.subtitle : pin.unlockHint}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

