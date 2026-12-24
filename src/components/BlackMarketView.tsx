import React from 'react';
import { CURSE_BY_ID } from '../data/curses';
import {
  localizeBlackMarketOffer,
  localizeOwnedItem,
  tCategory,
  tRarity,
} from '../i18n';
import { GameScreen, GameState, Language } from '../types/game';
import { ItemArtwork, RARITY_COLORS } from './ItemArtwork';

interface BlackMarketViewProps {
  lang: Language;
  state: GameState;
  toast: string | null;
  onBuyOffer: (offerId: string) => void;
  onNavigate: (screen: GameScreen) => void;
}

export const BlackMarketView: React.FC<BlackMarketViewProps> = ({
  lang,
  state,
  toast,
  onBuyOffer,
  onNavigate,
}) => {
  const zh = lang === 'zh';

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 max-w-[1360px] w-full mx-auto flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#d4a34b] font-semibold">
            {zh
              ? `幽暗提灯小巷 · 第 ${state.day} 天轮换`
              : `Lantern-Lit Alley · Day ${state.day} Rotation`}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f2e8d5] mt-1">
            {zh ? '地狱黑市' : 'Hell Black Market'}
          </h2>
          <p className="text-sm text-[#b5a399]">
            {zh
              ? '冥界大折扣走私的罕见奇葩缺陷。货物出门，概不退换。'
              : 'Smuggled rare flaws at steep underworld discounts. All sales final.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('map')}
          className="px-4 py-2 rounded-lg bg-[#25171e] hover:bg-[#33212a] text-xs font-semibold text-[#f2e8d5] cursor-pointer whitespace-nowrap"
        >
          {zh ? '返回地狱街区地图' : 'Back to Hell Map'}
        </button>
      </div>

      {toast && (
        <div className="rounded-lg border border-[#b83336]/60 bg-[#351317] px-4 py-2 text-xs sm:text-sm text-[#fecaca]">
          {toast}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {state.blackMarketOffers.map((offer) => {
          const item = offer.item;
          const locOffer = localizeBlackMarketOffer(offer, lang);
          const locItem = localizeOwnedItem(item, lang);
          const rarityStyle = RARITY_COLORS[item.rarity];
          const curse = item.curseId ? CURSE_BY_ID[item.curseId] : null;
          return (
            <div
              key={offer.offerId}
              className="rounded-xl border border-[#d4a34b]/25 bg-[#1b1116] p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="text-[11px] uppercase tracking-wider text-[#d4a34b]">
                  {locOffer.tagline}
                </div>
                <div className="flex items-start gap-3">
                  <ItemArtwork category={item.category} rarity={item.rarity} cursed={Boolean(curse)} />
                  <div className="min-w-0">
                    <div className="text-xs">
                      <span style={{ color: rarityStyle.text }} className="font-semibold">
                        {tRarity(item.rarity, lang)}
                      </span>
                      <span className="text-[#b5a399]"> · {tCategory(item.category, lang)}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#f2e8d5] leading-snug mt-0.5">
                      {locItem.name}
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-[#b5a399] leading-relaxed">{locItem.description}</p>
                <div className="rounded-md bg-[#120b0e] p-3 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-[#b5a399]">
                      {zh ? '预估内在价值' : 'Estimated Intrinsic Worth'}
                    </span>
                    <span className="font-mono-num text-[#f2e8d5]">
                      {item.actualValue} {zh ? '魂币' : 'SC'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#b5a399]">{zh ? '诅咒痕迹' : 'Curse Trace'}</span>
                    <span className={curse ? 'text-[#e05b5d]' : 'text-[#6cc4a7]'}>
                      {curse
                        ? zh
                          ? '疑似带有诅咒'
                          : 'Suspected Curse'
                        : zh
                          ? '看起来很干净'
                          : 'Looks Clean'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={offer.sold || state.coins < offer.price}
                onClick={() => onBuyOffer(offer.offerId)}
                className="w-full py-2.5 rounded-lg bg-[#d4a34b] hover:bg-[#e1b45f] disabled:opacity-45 text-[#120b0e] font-bold text-sm cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
              >
                {offer.sold
                  ? zh
                    ? '已售罄'
                    : 'Sold Out'
                  : zh
                    ? `${offer.price} 魂币立即拿下`
                    : `Buy for ${offer.price} SC`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
