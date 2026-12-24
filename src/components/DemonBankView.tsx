import React from 'react';
import { CURSE_BY_ID } from '../data/curses';
import { localizeContract, localizeCurse, localizeOwnedItem } from '../i18n';
import { GameScreen, GameState, Language } from '../types/game';

interface DemonBankViewProps {
  lang: Language;
  state: GameState;
  toast: string | null;
  onTakeLoan: (amount: number) => void;
  onRepayLoan: (amount: number) => void;
  onCleanseCurse: (instanceId: string) => void;
  onNavigate: (screen: GameScreen) => void;
}

export const DemonBankView: React.FC<DemonBankViewProps> = ({
  lang,
  state,
  toast,
  onTakeLoan,
  onRepayLoan,
  onCleanseCurse,
  onNavigate,
}) => {
  const zh = lang === 'zh';
  const cursedItems = state.inventory.filter((i) => Boolean(i.curseId));

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 max-w-[1360px] w-full mx-auto flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#d4a34b] font-semibold">
            {zh ? '玛门联营金融 · 黑曜石总行' : 'Mammon & Associates · Obsidian Branch'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f2e8d5] mt-1">
            {zh ? '恶魔银行与地狱契约' : 'Demon Bank & Infernal Contracts'}
          </h2>
          <p className="text-sm text-[#b5a399]">
            {zh
              ? `提供每晚 12% 利息的紧急周转贷款。总欠款超过 ${state.debtLimit} 魂币将立刻触发查封倒闭。`
              : `Emergency liquidity at 12% nightly interest. Exceeding ${state.debtLimit} debt triggers instant foreclosure.`}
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Loans & Repay */}
        <section className="lg:col-span-5 rounded-xl border border-[#d4a34b]/25 bg-[#1b1116] p-5 flex flex-col gap-4">
          <h3 className="font-display text-xl font-bold text-[#f2e8d5]">
            {zh ? '硫磺信用授信额度' : 'Brimstone Credit Line'}
          </h3>
          <div className="rounded-lg bg-[#120b0e] p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-[#b5a399]">{zh ? '当前未清债务' : 'Outstanding Debt'}</div>
              <div className="font-mono-num text-2xl font-bold text-[#e05b5d]">
                {state.debt} / {state.debtLimit} {zh ? '魂币' : 'SC'}
              </div>
            </div>
            <div className="text-right text-xs text-[#b5a399]">
              <div>{zh ? '夜间利率' : 'Nightly Interest'}</div>
              <div className="font-mono-num text-[#f2e8d5]">12%</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#d4a34b]">
              {zh ? '借入魂币' : 'Borrow Soul Coins'}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[100, 200, 300].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  disabled={state.debt + amt > state.debtLimit}
                  onClick={() => onTakeLoan(amt)}
                  className="py-2 rounded-lg bg-[#25171e] hover:bg-[#33212a] disabled:opacity-40 text-xs font-mono-num font-bold text-[#f2e8d5] border border-[#d4a34b]/30 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  +{amt} {zh ? '魂币' : 'SC'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#6cc4a7]">
              {zh ? '偿还贷款' : 'Repay Debt'}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[100, 200, state.debt].map((amt, i) => (
                <button
                  key={i}
                  type="button"
                  disabled={state.debt <= 0 || state.coins <= 0}
                  onClick={() => onRepayLoan(amt)}
                  className="py-2 rounded-lg bg-[#1a332b] hover:bg-[#23453a] disabled:opacity-40 text-xs font-mono-num font-bold text-[#d1fae5] cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {i === 2
                    ? zh
                      ? '全额还清'
                      : 'Pay Full'
                    : `-${amt} ${zh ? '魂币' : 'SC'}`}
                </button>
              ))}
            </div>
          </div>

          {/* Curse Cleansing Desk */}
          <div className="pt-3 border-t border-white/10 space-y-2.5">
            <h4 className="font-display text-base font-bold text-[#f2e8d5]">
              {zh ? '公证除咒柜台（90 魂币）' : 'Notarized Curse Removal (90 SC)'}
            </h4>
            {cursedItems.length === 0 ? (
              <p className="text-xs text-[#b5a399]">
                {zh ? '你的金库中目前没有携带诅咒的藏品。' : 'No cursed items currently in your vault.'}
              </p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {cursedItems.map((item) => {
                  const locItem = localizeOwnedItem(item, lang);
                  const curseDef = item.curseId ? CURSE_BY_ID[item.curseId] : undefined;
                  const locCurse = curseDef ? localizeCurse(curseDef, lang) : null;
                  return (
                    <div
                      key={item.instanceId}
                      className="rounded-lg bg-[#120b0e] p-2.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-[#f2e8d5] truncate">{locItem.name}</div>
                        <div className="text-[#fca5a5] truncate">{locCurse?.name}</div>
                      </div>
                      <button
                        type="button"
                        disabled={state.coins < 90}
                        onClick={() => onCleanseCurse(item.instanceId)}
                        className="px-3 py-1.5 rounded bg-[#d4a34b] hover:bg-[#e1b45f] disabled:opacity-40 text-[#120b0e] font-bold shrink-0 cursor-pointer whitespace-nowrap"
                      >
                        {zh ? '净化 (90)' : 'Cleanse (90)'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Special Contracts */}
        <section className="lg:col-span-7 rounded-xl border border-[#d4a34b]/25 bg-[#1b1116] p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-bold text-[#f2e8d5]">
              {zh ? '进行中的地狱悬赏契约' : 'Active Hell Contracts'}
            </h3>
            <span className="text-xs font-mono-num text-[#d4a34b]">
              {zh ? '已完成' : 'Completed'}: {state.completedContractsCount}/{state.activeContracts.length}
            </span>
          </div>

          <div className="space-y-3">
            {state.activeContracts.map((c) => {
              const loc = localizeContract(c, lang);
              const pct = Math.min(100, Math.round((c.progress / c.targetValue) * 100));
              return (
                <div
                  key={c.id}
                  className={`rounded-lg p-4 border ${
                    c.completed
                      ? 'bg-[#16231f] border-[#4d9a82]/50'
                      : 'bg-[#120b0e] border-white/10'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="text-xs text-[#d4a34b]">
                        {zh
                          ? `${loc.client} · 第 ${c.deadlineDay} 天截止`
                          : `${loc.client} · Due Day ${c.deadlineDay}`}
                      </div>
                      <h4 className="font-display text-base font-bold text-[#f2e8d5]">{loc.title}</h4>
                    </div>
                    <div className="text-right font-mono-num text-xs">
                      <div className="text-[#6cc4a7] font-bold">
                        +{c.rewardCoins} {zh ? '魂币' : 'SC'} · +{c.rewardReputation} {zh ? '声望' : 'Rep'}
                      </div>
                      <div className="text-[#b5a399]">
                        {c.completed
                          ? zh
                            ? '已履约'
                            : 'COMPLETED'
                          : `${c.progress} / ${c.targetValue}`}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-[#b5a399] mt-1.5">{loc.description}</p>
                  <div className="h-1.5 w-full rounded-full bg-[#25171e] overflow-hidden mt-3">
                    <div
                      className="h-full bg-[#d4a34b]"
                      style={{ width: `${c.completed ? 100 : pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
