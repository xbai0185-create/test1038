import React from 'react';
import { Language } from '../types/game';

interface CreditsModalProps {
  lang: Language;
  onClose: () => void;
}

export const CreditsModal: React.FC<CreditsModalProps> = ({ lang, onClose }) => {
  const isZh = lang === 'zh';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isZh ? '制作信息' : 'Credits'}
    >
      <div className="w-full max-w-md rounded-2xl border border-[#d4a34b]/40 bg-[#1b1116] p-6 flex flex-col gap-4 shadow-2xl">
        <h2 className="font-display text-2xl font-bold text-[#f2e8d5]">
          {isZh ? '《灵魂拍卖行：只收奇葩抵押品》' : 'Soul Pawnshop: Weird Collaterals'}
        </h2>
        <p className="text-xs text-[#d4a34b]">
          {isZh ? 'Soul Pawnshop: Weird Collaterals' : '《灵魂拍卖行：只收奇葩抵押品》'}
        </p>
        <div className="text-sm text-[#b5a399] space-y-2 leading-relaxed">
          <p>
            {isZh
              ? '一款黑色幽默冥界经营肉鸽游戏——在这里，你要鉴定人类的奇葩性格缺陷、顶住地狱房租压力，并将荒诞的悔恨炼金熔铸成滚滚利润。'
              : 'A dark-comedy underworld management roguelite about appraising human flaws, surviving infernal rent, and fusing regrets into profit.'}
          </p>
          <p className="text-xs">
            {isZh
              ? '采用 React、TypeScript、Tailwind CSS、程序化 Web Audio 音效合成与确定性 LocalStorage 本地存档构建。'
              : 'Built with React, TypeScript, Tailwind CSS, procedural Web Audio synthesis, and deterministic LocalStorage persistence.'}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-2 py-2.5 rounded-lg bg-[#d4a34b] text-[#120b0e] font-bold text-xs cursor-pointer"
        >
          {isZh ? '关闭' : 'Close'}
        </button>
      </div>
    </div>
  );
};

