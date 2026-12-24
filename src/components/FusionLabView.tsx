import React, { useState } from 'react';
import { FUSION_RECIPES } from '../data/fusions';
import {
  localizeFusion,
  localizeOwnedItem,
  tCategory,
  translateDynamicText,
  tRarity,
} from '../i18n';
import { summarizeActiveCurses } from '../systems/CurseSystem';
import {
  computeFusionSuccessChance,
  findMatchingRecipe,
  getFusionServiceCost,
} from '../systems/FusionSystem';
import { GameScreen, GameState, Language, MetaProgress } from '../types/game';
import { ItemArtwork } from './ItemArtwork';

interface FusionLabViewProps {
  lang: Language;
  state: GameState;
  meta: MetaProgress;
  toast: string | null;
  onSetSlots: (slotA: string | null, slotB: string | null) => void;
  onFuse: (slotA: string, slotB: string) => void;
  onNavigate: (screen: GameScreen) => void;
}

export const FusionLabView: React.FC<FusionLabViewProps> = ({
  lang,
  state,
  meta,
  toast,
  onSetSlots,
  onFuse,
  onNavigate,
}) => {
  const isZh = lang === 'zh';
  const scUnit = isZh ? '魂币' : 'SC';
  const [fusingAnim, setFusingAnim] = useState(false);

  const itemA = state.inventory.find((i) => i.instanceId === state.fusionSlotAId) ?? null;
  const itemB = state.inventory.find((i) => i.instanceId === state.fusionSlotBId) ?? null;
  const itemALoc = itemA ? localizeOwnedItem(itemA, lang) : null;
  const itemBLoc = itemB ? localizeOwnedItem(itemB, lang) : null;

  const fusionLv = state.upgrades['upg_fusion_cauldron'] ?? 0;
  const curseLv = state.upgrades['upg_curse_ward'] ?? 0;
  const curseSummary = summarizeActiveCurses(state.inventory, curseLv);

  const recipe = itemA && itemB ? findMatchingRecipe(itemA.defId, itemB.defId) : null;
  const recipeLoc = recipe ? localizeFusion(recipe, lang) : null;
  const serviceCost = itemA && itemB ? getFusionServiceCost(state.playstyle, itemA, itemB) : 0;
  const successChance =
    itemA && itemB
      ? computeFusionSuccessChance(recipe, fusionLv, state.playstyle, curseSummary.fusionFailureBonus)
      : 0;

  const handleSelect = (instanceId: string) => {
    if (state.fusionSlotAId === instanceId) {
      onSetSlots(null, state.fusionSlotBId);
      return;
    }
    if (state.fusionSlotBId === instanceId) {
      onSetSlots(state.fusionSlotAId, null);
      return;
    }
    if (!state.fusionSlotAId) {
      onSetSlots(instanceId, state.fusionSlotBId);
    } else if (!state.fusionSlotBId) {
      onSetSlots(state.fusionSlotAId, instanceId);
    } else {
      onSetSlots(instanceId, state.fusionSlotBId);
    }
  };

  const handleFuseClick = () => {
    if (!itemA || !itemB) return;
    setFusingAnim(true);
    window.setTimeout(() => {
      setFusingAnim(false);
      onFuse(itemA.instanceId, itemB.instanceId);
    }, 320);
  };

  const lastOutcomeItem = state.lastFusionOutcome?.item ?? null;
  const lastOutcomeItemLoc = lastOutcomeItem ? localizeOwnedItem(lastOutcomeItem, lang) : null;

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 max-w-[1360px] w-full mx-auto flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#d4a34b] font-semibold">
            {isZh ? '缺陷研究实验室' : 'Defect Research Laboratory'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f2e8d5] mt-1">
            {isZh ? '炼金缺陷融合台' : 'Alchemical Defect Fusion'}
          </h2>
          <p className="text-sm text-[#b5a399]">
            {isZh
              ? '将两件人性缺陷熔合为稀世奇美拉杰作。坩埚会消耗全部两件原料。'
              : 'Combine two defects into rare hybrid masterpieces. Both ingredients are consumed in the crucible.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('map')}
          className="px-4 py-2 rounded-lg bg-[#25171e] hover:bg-[#33212a] text-xs font-semibold text-[#f2e8d5] cursor-pointer"
        >
          {isZh ? '返回地狱地图' : 'Back to Hell Map'}
        </button>
      </div>

      {toast && (
        <div className="rounded-lg border border-[#b83336]/60 bg-[#351317] px-4 py-2 text-xs sm:text-sm text-[#fecaca]">
          {toast}
        </div>
      )}

      {/* Crucible Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-xl border border-[#d4a34b]/30 bg-[#1b1116] p-5 flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Slot A */}
            <div className="rounded-lg border border-dashed border-[#d4a34b]/40 bg-[#120b0e] p-4 min-h-[120px] flex flex-col justify-between">
              <div className="text-[11px] uppercase tracking-wider text-[#b5a399]">
                {isZh ? '素材槽 A' : 'Ingredient A'}
              </div>
              {itemA && itemALoc ? (
                <div className="flex items-center gap-3 my-2">
                  <ItemArtwork category={itemA.category} rarity={itemA.rarity} size="sm" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#f2e8d5] truncate">{itemALoc.name}</div>
                    <div className="text-xs text-[#b5a399] font-mono-num">
                      {itemA.actualValue} {scUnit}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-[#b5a399] my-3">
                  {isZh ? '请从下方金库列表中选择第一件藏品' : 'Select first item from your vault below'}
                </div>
              )}
              {itemA && (
                <button
                  type="button"
                  onClick={() => onSetSlots(null, state.fusionSlotBId)}
                  className="text-xs text-[#e05b5d] self-start cursor-pointer"
                >
                  {isZh ? '移出' : 'Remove'}
                </button>
              )}
            </div>

            {/* Slot B */}
            <div className="rounded-lg border border-dashed border-[#d4a34b]/40 bg-[#120b0e] p-4 min-h-[120px] flex flex-col justify-between">
              <div className="text-[11px] uppercase tracking-wider text-[#b5a399]">
                {isZh ? '素材槽 B' : 'Ingredient B'}
              </div>
              {itemB && itemBLoc ? (
                <div className="flex items-center gap-3 my-2">
                  <ItemArtwork category={itemB.category} rarity={itemB.rarity} size="sm" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#f2e8d5] truncate">{itemBLoc.name}</div>
                    <div className="text-xs text-[#b5a399] font-mono-num">
                      {itemB.actualValue} {scUnit}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-[#b5a399] my-3">
                  {isZh ? '请从下方金库列表中选择第二件藏品' : 'Select second item from your vault below'}
                </div>
              )}
              {itemB && (
                <button
                  type="button"
                  onClick={() => onSetSlots(state.fusionSlotAId, null)}
                  className="text-xs text-[#e05b5d] self-start cursor-pointer"
                >
                  {isZh ? '移出' : 'Remove'}
                </button>
              )}
            </div>
          </div>

          {/* Preview & Fuse Button */}
          <div className="rounded-lg bg-[#25171e] p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 text-xs">
              {itemA && itemB ? (
                <>
                  <div className="text-sm font-semibold text-[#f2e8d5]">
                    {recipeLoc
                      ? isZh
                        ? `匹配配方：${recipeLoc.name}`
                        : `Known Formula: ${recipeLoc.name}`
                      : isZh
                      ? '实验性奇美拉自由合成'
                      : 'Experimental Chimera Synthesis'}
                  </div>
                  <div className="text-[#b5a399]">
                    {isZh ? '成功率：' : 'Success Rate: '}
                    <span className="font-mono-num text-[#6cc4a7]">{successChance}%</span> ·{' '}
                    {isZh ? '催化剂费用：' : 'Catalyst Cost: '}
                    <span className="font-mono-num text-[#d4a34b]">
                      {serviceCost} {scUnit}
                    </span>
                  </div>
                </>
              ) : (
                <div className="text-[#b5a399]">
                  {isZh ? '往坩埚中放入两件藏品以预览合成结果。' : 'Place two items into the crucible to preview outcome.'}
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={!itemA || !itemB || state.coins < serviceCost || fusingAnim}
              onClick={handleFuseClick}
              className={`px-6 py-2.5 rounded-lg bg-[#d4a34b] hover:bg-[#e1b45f] disabled:opacity-45 text-[#120b0e] font-display font-bold text-sm uppercase tracking-wider cursor-pointer disabled:cursor-not-allowed ${
                fusingAnim ? 'animate-fusion-pulse' : ''
              }`}
            >
              {fusingAnim
                ? isZh
                  ? '炼金转化中…'
                  : 'Transmuting...'
                : isZh
                ? '开始融合缺陷'
                : 'Fuse Defects'}
            </button>
          </div>

          {/* Last Fusion Result */}
          {state.lastFusionOutcome && (
            <div
              className={`rounded-lg p-4 border text-sm ${
                state.lastFusionOutcome.success
                  ? 'bg-[#15251f] border-[#4d9a82]/50 text-[#d1fae5]'
                  : 'bg-[#2e1316] border-[#b83336]/50 text-[#fecaca]'
              }`}
            >
              <div className="font-bold">
                {translateDynamicText(state.lastFusionOutcome.message, lang)}
              </div>
              {lastOutcomeItem && lastOutcomeItemLoc && (
                <div className="text-xs mt-1 font-mono-num">
                  {isZh
                    ? `产物：${lastOutcomeItemLoc.name}（${tRarity(lastOutcomeItem.rarity, lang)}）· 价值 ${lastOutcomeItem.actualValue} 魂币`
                    : `Created: ${lastOutcomeItemLoc.name} (${lastOutcomeItem.rarity}) · Worth ${lastOutcomeItem.actualValue} SC`}
                </div>
              )}
            </div>
          )}

          {/* Vault Picker */}
          <div>
            <div className="text-xs uppercase tracking-wider text-[#b5a399] mb-2">
              {isZh ? `你的金库（共 ${state.inventory.length} 件）` : `Your Vault (${state.inventory.length} items)`}
            </div>
            {state.inventory.length < 2 ? (
              <p className="text-xs text-[#b5a399]">
                {isZh
                  ? '金库内至少需要持有 2 件藏品才能进行缺陷融合。'
                  : 'You need at least 2 items in your vault to run a fusion.'}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto pr-1">
                {state.inventory.map((item) => {
                  const selected =
                    item.instanceId === state.fusionSlotAId || item.instanceId === state.fusionSlotBId;
                  const itemLoc = localizeOwnedItem(item, lang);
                  return (
                    <button
                      key={item.instanceId}
                      type="button"
                      onClick={() => handleSelect(item.instanceId)}
                      className={`text-left rounded-lg p-3 border flex items-center gap-3 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#332418] border-[#d4a34b]'
                          : 'bg-[#120b0e] border-white/10 hover:border-[#d4a34b]/40'
                      }`}
                    >
                      <ItemArtwork category={item.category} rarity={item.rarity} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-[#f2e8d5] truncate">{itemLoc.name}</div>
                        <div className="text-[11px] text-[#b5a399] font-mono-num">
                          {tCategory(item.category, lang)} · {item.actualValue} {scUnit}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Recipe Ledger Sidebar */}
        <aside className="lg:col-span-5 rounded-xl border border-white/10 bg-[#1b1116] p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-[#f2e8d5]">
              {isZh ? '已知炼金配方线索' : 'Known Formula Hints'}
            </h3>
            <span className="text-xs font-mono-num text-[#d4a34b]">
              {isZh
                ? `已解锁 ${meta.discoveredRecipeIds.length}/${FUSION_RECIPES.length}`
                : `${meta.discoveredRecipeIds.length}/${FUSION_RECIPES.length} Discovered`}
            </span>
          </div>
          <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1 text-xs">
            {FUSION_RECIPES.slice(0, 14).map((r) => {
              const found = meta.discoveredRecipeIds.includes(r.id);
              const rLoc = localizeFusion(r, lang);
              return (
                <div
                  key={r.id}
                  className={`rounded-lg p-3 border ${
                    found
                      ? 'bg-[#16231f] border-[#4d9a82]/40 text-[#d1fae5]'
                      : 'bg-[#120b0e] border-white/10 text-[#b5a399]'
                  }`}
                >
                  <div className="font-semibold text-[#f2e8d5]">{rLoc.name}</div>
                  <div className="mt-0.5">{rLoc.description}</div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};

