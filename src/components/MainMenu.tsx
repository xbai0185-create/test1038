import React, { useEffect, useState } from 'react';
import { localizePlaystyle } from '../i18n';
import { getTodaySeedString } from '../systems/rng';
import { Language, MetaProgress, PlaystyleId } from '../types/game';
import { TitleEmblem } from './TitleEmblem';

interface MainMenuProps {
  lang: Language;
  hasSavedRun: boolean;
  savedRunDay: number | null;
  meta: MetaProgress;
  onToggleLanguage: () => void;
  onStartNewGame: (playstyle: PlaystyleId, isDailyChallenge: boolean) => void;
  onContinueGame: () => void;
  onOpenCollection: () => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  lang,
  hasSavedRun,
  savedRunDay,
  meta,
  onToggleLanguage,
  onStartNewGame,
  onContinueGame,
  onOpenCollection,
  onOpenSettings,
  onOpenCredits,
}) => {
  const [selectedStyle, setSelectedStyle] = useState<PlaystyleId>('merchant');
  const [dailyChallenge, setDailyChallenge] = useState(false);
  const isZh = lang === 'zh';

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onStartNewGame(selectedStyle, dailyChallenge);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onStartNewGame, selectedStyle, dailyChallenge]);

  const activeStyle = localizePlaystyle(selectedStyle, lang);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0f090c] flex flex-col justify-between">
      {/* Illustrated Key-Art Backdrop */}
      <div className="absolute inset-0">
        <img
          src="/src/assets/images/title_bg_1797153756492.jpg"
          alt={isZh ? '地狱灵魂当铺柜台与黄铜烛台' : 'Soul Pawnshop counter in Hell lit by brass candlesticks'}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(15,9,12,0.96) 0%, rgba(15,9,12,0.84) 44%, rgba(15,9,12,0.35) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f090c] via-transparent to-[#0f090c]/60" />
      </div>

      {/* Top-Right Language Switcher */}
      <div className="relative z-20 flex justify-end px-6 sm:px-12 lg:px-16 pt-5">
        <button
          type="button"
          data-testid="lang-toggle"
          onClick={onToggleLanguage}
          className="px-3.5 py-1.5 rounded-lg bg-[#1b1116]/90 hover:bg-[#2a1b22] border border-[#d4a34b]/45 text-xs font-semibold text-[#f2e8d5] transition-colors whitespace-nowrap cursor-pointer shadow-md"
        >
          {isZh ? '语言：中文 / EN' : 'Language: EN / 中文'}
        </button>
      </div>

      {/* Main Content Anchored in Left Negative-Space Third */}
      <main className="relative z-10 flex-1 flex items-center px-6 sm:px-12 lg:px-16 py-6">
        <div className="w-full max-w-xl flex flex-col gap-6">
          <TitleEmblem lang={lang} />

          {/* Playstyle Selector */}
          <div className="rounded-xl border border-[#d4a34b]/25 bg-[#1b1116]/90 p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-widest text-[#d4a34b] font-semibold">
                {isZh ? '选择当铺流派' : 'Select Broker Style'}
              </span>
              <span className="text-xs text-[#b5a399] font-mono-num">
                {isZh ? '灵魂印记' : 'Soul Marks'}: {meta.soulMarks}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label={isZh ? '选择当铺流派' : 'Broker Playstyle'}>
              {(['collector', 'merchant', 'alchemist'] as PlaystyleId[]).map((pid) => {
                const ps = localizePlaystyle(pid, lang);
                const active = selectedStyle === pid;
                return (
                  <button
                    key={pid}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedStyle(pid)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap border cursor-pointer ${
                      active
                        ? 'bg-[#d4a34b] text-[#120b0e] border-[#d4a34b]'
                        : 'bg-[#25171e] text-[#f2e8d5] border-[#d4a34b]/20 hover:border-[#d4a34b]/50'
                    }`}
                  >
                    {ps.name}
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-[#b5a399] leading-relaxed">
              <div className="text-[#f2e8d5] font-medium mb-1">{activeStyle.tagline}</div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[#d4a34b]/90">
                {activeStyle.bonuses.map((b, i) => (
                  <span key={i}>• {b}</span>
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between gap-3 pt-2 border-t border-white/10 cursor-pointer">
              <div>
                <span className="text-xs font-semibold text-[#f2e8d5] block">
                  {isZh ? `每日挑战种子 (${getTodaySeedString()})` : `Daily Challenge Seed (${getTodaySeedString()})`}
                </span>
                <span className="text-[11px] text-[#b5a399]">
                  {isZh
                    ? '今日全玩家共享同一套固定市场波动与访客队列'
                    : 'Fixed market & customer queue shared across all runs today'}
                </span>
              </div>
              <input
                type="checkbox"
                checked={dailyChallenge}
                onChange={(e) => setDailyChallenge(e.target.checked)}
                className="w-4 h-4 accent-[#d4a34b] cursor-pointer"
              />
            </label>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-col gap-3 max-w-sm">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                data-start="true"
                onClick={() => onStartNewGame(selectedStyle, dailyChallenge)}
                className="flex-1 min-w-[160px] px-6 py-3 rounded-lg bg-[#d4a34b] hover:bg-[#e1b45f] text-[#120b0e] font-display font-bold tracking-wider uppercase text-sm transition-transform active:scale-[0.99] whitespace-nowrap cursor-pointer shadow-lg"
              >
                {isZh ? '开始新营业' : 'New Game'}
              </button>

              {hasSavedRun && (
                <button
                  type="button"
                  onClick={onContinueGame}
                  className="flex-1 min-w-[150px] px-5 py-3 rounded-lg bg-[#25171e] hover:bg-[#322029] text-[#f2e8d5] border border-[#d4a34b]/50 font-display font-bold tracking-wider uppercase text-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  {isZh
                    ? `继续经营${savedRunDay ? ` (第 ${savedRunDay} 天)` : ''}`
                    : `Continue ${savedRunDay ? `(Day ${savedRunDay})` : ''}`}
                </button>
              )}
            </div>

            <div className="flex items-center gap-4 pt-1 text-sm">
              <button
                type="button"
                onClick={onOpenCollection}
                className="text-[#f2e8d5] hover:text-[#d4a34b] underline underline-offset-4 decoration-[#d4a34b]/40 transition-colors whitespace-nowrap cursor-pointer"
              >
                {isZh ? '藏品图鉴' : 'Collection'}
              </button>
              <span className="text-[#b5a399]/40" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenSettings}
                className="text-[#f2e8d5] hover:text-[#d4a34b] underline underline-offset-4 decoration-[#d4a34b]/40 transition-colors whitespace-nowrap cursor-pointer"
              >
                {isZh ? '系统设置' : 'Settings'}
              </button>
              <span className="text-[#b5a399]/40" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenCredits}
                className="text-[#f2e8d5] hover:text-[#d4a34b] underline underline-offset-4 decoration-[#d4a34b]/40 transition-colors whitespace-nowrap cursor-pointer"
              >
                {isZh ? '制作信息' : 'Credits'}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Flat Control Hint */}
      <footer className="relative z-10 px-6 sm:px-12 lg:px-16 pb-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#b5a399]">
        <span>
          {isZh
            ? '按 Enter 或 Space 开门营业 · 七日生存试炼 · 本地自动存档'
            : 'Press Enter or Space to open the shop · 7-Day Trial · Local Auto-Save'}
        </span>
        <span className="font-mono-num">
          {isZh
            ? `局数: ${meta.totalRuns} · 通关: ${meta.victories} · 结局: ${meta.unlockedEndingIds.length}/4`
            : `Runs: ${meta.totalRuns} · Victories: ${meta.victories} · Endings: ${meta.unlockedEndingIds.length}/4`}
        </span>
      </footer>
    </div>
  );
};

