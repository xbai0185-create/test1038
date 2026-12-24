import React, { useMemo, useState } from 'react';
import { CURSE_BY_ID } from '../data/curses';
import { localizeCurse, localizeOwnedItem, tCategory, tRarity } from '../i18n';
import { summarizeActiveCurses, getUsedStorageSlots } from '../systems/CurseSystem';
import { getSellPrice } from '../systems/EconomySystem';
import { getMaxCapacity } from '../systems/GameManager';
import { ALL_CATEGORIES } from '../systems/MarketSystem';
import { CollateralCategory, GameScreen, GameState, Language, OwnedItem, Rarity } from '../types/game';
import { ItemArtwork, RARITY_COLORS } from './ItemArtwork';

interface InventoryViewProps {
  lang: Language;
  state: GameState;
  onSellItem: (instanceId: string) => void;
  onSelectForFusion: (instanceId: string) => void;
  onNavigate: (screen: GameScreen) => void;
}

const RARITY_ORDER: Record<Rarity, number> = {
  Common: 1,
  Uncommon: 2,
  Rare: 3,
  Epic: 4,
  Legendary: 5,
};

export const InventoryView: React.FC<InventoryViewProps> = ({
  lang,
  state,
  onSellItem,
  onSelectForFusion,
  onNavigate,
}) => {
  const isZh = lang === 'zh';
  const scUnit = isZh ? '魂币' : 'SC';
  const [sortBy, setSortBy] = useState<'value' | 'name' | 'rarity' | 'category'>('value');
  const [filterCat, setFilterCat] = useState<CollateralCategory | 'ALL' | 'CURSED'>('ALL');
  const [selectedItem, setSelectedItem] = useState<OwnedItem | null>(null);

  const curseLv = state.upgrades['upg_curse_ward'] ?? 0;
  const curseSummary = summarizeActiveCurses(state.inventory, curseLv);
  const usedSlots = getUsedStorageSlots(state.inventory);
  const maxSlots = getMaxCapacity(state);

  const itemsWithPrices = useMemo(() => {
    return state.inventory
      .filter((item) => {
        if (filterCat === 'ALL') return true;
        if (filterCat === 'CURSED') return Boolean(item.curseId);
        return item.category === filterCat;
      })
      .map((item) => {
        const catPenalty = curseSummary.marketPenalties[item.category] ?? 0;
        const sellPrice = getSellPrice(
          state,
          item,
          catPenalty + (curseSummary.sellBonusPct ? -curseSummary.sellBonusPct : 0)
        );
        return { item, sellPrice };
      })
      .sort((a, b) => {
        if (sortBy === 'name') {
          return localizeOwnedItem(a.item, lang).name.localeCompare(localizeOwnedItem(b.item, lang).name);
        }
        if (sortBy === 'category') return a.item.category.localeCompare(b.item.category);
        if (sortBy === 'rarity') return RARITY_ORDER[b.item.rarity] - RARITY_ORDER[a.item.rarity];
        return b.sellPrice - a.sellPrice;
      });
  }, [state, filterCat, sortBy, curseSummary, lang]);

  const selectedLoc = selectedItem ? localizeOwnedItem(selectedItem, lang) : null;

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 max-w-[1360px] w-full mx-auto flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f2e8d5]">
            {isZh ? '黑曜石金库库存' : 'Obsidian Vault Inventory'}
          </h2>
          <p className="text-sm text-[#b5a399] mt-0.5">
            {isZh ? '库房占用：' : 'Storage: '}
            <span className="font-mono-num text-[#f2e8d5]">{usedSlots}/{maxSlots}</span>{' '}
            {isZh
              ? '格 · 可趁热门行情高价变现，或送两件缺陷进实验室融合。'
              : 'slots · Sell into hot Market cycles or send two defects to the Fusion Lab.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="text-xs text-[#b5a399] flex items-center gap-2">
            {isZh ? '筛选' : 'Filter'}
            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value as CollateralCategory | 'ALL' | 'CURSED')}
              className="px-2.5 py-1.5 rounded-md bg-[#25171e] border border-white/15 text-xs text-[#f2e8d5]"
            >
              <option value="ALL">{isZh ? '全部分类' : 'All Categories'}</option>
              <option value="CURSED">{isZh ? '仅看带诅咒' : 'Cursed Only'}</option>
              {ALL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {tCategory(c, lang)}
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs text-[#b5a399] flex items-center gap-2">
            {isZh ? '排序' : 'Sort'}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'value' | 'name' | 'rarity' | 'category')}
              className="px-2.5 py-1.5 rounded-md bg-[#25171e] border border-white/15 text-xs text-[#f2e8d5]"
            >
              <option value="value">{isZh ? '当前市场价' : 'Market Value'}</option>
              <option value="rarity">{isZh ? '稀有度' : 'Rarity'}</option>
              <option value="category">{isZh ? '分类' : 'Category'}</option>
              <option value="name">{isZh ? '名称' : 'Name'}</option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => onNavigate('upgrades')}
            className="px-3.5 py-1.5 rounded-md bg-[#25171e] hover:bg-[#33212a] text-xs font-semibold text-[#d4a34b] border border-[#d4a34b]/30 cursor-pointer whitespace-nowrap"
          >
            {isZh ? '扩建金库' : 'Expand Storage'}
          </button>
        </div>
      </div>

      {curseSummary.curseCount > 0 && (
        <div className="rounded-lg bg-[#2e1316] border border-[#b83336]/45 px-4 py-3 text-xs sm:text-sm text-[#fecaca] flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong>
              {isZh
                ? `库房内共有 ${curseSummary.curseCount} 道活跃诅咒：`
                : `${curseSummary.curseCount} Active Vault Curse(s): `}
            </strong>
            {curseSummary.dailyCoinLoss > 0 &&
              (isZh ? `每晚流失 ${curseSummary.dailyCoinLoss} 魂币 · ` : `-${curseSummary.dailyCoinLoss} SC/night · `)}
            {curseSummary.extraStorageSlots > 0 &&
              (isZh ? `额外占用 ${curseSummary.extraStorageSlots} 格仓位 · ` : `+${curseSummary.extraStorageSlots} extra slots used · `)}
            {curseSummary.reputationDrain > 0 &&
              (isZh ? `每晚损耗 ${curseSummary.reputationDrain} 声望 · ` : `-${curseSummary.reputationDrain} Rep/night · `)}
            {isZh
              ? '可前往恶魔银行净化或直接卖掉对应藏品。'
              : 'Cleanse curses at the Demon Bank or sell the cursed item.'}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('bank')}
            className="px-3 py-1 rounded bg-black/35 hover:bg-black/55 text-xs font-semibold text-[#f2e8d5] cursor-pointer"
          >
            {isZh ? '前往恶魔银行' : 'Visit Demon Bank'}
          </button>
        </div>
      )}

      {itemsWithPrices.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-[#1b1116] p-10 text-center">
          <p className="text-[#b5a399] mb-4">
            {isZh ? '当前筛选条件下，金库货架空空如也。' : 'Your vault shelves are currently bare for this filter.'}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('pawnshop')}
            className="px-5 py-2.5 rounded-lg bg-[#d4a34b] text-[#120b0e] font-bold text-sm cursor-pointer"
          >
            {isZh ? '返回典当柜台' : 'Return to Pawnshop Counter'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {itemsWithPrices.map(({ item, sellPrice }) => {
            const rarityStyle = RARITY_COLORS[item.rarity];
            const itemLoc = localizeOwnedItem(item, lang);
            const curse = item.curseId ? CURSE_BY_ID[item.curseId] : null;
            const curseLoc = curse ? localizeCurse(curse, lang) : null;
            const profit = item.purchasePrice > 0 ? sellPrice - item.purchasePrice : sellPrice;
            return (
              <article
                key={item.instanceId}
                className="rounded-xl border bg-[#1b1116] p-4 flex flex-col justify-between gap-4"
                style={{ borderColor: curse ? 'rgba(184,51,54,0.5)' : 'rgba(212,163,75,0.22)' }}
              >
                <div className="flex items-start gap-3.5">
                  <ItemArtwork category={item.category} rarity={item.rarity} cursed={Boolean(curse)} size="md" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold" style={{ color: rarityStyle.text }}>
                        {tRarity(item.rarity, lang)}
                      </span>
                      <span className="text-[#b5a399]">· {tCategory(item.category, lang)}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#f2e8d5] leading-snug mt-0.5">
                      {itemLoc.name}
                    </h3>
                    <p className="text-xs text-[#b5a399] mt-1 line-clamp-2">{itemLoc.description}</p>
                  </div>
                </div>

                {curseLoc && (
                  <div className="rounded-md bg-[#2a1215] px-3 py-2 text-xs text-[#fca5a5]">
                    <strong>{isZh ? `诅咒 — ${curseLoc.name}：` : `Curse — ${curseLoc.name}: `}</strong>
                    {curseLoc.description}
                  </div>
                )}

                <div className="flex items-center justify-between text-xs border-t border-white/10 pt-3">
                  <div>
                    <div className="text-[#b5a399]">{isZh ? '当前转售价' : 'Current Resale'}</div>
                    <div className="font-mono-num text-base font-bold text-[#d4a34b]">
                      {sellPrice} {scUnit}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[#b5a399]">
                      {item.purchasePrice > 0
                        ? isZh
                          ? `成本 ${item.purchasePrice} 魂币`
                          : `Paid ${item.purchasePrice} SC`
                        : isZh
                        ? '奇遇/合成所得'
                        : 'Acquired'}
                    </div>
                    <div
                      className={`font-mono-num font-semibold ${
                        profit >= 0 ? 'text-[#6cc4a7]' : 'text-[#e05b5d]'
                      }`}
                    >
                      {profit >= 0 ? `+${profit} ${scUnit}` : `${profit} ${scUnit}`}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onSellItem(item.instanceId)}
                    className="flex-1 px-3 py-2 rounded-lg bg-[#d4a34b] hover:bg-[#e1b45f] text-[#120b0e] font-bold text-xs cursor-pointer whitespace-nowrap"
                  >
                    {isZh ? `出售 (${sellPrice} 魂币)` : `Sell (${sellPrice} SC)`}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectForFusion(item.instanceId)}
                    className="px-3 py-2 rounded-lg bg-[#25171e] hover:bg-[#33212a] text-[#f2e8d5] text-xs font-semibold border border-white/10 cursor-pointer whitespace-nowrap"
                  >
                    {isZh ? '送去合成' : 'Fuse'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="px-3 py-2 rounded-lg bg-[#140d11] hover:bg-[#25171e] text-[#b5a399] hover:text-[#f2e8d5] text-xs cursor-pointer whitespace-nowrap"
                  >
                    {isZh ? '详情' : 'Inspect'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Inspect Modal */}
      {selectedItem && selectedLoc && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedLoc.name}
        >
          <div className="w-full max-w-lg rounded-xl border border-[#d4a34b]/40 bg-[#1b1116] p-6 flex flex-col gap-4">
            <div className="flex items-start gap-4">
              <ItemArtwork
                category={selectedItem.category}
                rarity={selectedItem.rarity}
                cursed={Boolean(selectedItem.curseId)}
                size="lg"
              />
              <div>
                <div className="text-xs text-[#d4a34b]">
                  {tRarity(selectedItem.rarity, lang)} · {tCategory(selectedItem.category, lang)}
                </div>
                <h3 className="font-display text-xl font-bold text-[#f2e8d5] mt-1">{selectedLoc.name}</h3>
                <p className="text-sm text-[#b5a399] mt-1">{selectedLoc.description}</p>
              </div>
            </div>
            <div className="rounded-lg bg-[#120b0e] p-4 text-xs space-y-1.5 text-[#f2e8d5]">
              <div>
                <strong className="text-[#d4a399]">{isZh ? '趣闻：' : 'Flavor:'}</strong>{' '}
                {selectedLoc.flavorText}
              </div>
              <div>
                <strong className="text-[#d4a399]">{isZh ? '特性：' : 'Effect:'}</strong>{' '}
                {selectedLoc.specialEffect}
              </div>
              <div>
                <strong className="text-[#d4a399]">{isZh ? '真实底价：' : 'Intrinsic Value:'}</strong>{' '}
                <span className="font-mono-num">{selectedItem.actualValue} {scUnit}</span>{' '}
                {isZh
                  ? `(市场敏感度 ${selectedItem.marketSensitivity}x)`
                  : `(Sensitivity ${selectedItem.marketSensitivity}x)`}
              </div>
              {selectedLoc.fromCustomerName && (
                <div>
                  <strong className="text-[#d4a399]">{isZh ? '来源：' : 'Source:'}</strong>{' '}
                  {selectedLoc.fromCustomerName} ({isZh ? `第 ${selectedItem.acquiredDay} 天` : `Day ${selectedItem.acquiredDay}`})
                </div>
              )}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-5 py-2 rounded-lg bg-[#d4a34b] text-[#120b0e] font-bold text-xs cursor-pointer"
              >
                {isZh ? '关闭' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

