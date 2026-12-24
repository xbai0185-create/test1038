import React, { useState } from 'react';
import { COLLATERALS } from '../data/collaterals';
import { CURSES } from '../data/curses';
import { CUSTOMERS } from '../data/customers';
import { FUSION_RECIPES } from '../data/fusions';
import { ENDINGS, META_PERKS } from '../data/upgrades';
import {
  localizeCollateralDef,
  localizeCurse,
  localizeCustomerTemplate,
  localizeEnding,
  localizeFusion,
  localizeMetaPerk,
  tCategory,
  tCurseCategory,
  tIdentity,
  tPersonality,
  tRarity,
} from '../i18n';
import { EndingId, Language, MetaProgress } from '../types/game';
import { ItemArtwork } from './ItemArtwork';

interface CollectionViewProps {
  lang: Language;
  meta: MetaProgress;
  inRun: boolean;
  onBuyPerk: (perkId: string) => void;
  onBack: () => void;
}

type TabId = 'items' | 'curses' | 'recipes' | 'customers' | 'endings' | 'perks';

export const CollectionView: React.FC<CollectionViewProps> = ({
  lang,
  meta,
  inRun,
  onBuyPerk,
  onBack,
}) => {
  const [tab, setTab] = useState<TabId>('items');
  const zh = lang === 'zh';

  const totalEntries =
    COLLATERALS.length +
    CURSES.length +
    FUSION_RECIPES.length +
    CUSTOMERS.length +
    Object.keys(ENDINGS).length;

  const discoveredTotal =
    meta.discoveredItemIds.length +
    meta.discoveredCurseIds.length +
    meta.discoveredRecipeIds.length +
    meta.encounteredCustomerIds.length +
    meta.unlockedEndingIds.length;

  const completionPct = Math.round((discoveredTotal / Math.max(1, totalEntries)) * 100);

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 max-w-[1360px] w-full mx-auto flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#d4a34b] font-semibold">
            {zh
              ? `冥界档案库 · 总收集度 ${completionPct}%`
              : `Infernal Archive · ${completionPct}% Complete`}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f2e8d5] mt-1">
            {zh ? '藏品图鉴与灵魂印记' : 'Collection Encyclopedia & Soul Marks'}
          </h2>
          <p className="text-sm text-[#b5a399]">
            {zh ? '可用灵魂印记：' : 'Available Soul Marks: '}
            <strong className="font-mono-num text-[#d4a34b]">{meta.soulMarks}</strong> ·{' '}
            {zh ? '历史最高净资产：' : 'Best Net Worth: '}
            <strong className="font-mono-num text-[#f2e8d5]">
              {meta.bestNetWorth} {zh ? '魂币' : 'SC'}
            </strong>
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 rounded-lg bg-[#d4a34b] text-[#120b0e] font-bold text-xs cursor-pointer whitespace-nowrap"
        >
          {inRun
            ? zh
              ? '返回当铺'
              : 'Back to Shop'
            : zh
              ? '返回主菜单'
              : 'Back to Menu'}
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['items', `${zh ? '奇葩抵押品' : 'Collateral'} (${meta.discoveredItemIds.length}/${COLLATERALS.length})`],
            ['curses', `${zh ? '暗藏诅咒' : 'Curses'} (${meta.discoveredCurseIds.length}/${CURSES.length})`],
            ['recipes', `${zh ? '合成配方' : 'Recipes'} (${meta.discoveredRecipeIds.length}/${FUSION_RECIPES.length})`],
            ['customers', `${zh ? '往来奇客' : 'Customers'} (${meta.encounteredCustomerIds.length}/${CUSTOMERS.length})`],
            ['endings', `${zh ? '结局档案馆' : 'Endings'} (${meta.unlockedEndingIds.length}/4)`],
            ['perks', `${zh ? '灵魂印记天赋' : 'Soul Mark Perks'} (${meta.unlockedPerkIds.length}/${META_PERKS.length})`],
          ] as Array<[TabId, string]>
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
              tab === id
                ? 'bg-[#d4a34b] text-[#120b0e]'
                : 'bg-[#25171e] text-[#f2e8d5] hover:bg-[#33212a]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'items' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {COLLATERALS.map((c) => {
            const seen = meta.discoveredItemIds.includes(c.id);
            const loc = localizeCollateralDef(c, lang);
            return (
              <div
                key={c.id}
                className={`rounded-lg border p-3.5 flex items-start gap-3 ${
                  seen ? 'bg-[#1b1116] border-[#d4a34b]/25' : 'bg-[#120b0e] border-white/5 opacity-60'
                }`}
              >
                <ItemArtwork category={c.category} rarity={c.rarity} size="sm" />
                <div className="min-w-0">
                  <div className="text-[11px] text-[#d4a34b]">
                    {tRarity(c.rarity, lang)} · {tCategory(c.category, lang)}
                  </div>
                  <div className="font-display text-sm font-bold text-[#f2e8d5]">
                    {seen ? loc.name : zh ? '未收录的抵押品' : 'Undiscovered Collateral'}
                  </div>
                  <p className="text-xs text-[#b5a399] mt-0.5">
                    {seen
                      ? loc.description
                      : zh
                        ? '在一轮营业中收购或鉴识这件人类缺陷即可解锁图鉴。'
                        : 'Acquire or inspect this flaw during a run to catalog it.'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'curses' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CURSES.map((c) => {
            const seen = meta.discoveredCurseIds.includes(c.id);
            const loc = localizeCurse(c, lang);
            return (
              <div
                key={c.id}
                className={`rounded-lg border p-4 ${
                  seen ? 'bg-[#1b1116] border-[#b83336]/35' : 'bg-[#120b0e] border-white/5 opacity-60'
                }`}
              >
                <div className="text-[11px] text-[#fca5a5]">
                  {tCurseCategory(c.category, lang)} · {zh ? `烈度 ${c.severity}` : `Severity ${c.severity}`}
                </div>
                <div className="font-display text-sm font-bold text-[#f2e8d5] mt-0.5">
                  {seen ? loc.name : zh ? '未知诅咒' : 'Unknown Curse'}
                </div>
                <p className="text-xs text-[#b5a399] mt-1">
                  {seen
                    ? loc.description
                    : zh
                      ? '查验或误收带有该邪祟的物品即可记录此诅咒。'
                      : 'Scan or acquire a cursed item to document this hex.'}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'recipes' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {FUSION_RECIPES.map((r) => {
            const seen = meta.discoveredRecipeIds.includes(r.id);
            const loc = localizeFusion(r, lang);
            return (
              <div
                key={r.id}
                className={`rounded-lg border p-4 ${
                  seen ? 'bg-[#16231f] border-[#4d9a82]/40' : 'bg-[#120b0e] border-white/10 opacity-70'
                }`}
              >
                <div className="font-display text-base font-bold text-[#f2e8d5]">
                  {seen ? loc.name : zh ? '未解锁炼金配方' : 'Locked Alchemical Formula'}
                </div>
                <p className="text-xs text-[#b5a399] mt-1">{loc.description}</p>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'customers' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CUSTOMERS.map((cust) => {
            const seen = meta.encounteredCustomerIds.includes(cust.id);
            const loc = localizeCustomerTemplate(cust, lang);
            return (
              <div
                key={cust.id}
                className={`rounded-lg border p-4 ${
                  seen ? 'bg-[#1b1116] border-[#d4a34b]/25' : 'bg-[#120b0e] border-white/5 opacity-60'
                }`}
              >
                <div className="text-[11px] text-[#d4a34b]">
                  {tIdentity(cust.identity, lang)} · {tPersonality(cust.personality, lang)}
                </div>
                <div className="font-display text-base font-bold text-[#f2e8d5] mt-0.5">
                  {seen ? loc.name : zh ? '未曾谋面的访客' : 'Unmet Visitor'}
                </div>
                <p className="text-xs text-[#b5a399] mt-1">
                  {seen
                    ? `${loc.title} — ${loc.specialTrait}`
                    : zh
                      ? '接待更多登门顾客即可邂逅这位特殊客人。'
                      : 'Serve more customers to meet this visitor.'}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'endings' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(Object.keys(ENDINGS) as EndingId[]).map((eid) => {
            const e = ENDINGS[eid];
            const loc = localizeEnding(eid, e, lang);
            const unlocked = meta.unlockedEndingIds.includes(eid);
            return (
              <div
                key={eid}
                className={`rounded-xl border p-5 ${
                  unlocked ? 'bg-[#1b1116] border-[#d4a34b]/50' : 'bg-[#120b0e] border-white/10 opacity-65'
                }`}
              >
                <div className="text-xs text-[#d4a34b] font-semibold">{loc.code}</div>
                <h3 className="font-display text-xl font-bold text-[#f2e8d5] mt-1">
                  {unlocked ? loc.title : zh ? '未解锁结局' : 'Locked Ending'}
                </h3>
                <p className="text-xs text-[#b5a399] mt-2 leading-relaxed">
                  {unlocked
                    ? loc.description
                    : zh
                      ? '以不同流派或经营策略撑过完整 7 天营业即可解锁。'
                      : 'Survive all 7 days with a distinct broker strategy to unlock.'}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'perks' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {META_PERKS.map((perk) => {
            const owned = meta.unlockedPerkIds.includes(perk.id);
            const loc = localizeMetaPerk(perk.id, perk.name, perk.description, lang);
            return (
              <div
                key={perk.id}
                className="rounded-xl border border-[#d4a34b]/30 bg-[#1b1116] p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-[#f2e8d5]">{loc.name}</h3>
                  <p className="text-xs text-[#b5a399] mt-1">{loc.description}</p>
                </div>
                <button
                  type="button"
                  disabled={owned || meta.soulMarks < perk.cost}
                  onClick={() => onBuyPerk(perk.id)}
                  className="px-4 py-2 rounded-lg bg-[#d4a34b] hover:bg-[#e1b45f] disabled:opacity-45 text-[#120b0e] font-bold text-xs shrink-0 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {owned
                    ? zh
                      ? '已解锁'
                      : 'Unlocked'
                    : zh
                      ? `解锁 (${perk.cost} 印记)`
                      : `Unlock (${perk.cost} Marks)`}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
