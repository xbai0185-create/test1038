import React from 'react';
import { translateDynamicText } from '../i18n';
import { getUsedStorageSlots } from '../systems/CurseSystem';
import { getMaxCapacity } from '../systems/GameManager';
import { GameScreen, GameState, Language } from '../types/game';

interface GameHUDProps {
  lang: Language;
  state: GameState;
  onNavigate: (screen: GameScreen) => void;
  onToggleLanguage: () => void;
  onOpenSettings: () => void;
  onReturnMenu: () => void;
  onDismissBanner: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  lang,
  state,
  onNavigate,
  onToggleLanguage,
  onOpenSettings,
  onReturnMenu,
  onDismissBanner,
}) => {
  const isZh = lang === 'zh';
  const usedSlots = getUsedStorageSlots(state.inventory);
  const maxSlots = getMaxCapacity(state);

  const stageLabel = isZh
    ? state.stage === 'morning'
      ? '晨间'
      : state.stage === 'business'
      ? '营业中'
      : '夜结'
    : state.stage;

  const navItems: Array<{ screen: GameScreen; label: string }> = isZh
    ? [
        { screen: 'pawnshop', label: '柜台' },
        { screen: 'inventory', label: `金库 (${state.inventory.length})` },
        { screen: 'market', label: '行情' },
        { screen: 'map', label: '地狱地图' },
        { screen: 'upgrades', label: '设施升级' },
        { screen: 'collection', label: '图鉴' },
      ]
    : [
        { screen: 'pawnshop', label: 'Counter' },
        { screen: 'inventory', label: `Vault (${state.inventory.length})` },
        { screen: 'market', label: 'Market' },
        { screen: 'map', label: 'Hell Map' },
        { screen: 'upgrades', label: 'Upgrades' },
        { screen: 'collection', label: 'Collection' },
      ];

  return (
    <div className="w-full shrink-0 border-b border-[#d4a34b]/25 bg-[#160d11]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Ledger Metrics Cluster */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="flex items-baseline gap-2">
            <span className="text-[11px] uppercase tracking-wider text-[#b5a399]">
              {isZh ? '天数' : 'Day'}
            </span>
            <span className="font-mono-num text-base font-semibold text-[#f2e8d5]">
              {state.day}/{state.maxDays}
            </span>
            <span className="text-xs text-[#d4a34b] capitalize">· {stageLabel}</span>
          </div>

          <div className="flex items-baseline gap-1.5">
            <span className="text-[11px] uppercase tracking-wider text-[#b5a399]">
              {isZh ? '魂币' : 'Coins'}
            </span>
            <span className="font-mono-num text-base font-semibold text-[#d4a34b]" data-testid="hud-coins">
              {state.coins}
            </span>
          </div>

          <div className="flex items-baseline gap-1.5">
            <span className="text-[11px] uppercase tracking-wider text-[#b5a399]">
              {isZh ? '房租' : 'Rent'}
            </span>
            <span
              className={`font-mono-num text-sm font-semibold ${
                state.coins < state.rentDue ? 'text-[#e05b5d]' : 'text-[#f2e8d5]'
              }`}
            >
              {state.rentDue}
            </span>
          </div>

          {state.debt > 0 && (
            <div className="flex items-baseline gap-1.5">
              <span className="text-[11px] uppercase tracking-wider text-[#e05b5d]">
                {isZh ? '欠债' : 'Debt'}
              </span>
              <span className="font-mono-num text-sm font-semibold text-[#e05b5d]">
                {state.debt}/{state.debtLimit}
              </span>
            </div>
          )}

          <div className="flex items-baseline gap-1.5">
            <span className="text-[11px] uppercase tracking-wider text-[#b5a399]">
              {isZh ? '声望' : 'Rep'}
            </span>
            <span className="font-mono-num text-sm font-semibold text-[#f2e8d5]">
              {state.reputation}/100
            </span>
          </div>

          <div className="hidden sm:flex items-baseline gap-1.5">
            <span className="text-[11px] uppercase tracking-wider text-[#b5a399]">
              {isZh ? '金库' : 'Vault'}
            </span>
            <span className="font-mono-num text-sm font-semibold text-[#f2e8d5]">
              {usedSlots}/{maxSlots}
            </span>
          </div>

          <div className="hidden lg:flex items-baseline gap-1.5 text-xs text-[#b5a399]">
            <span>{isZh ? `店铺 Lv.${state.shopLevel}` : `Shop Lv.${state.shopLevel}`}</span>
            {state.isDailyChallenge && (
              <span className="text-[#d4a34b]">{isZh ? '· 每日挑战' : '· Daily Seed'}</span>
            )}
          </div>
        </div>

        {/* Navigation Links + Utility */}
        <nav className="flex flex-wrap items-center gap-1.5" aria-label={isZh ? '店铺导航' : 'Shop Sections'}>
          {navItems.map((item) => {
            const active = state.screen === item.screen;
            return (
              <button
                key={item.screen}
                type="button"
                onClick={() => onNavigate(item.screen)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#d4a34b] text-[#120b0e]'
                    : 'bg-[#25171e] text-[#f2e8d5] hover:bg-[#33212a]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            data-testid="hud-lang-toggle"
            onClick={onToggleLanguage}
            className="px-2.5 py-1.5 rounded-md text-xs font-semibold bg-[#25171e] border border-[#d4a34b]/35 text-[#d4a34b] hover:bg-[#33212a] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isZh ? '中文 / EN' : 'EN / 中文'}
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            className="px-2.5 py-1.5 rounded-md text-xs font-medium bg-[#1f1318] text-[#b5a399] hover:text-[#f2e8d5] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isZh ? '设置' : 'Settings'}
          </button>
          <button
            type="button"
            onClick={onReturnMenu}
            className="px-2.5 py-1.5 rounded-md text-xs font-medium bg-[#1f1318] text-[#b5a399] hover:text-[#f2e8d5] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isZh ? '主菜单' : 'Menu'}
          </button>
        </nav>
      </div>

      {/* Streamer Moment Highlight Banner */}
      {state.streamerBanner && (
        <div
          className={`px-4 py-2 text-center text-xs sm:text-sm font-semibold flex items-center justify-center gap-4 border-t ${
            state.streamerBanner.tone === 'gold'
              ? 'bg-[#36260f] border-[#d4a34b]/60 text-[#fde68a]'
              : state.streamerBanner.tone === 'crimson'
              ? 'bg-[#3a1215] border-[#b83336]/60 text-[#fecaca]'
              : 'bg-[#172822] border-[#4d9a82]/60 text-[#a7f3d0]'
          }`}
        >
          <span>
            <strong className="font-display tracking-wide mr-2">
              {translateDynamicText(state.streamerBanner.title, lang)}
            </strong>
            {translateDynamicText(state.streamerBanner.subtitle, lang)}
          </span>
          <button
            type="button"
            onClick={onDismissBanner}
            className="px-2 py-0.5 rounded bg-black/30 hover:bg-black/50 text-xs cursor-pointer"
          >
            {isZh ? '收起' : 'Dismiss'}
          </button>
        </div>
      )}
    </div>
  );
};

