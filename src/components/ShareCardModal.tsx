import React, { useState } from 'react';
import { localizeShareCard } from '../i18n';
import { Language, ShareCardData } from '../types/game';

interface ShareCardModalProps {
  lang: Language;
  card: ShareCardData;
  onClose: () => void;
}

export const ShareCardModal: React.FC<ShareCardModalProps> = ({ lang, card, onClose }) => {
  const [copied, setCopied] = useState(false);
  const zh = lang === 'zh';
  const loc = localizeShareCard(card, lang);

  const shareText = zh
    ? [
        '灵魂拍卖行：只收奇葩抵押品',
        loc.headline,
        `抵押物品：${loc.itemName}`,
        `收购出价：${loc.purchasePrice} 魂币`,
        `真实价值：${loc.actualValue} 魂币`,
        `暗藏诅咒：${loc.curseText}`,
        `成交战果：${loc.verdict}`,
      ].join('\n')
    : [
        'SOUL PAWNSHOP: WEIRD COLLATERALS',
        loc.headline,
        `ITEM: ${loc.itemName}`,
        `PURCHASE PRICE: ${loc.purchasePrice} SOUL COINS`,
        `ACTUAL VALUE: ${loc.actualValue} SOUL COINS`,
        `HIDDEN CURSE: ${loc.curseText}`,
        `RESULT: ${loc.verdict}`,
      ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure in restricted iframes
    }
  };

  const handleDownloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#140c10';
    ctx.fillRect(0, 0, 720, 480);

    ctx.strokeStyle = '#d4a34b';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 680, 440);

    ctx.fillStyle = '#d4a34b';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText(
      zh ? `灵魂拍卖行 · 第 ${loc.day} 天` : `SOUL PAWNSHOP · DAY ${loc.day}`,
      48,
      66
    );

    ctx.fillStyle = '#e05b5d';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.fillText(loc.headline, 48, 112);

    ctx.fillStyle = '#f2e8d5';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(
      zh ? `抵押物：${loc.itemName.slice(0, 28)}` : `ITEM: ${loc.itemName.slice(0, 42)}`,
      48,
      175
    );

    ctx.fillStyle = '#d4a34b';
    ctx.font = '18px monospace';
    ctx.fillText(
      zh
        ? `收购价：${loc.purchasePrice} 魂币`
        : `PURCHASE PRICE: ${loc.purchasePrice} SOUL COINS`,
      48,
      225
    );
    ctx.fillStyle = '#f2e8d5';
    ctx.fillText(
      zh
        ? `真实值：${loc.actualValue} 魂币`
        : `ACTUAL VALUE:   ${loc.actualValue} SOUL COINS`,
      48,
      258
    );

    ctx.fillStyle = '#fca5a5';
    ctx.font = '16px sans-serif';
    ctx.fillText(
      zh ? `诅咒：${loc.curseText.slice(0, 34)}` : `CURSE: ${loc.curseText.slice(0, 58)}`,
      48,
      314
    );

    ctx.fillStyle = '#d4a34b';
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillText(zh ? `战果：${loc.verdict}` : `RESULT: ${loc.verdict}`, 48, 396);

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `soul-pawnshop-day-${loc.day}.png`;
    a.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={zh ? '交易纪念战绩卡' : 'Transaction Share Card'}
    >
      <div className="w-full max-w-md rounded-2xl border-2 border-[#d4a34b]/70 bg-[#140c10] p-6 flex flex-col gap-4 shadow-2xl">
        <div className="text-xs uppercase tracking-[0.22em] text-[#d4a34b] font-semibold">
          {zh ? `灵魂拍卖行 · 第 ${loc.day} 天` : `Soul Pawnshop · Day ${loc.day}`}
        </div>
        <h3 className="font-display text-2xl font-extrabold text-[#e05b5d]">{loc.headline}</h3>

        <div className="rounded-lg bg-[#1d1217] border border-white/10 p-4 space-y-2.5 text-xs">
          <div>
            <div className="text-[#b5a399]">{zh ? '抵押物品' : 'ITEM'}</div>
            <div className="font-bold text-sm text-[#f2e8d5]">{loc.itemName}</div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="text-[#b5a399]">{zh ? '收购出价' : 'PURCHASE PRICE'}</div>
              <div className="font-mono-num text-sm font-bold text-[#d4a34b]">
                {loc.purchasePrice} {zh ? '魂币' : 'SOUL COINS'}
              </div>
            </div>
            <div>
              <div className="text-[#b5a399]">{zh ? '真实价值' : 'ACTUAL VALUE'}</div>
              <div className="font-mono-num text-sm font-bold text-[#f2e8d5]">
                {loc.actualValue} {zh ? '魂币' : 'SOUL COINS'}
              </div>
            </div>
          </div>
          <div>
            <div className="text-[#b5a399]">{zh ? '暗藏诅咒' : 'HIDDEN CURSE'}</div>
            <div className="text-[#fca5a5] font-medium">{loc.curseText}</div>
          </div>
          <div className="pt-2 border-t border-white/10">
            <div className="text-[#b5a399]">{zh ? '战果评价' : 'RESULT'}</div>
            <div className="font-display text-sm font-bold text-[#d4a34b]">{loc.verdict}</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="flex-1 py-2.5 rounded-lg bg-[#d4a34b] hover:bg-[#e1b45f] text-[#120b0e] font-bold text-xs cursor-pointer whitespace-nowrap"
          >
            {zh ? '下载 PNG 卡片' : 'Download PNG'}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 py-2.5 rounded-lg bg-[#25171e] hover:bg-[#33212a] text-[#f2e8d5] font-semibold text-xs cursor-pointer whitespace-nowrap"
          >
            {copied
              ? zh
                ? '已复制战绩！'
                : 'Copied Text!'
              : zh
                ? '复制摘要文案'
                : 'Copy Summary'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg bg-[#120b0e] text-[#b5a399] hover:text-[#f2e8d5] text-xs cursor-pointer whitespace-nowrap"
          >
            {zh ? '关闭' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
