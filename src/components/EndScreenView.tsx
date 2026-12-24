import React from 'react';
import { ENDINGS } from '../data/upgrades';
import { localizeEnding, translateDynamicText } from '../i18n';
import { GameState, Language, MetaProgress } from '../types/game';

interface EndScreenViewProps {
  lang: Language;
  mode: 'victory' | 'gameover';
  state: GameState;
  meta: MetaProgress;
  onPlayAgain: () => void;
  onMainMenu: () => void;
  onOpenCollection: () => void;
}

export const EndScreenView: React.FC<EndScreenViewProps> = ({
  lang,
  mode,
  state,
  meta,
  onPlayAgain,
  onMainMenu,
  onOpenCollection,
}) => {
  const zh = lang === 'zh';
  const endingId = state.endingId ?? 'ending_a_richest';
  const ending = state.endingId ? ENDINGS[state.endingId] : ENDINGS.ending_a_richest;
  const locEnding = localizeEnding(endingId, ending, lang);
  const netWorth =
    state.coins - state.debt + state.inventory.reduce((acc, item) => acc + item.actualValue, 0);

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-10 flex items-center justify-center bg-[#0f090c]">
      <div className="w-full max-w-2xl rounded-2xl border border-[#d4a34b]/45 bg-[#1b1116] p-7 sm:p-9 flex flex-col gap-6 shadow-2xl text-center">
        <div>
          <div
            className={`text-xs uppercase tracking-[0.22em] font-semibold ${
              mode === 'victory' ? 'text-[#d4a34b]' : 'text-[#e05b5d]'
            }`}
          >
            {mode === 'victory'
              ? locEnding.code
              : zh
                ? '地狱查封令'
                : 'Foreclosure Notice'}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#f2e8d5] mt-2">
            {mode === 'victory'
              ? locEnding.title
              : zh
                ? '在第四层地狱破产清算'
                : 'Bankrupt in Circle Four'}
          </h2>
          <p className="text-sm text-[#d4a34b] mt-1">
            {mode === 'victory'
              ? locEnding.subtitle
              : zh
                ? '你柜台上的黄铜天平已被依法收缴。'
                : 'Your brass scales have been confiscated.'}
          </p>
        </div>

        <p className="text-sm sm:text-base text-[#f2e8d5] leading-relaxed max-w-xl mx-auto">
          {mode === 'victory'
            ? locEnding.description
            : translateDynamicText(state.gameOverReason ?? '', lang)}
        </p>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg bg-[#120b0e] p-3.5 border border-white/10">
            <div className="text-[11px] text-[#b5a399]">{zh ? '结余魂币' : 'Final Coins'}</div>
            <div className="font-mono-num text-xl font-bold text-[#d4a34b]">{state.coins}</div>
          </div>
          <div className="rounded-lg bg-[#120b0e] p-3.5 border border-white/10">
            <div className="text-[11px] text-[#b5a399]">{zh ? '最终净资产' : 'Net Worth'}</div>
            <div className="font-mono-num text-xl font-bold text-[#f2e8d5]">{netWorth}</div>
          </div>
          <div className="rounded-lg bg-[#120b0e] p-3.5 border border-white/10">
            <div className="text-[11px] text-[#b5a399]">{zh ? '灵魂印记' : 'Soul Marks'}</div>
            <div className="font-mono-num text-xl font-bold text-[#6cc4a7]">{meta.soulMarks}</div>
          </div>
        </div>

        {mode === 'victory' && (
          <div className="text-xs text-[#6cc4a7]">
            {zh
              ? `通关 7 天地狱试炼！额外奖励 +${ending.soulMarksReward} 枚灵魂印记！`
              : `+${ending.soulMarksReward} Soul Marks awarded for completing the 7-day trial!`}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            data-start="true"
            onClick={onPlayAgain}
            className="px-6 py-3 rounded-lg bg-[#d4a34b] hover:bg-[#e1b45f] text-[#120b0e] font-display font-bold uppercase tracking-wider text-sm cursor-pointer whitespace-nowrap"
          >
            {zh ? '再来一局' : 'Play Again'}
          </button>
          <button
            type="button"
            onClick={onOpenCollection}
            className="px-5 py-3 rounded-lg bg-[#25171e] hover:bg-[#33212a] text-[#f2e8d5] font-semibold text-sm border border-white/15 cursor-pointer whitespace-nowrap"
          >
            {zh ? '图鉴与天赋' : 'Collection & Perks'}
          </button>
          <button
            type="button"
            onClick={onMainMenu}
            className="px-5 py-3 rounded-lg bg-[#140d11] hover:bg-[#25171e] text-[#b5a399] hover:text-[#f2e8d5] text-sm cursor-pointer whitespace-nowrap"
          >
            {zh ? '返回主菜单' : 'Main Menu'}
          </button>
        </div>
      </div>
    </div>
  );
};
