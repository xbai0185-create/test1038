import React, { useEffect, useState } from 'react';
import { CURSE_BY_ID } from '../data/curses';
import {
  localizeActiveCustomer,
  localizeCurse,
  localizeMarketHeadline,
  localizeOwnedItem,
  tCategory,
  tIdentity,
  tPersonality,
  tRarity,
} from '../i18n';
import { audioEngine } from '../systems/AudioSystem';
import { getAppraisalCosts } from '../systems/AppraisalSystem';
import { getUsedStorageSlots, summarizeActiveCurses } from '../systems/CurseSystem';
import { getActiveCustomer, getMaxCapacity } from '../systems/GameManager';
import { ALL_CATEGORIES } from '../systems/MarketSystem';
import { deriveCustomerMood, getCustomerVoiceProfile } from '../systems/VoiceProfile';
import { GameScreen, GameSettings, GameState, Language } from '../types/game';
import { CounterStage } from './CounterStage';
import { ItemArtwork, RARITY_COLORS } from './ItemArtwork';

interface PawnshopViewProps {
  lang: Language;
  state: GameState;
  settings: GameSettings;
  toast: string | null;
  onOpenDoors: () => void;
  onInspect: () => void;
  onAppraise: (tier: 'basic' | 'advanced' | 'curse') => void;
  onCounteroffer: (offerPrice: number) => void;
  onUseAbility: (ability: 'empathy' | 'pressure' | 'loophole') => void;
  onAcceptDeal: () => void;
  onRejectDeal: () => void;
  onNextCustomer: () => void;
  onNavigate: (screen: GameScreen) => void;
  onOpenShareCard: () => void;
  onDismissTutorial: () => void;
}

const TUTORIAL_STEPS_EN = [
  'Step 1: Open the shop doors to welcome your first customer of the day.',
  'Step 2: Click Inspect (free) to examine the weird collateral on your counter.',
  'Step 3: Use Appraise or Scan Curse to uncover true market worth and hidden curses.',
  'Step 4: Adjust your counteroffer below their asking price—or Accept/Reject before patience runs out.',
  'Step 5: Visit Vault, Market, or the Hell Map to sell high, fuse defects, or end the day.',
];

const TUTORIAL_STEPS_ZH = [
  '第 1 步：打开店门迎客，接待今天的第一位奇葩典当客。',
  '第 2 步：点击「免费查验」，仔细打量摆上柜台的古怪抵押品。',
  '第 3 步：使用「基础鉴定 / 高级鉴定」或「诅咒扫描」，揭示真实市场估值与暗藏诅咒。',
  '第 4 步：在对方耐心耗尽前压低还价——或直接拍板成交 / 礼貌谢绝。',
  '第 5 步：前往「金库」「行情」或「地狱地图」，高价抛售、炼金融合或结束今日营业。',
];

export const PawnshopView: React.FC<PawnshopViewProps> = ({
  lang,
  state,
  settings,
  toast,
  onOpenDoors,
  onInspect,
  onAppraise,
  onCounteroffer,
  onUseAbility,
  onAcceptDeal,
  onRejectDeal,
  onNextCustomer,
  onNavigate,
  onOpenShareCard,
  onDismissTutorial,
}) => {
  const isZh = lang === 'zh';
  const scUnit = isZh ? '魂币' : 'SC';
  const customer = getActiveCustomer(state);
  const custLoc = customer ? localizeActiveCustomer(customer, lang) : null;
  const [offerInput, setOfferInput] = useState<number>(100);
  const [typedText, setTypedText] = useState<string>('');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [voiceNonce, setVoiceNonce] = useState<number>(0);

  useEffect(() => {
    if (customer) {
      setOfferInput(Math.max(10, Math.round(customer.askingPrice * 0.78)));
    }
  }, [customer?.templateId, customer?.askingPrice, state.currentCustomerIndex]);

  useEffect(() => {
    if (!customer || !custLoc) return;
    const full = custLoc.dialogue;
    const hasCurseHint = Boolean(
      (customer.curseScanned && customer.offeredItem.curseId) ||
        customer.offeredItem.curseRevealed
    );
    const moodForVoice = deriveCustomerMood({
      status: customer.status,
      patience: customer.patience,
      patienceMax: customer.patienceMax,
      isSpeaking: true,
      hasCurseHint,
    });
    const voiceProfile = getCustomerVoiceProfile(
      customer.identity,
      customer.personality,
      moodForVoice
    );

    if (settings.textSpeed === 'instant' || settings.streamerMode) {
      setTypedText(full);
      setIsSpeaking(true);
      audioEngine.playVoicePhrase(customer.identity, customer.personality, moodForVoice, full);
      const speakTimer = window.setTimeout(() => setIsSpeaking(false), 850);
      return () => {
        window.clearTimeout(speakTimer);
        setIsSpeaking(false);
      };
    }

    const msPerStep = isZh
      ? settings.textSpeed === 'slow'
        ? 64
        : 44
      : settings.textSpeed === 'slow'
      ? 48
      : 30;
    const charsPerStep = isZh ? 1 : voiceProfile.stepChars;
    let i = 0;
    setTypedText('');
    setIsSpeaking(true);

    const timer = window.setInterval(() => {
      const nextIdx = Math.min(full.length, i + charsPerStep);
      const chunkChar = full[i] ?? '';
      i = nextIdx;
      setTypedText(full.slice(0, i));
      audioEngine.playVoiceSyllable(voiceProfile, chunkChar);
      if (i >= full.length) {
        window.clearInterval(timer);
        setIsSpeaking(false);
      }
    }, msPerStep);

    return () => {
      window.clearInterval(timer);
      setIsSpeaking(false);
    };
  }, [
    customer?.templateId,
    customer?.status,
    customer?.patience,
    custLoc?.dialogue,
    settings.textSpeed,
    settings.streamerMode,
    lang,
    voiceNonce,
  ]);

  const appraisalLv = state.upgrades['upg_appraisal_lens'] ?? 0;
  const curseLv = state.upgrades['upg_curse_ward'] ?? 0;
  const costs = getAppraisalCosts(appraisalLv, curseLv);
  const curseSummary = summarizeActiveCurses(state.inventory, curseLv);
  const usedSlots = getUsedStorageSlots(state.inventory);
  const maxSlots = getMaxCapacity(state);

  const tutorialSteps = isZh ? TUTORIAL_STEPS_ZH : TUTORIAL_STEPS_EN;

  // MORNING BRIEFING STAGE
  if (state.stage === 'morning') {
    const hotCats = ALL_CATEGORIES.filter((c) => state.market.categories[c].multiplier >= 1.15);
    const coldCats = ALL_CATEGORIES.filter((c) => state.market.categories[c].multiplier <= 0.9);

    return (
      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-8 overflow-y-auto">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/src/assets/images/pawnshop_counter_1797153756000.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f090c]/85 via-[#0f090c]/75 to-[#0f090c]" />
        </div>

        <div className="relative z-10 w-full max-w-4xl rounded-xl border border-[#d4a34b]/35 bg-[#1b1116]/95 p-6 sm:p-8 flex flex-col gap-6 shadow-2xl">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#d4a34b] font-semibold">
                {isZh
                  ? `晨间整备 · 第 ${state.day} / ${state.maxDays} 天`
                  : `Morning Preparation · Day ${state.day} of ${state.maxDays}`}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f2e8d5] mt-1">
                {localizeMarketHeadline(state.market.headline, lang)}
              </h2>
            </div>
            <div className="text-right font-mono-num">
              <div className="text-xs text-[#b5a399]">{isZh ? '今晚应付房租' : "Tonight's Rent"}</div>
              <div className="text-xl font-bold text-[#d4a34b]">
                {state.rentDue} {isZh ? '魂币' : 'Coins'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-lg bg-[#25171e] p-4 border border-white/10">
              <div className="text-xs uppercase tracking-wider text-[#b5a399] mb-2">
                {isZh ? '今日热门高价品类' : 'Hot Categories'}
              </div>
              {hotCats.length > 0 ? (
                <ul className="space-y-1 text-sm">
                  {hotCats.map((c) => (
                    <li key={c} className="flex justify-between">
                      <span className="text-[#f2e8d5]">{tCategory(c, lang)}</span>
                      <span className="font-mono-num text-[#6cc4a7] font-semibold">
                        +{Math.round((state.market.categories[c].multiplier - 1) * 100)}%
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#b5a399]">
                  {isZh ? '今日地狱各品类大盘走势平稳。' : 'Steady prices across Hell today.'}
                </p>
              )}
            </div>

            <div className="rounded-lg bg-[#25171e] p-4 border border-white/10">
              <div className="text-xs uppercase tracking-wider text-[#b5a399] mb-2">
                {isZh ? '低谷抄底品类' : 'Buyer Bargains (Low)'}
              </div>
              {coldCats.length > 0 ? (
                <ul className="space-y-1 text-sm">
                  {coldCats.map((c) => (
                    <li key={c} className="flex justify-between">
                      <span className="text-[#f2e8d5]">{tCategory(c, lang)}</span>
                      <span className="font-mono-num text-[#e05b5d] font-semibold">
                        {Math.round((state.market.categories[c].multiplier - 1) * 100)}%
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#b5a399]">
                  {isZh ? '今早暂无明显暴跌行情。' : 'No major market slumps this morning.'}
                </p>
              )}
            </div>

            <div className="rounded-lg bg-[#25171e] p-4 border border-white/10">
              <div className="text-xs uppercase tracking-wider text-[#b5a399] mb-2">
                {isZh ? '当铺今日概况' : 'Shop Status'}
              </div>
              <div className="space-y-1 text-sm text-[#f2e8d5]">
                <div>
                  {isZh ? '预约访客：' : 'Visitors Waiting: '}
                  <span className="font-mono-num text-[#d4a34b]">{state.customerQueue.length}</span>
                </div>
                <div>
                  {isZh ? '金库占用：' : 'Vault Used: '}
                  <span className="font-mono-num">{usedSlots}/{maxSlots}</span>
                </div>
                <div>
                  {isZh ? '活跃诅咒：' : 'Active Curses: '}
                  <span className="font-mono-num text-[#e05b5d]">{curseSummary.curseCount}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate('market')}
                className="px-4 py-2.5 rounded-lg bg-[#25171e] hover:bg-[#322029] text-sm font-medium text-[#f2e8d5] border border-white/10 cursor-pointer"
              >
                {isZh ? '查看行情看板' : 'Inspect Market Board'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('upgrades')}
                className="px-4 py-2.5 rounded-lg bg-[#25171e] hover:bg-[#322029] text-sm font-medium text-[#f2e8d5] border border-white/10 cursor-pointer"
              >
                {isZh ? '升级当铺设施' : 'Buy Upgrades'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('inventory')}
                className="px-4 py-2.5 rounded-lg bg-[#25171e] hover:bg-[#322029] text-sm font-medium text-[#f2e8d5] border border-white/10 cursor-pointer"
              >
                {isZh ? `整理金库 (${state.inventory.length})` : `Manage Vault (${state.inventory.length})`}
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenDoors}
              className="px-7 py-3 rounded-lg bg-[#d4a34b] hover:bg-[#e1b45f] text-[#120b0e] font-display font-bold tracking-wider uppercase text-sm cursor-pointer shadow-lg whitespace-nowrap"
            >
              {isZh ? '开门迎客营业' : 'Open Pawnshop Doors'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // BUSINESS HOURS AT THE COUNTER
  if (!customer || !custLoc) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="rounded-xl border border-[#d4a34b]/30 bg-[#1b1116] p-8 text-center max-w-md">
          <h2 className="font-display text-2xl text-[#f2e8d5] mb-3">
            {isZh ? '今日访客已全部接待' : 'All Customers Served'}
          </h2>
          <p className="text-sm text-[#b5a399] mb-5">
            {isZh
              ? '门外长街渐渐安静下来。准备好结算今日账目并缴纳地狱房租了吗？'
              : "The street outside grows quiet. Ready to tally today's ledger and pay rent?"}
          </p>
          <button
            type="button"
            onClick={onNextCustomer}
            className="px-6 py-3 rounded-lg bg-[#d4a34b] text-[#120b0e] font-bold text-sm cursor-pointer"
          >
            {isZh ? '打烊并结算今日账目' : 'Close Shop & Settle Day'}
          </button>
        </div>
      </div>
    );
  }

  const item = customer.offeredItem;
  const itemLoc = localizeOwnedItem(item, lang);
  const rarityStyle = RARITY_COLORS[item.rarity];
  const marketMult = state.market.categories[item.category]?.multiplier ?? 1;
  const marketPct = Math.round((marketMult - 1) * 100);
  const isFinished = customer.status !== 'active';
  const itemCurse = item.curseId ? CURSE_BY_ID[item.curseId] : null;
  const itemCurseLoc = itemCurse ? localizeCurse(itemCurse, lang) : null;
  const customerMood = deriveCustomerMood({
    status: customer.status,
    patience: customer.patience,
    patienceMax: customer.patienceMax,
    isSpeaking,
    hasCurseHint: Boolean((customer.curseScanned && item.curseId) || item.curseRevealed),
  });

  const handleReplayVoice = () => {
    setVoiceNonce((n) => n + 1);
  };

  return (
    <div className="relative flex-1 overflow-y-auto">
      {/* Counter Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/src/assets/images/pawnshop_counter_1797153756000.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-42"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f090c]/65 via-[#0f090c]/55 to-[#0f090c]/92" />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 py-5 flex flex-col gap-4">
        {/* Tutorial Strip */}
        {state.tutorial.active && !state.tutorial.dismissed && (
          <div className="rounded-lg border border-[#d4a34b]/45 bg-[#2a1d12]/95 px-4 py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm text-[#f2e8d5]">
            <span>
              <strong className="text-[#d4a34b] mr-2">{isZh ? '新手引导：' : 'Guide:'}</strong>
              {tutorialSteps[Math.min(tutorialSteps.length - 1, state.tutorial.step)]}
            </span>
            <button
              type="button"
              onClick={onDismissTutorial}
              className="px-2.5 py-1 rounded bg-black/30 hover:bg-black/50 text-xs text-[#b5a399] hover:text-[#f2e8d5] whitespace-nowrap cursor-pointer"
            >
              {isZh ? '隐藏引导' : 'Hide Guide'}
            </button>
          </div>
        )}

        {/* Toast Alert */}
        {toast && (
          <div
            role="status"
            className="rounded-lg border border-[#b83336]/60 bg-[#351317] px-4 py-2 text-xs sm:text-sm text-[#fecaca]"
          >
            {toast}
          </div>
        )}

        {/* Queue Progress Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#b5a399]">
          <div className="flex items-center gap-2">
            <span className="text-[#d4a34b] font-semibold">
              {isZh
                ? `第 ${state.currentCustomerIndex + 1} / ${state.customerQueue.length} 位访客`
                : `Visitor ${state.currentCustomerIndex + 1} of ${state.customerQueue.length}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>{tIdentity(customer.identity, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{tPersonality(customer.personality, lang)}</span>
          </div>
          <div className="flex items-center gap-3">
            <span>
              {isZh ? '金库：' : 'Vault: '}
              <strong className="font-mono-num text-[#f2e8d5]">{usedSlots}/{maxSlots}</strong>
            </span>
            {curseSummary.appraisalAccuracyPenalty > 0 && (
              <span className="text-[#e05b5d]">
                {isZh
                  ? `活跃诅咒干扰鉴定精度 (-${curseSummary.appraisalAccuracyPenalty}%)`
                  : `Active Curses Skewing Appraisal (-${curseSummary.appraisalAccuracyPenalty}%)`}
              </span>
            )}
          </div>
        </div>

        {/* Animated Counter Stage with Visible Customer & Dialogue Voice */}
        <CounterStage
          lang={lang}
          customer={customer}
          customerIndex={state.currentCustomerIndex}
          custLoc={custLoc}
          itemName={itemLoc.name}
          typedText={typedText}
          isSpeaking={isSpeaking}
          mood={customerMood}
          offerInput={offerInput}
          onReplayVoice={handleReplayVoice}
        />

        {/* Lower Desk: 2-Column Appraisal & Negotiation Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* LEFT: Collateral Details & Appraisal Tools */}
          <section className="lg:col-span-6 rounded-xl border border-[#d4a34b]/25 bg-[#1b1116]/94 p-5 flex flex-col justify-between gap-4">
            {/* Collateral Header */}
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <ItemArtwork
                  category={item.category}
                  rarity={item.rarity}
                  cursed={item.curseRevealed && Boolean(item.curseId)}
                  size="lg"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs flex flex-wrap items-center gap-2">
                    <span className="font-semibold" style={{ color: rarityStyle.text }}>
                      {tRarity(item.rarity, lang)}
                    </span>
                    <span aria-hidden="true" className="text-[#b5a399]">·</span>
                    <span className="text-[#b5a399]">{tCategory(item.category, lang)}</span>
                    <span aria-hidden="true" className="text-[#b5a399]">·</span>
                    <span
                      className={`font-mono-num ${
                        marketPct > 0 ? 'text-[#6cc4a7]' : marketPct < 0 ? 'text-[#e05b5d]' : 'text-[#b5a399]'
                      }`}
                    >
                      {isZh ? '行情' : 'Market'} {marketPct >= 0 ? `+${marketPct}%` : `${marketPct}%`}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#f2e8d5] mt-1">
                    {itemLoc.name}
                  </h3>
                  <p className="text-sm text-[#b5a399] mt-1 leading-relaxed">{itemLoc.description}</p>
                </div>
              </div>

              {/* Appraisal Ledger Box */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-lg bg-[#120b0e] border border-white/10 p-3.5">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#b5a399]">
                    {isZh ? '对方开价' : 'Asking Price'}
                  </div>
                  <div className="font-mono-num text-2xl font-bold text-[#d4a34b]">
                    {customer.askingPrice} <span className="text-xs font-normal text-[#b5a399]">{scUnit}</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#b5a399]">
                    {isZh ? '预估转售价' : 'Estimated Resale'}
                  </div>
                  <div className="font-mono-num text-xl font-semibold text-[#f2e8d5]">
                    {item.estimatedValue !== null
                      ? `${item.estimatedValue} ${scUnit}`
                      : isZh
                      ? '尚未鉴定'
                      : 'Unappraised'}
                  </div>
                  <div className="text-[11px] text-[#b5a399]">
                    {item.appraisedTier === 2
                      ? isZh
                        ? '精密放大镜扫描'
                        : 'Advanced Scan'
                      : item.appraisedTier === 1
                      ? isZh
                        ? '粗略估值'
                        : 'Rough Estimate'
                      : isZh
                      ? '使用放大镜估价'
                      : 'Use Loupe to Estimate'}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#b5a399]">
                    {isZh ? '诅咒状态' : 'Curse Status'}
                  </div>
                  <div
                    className={`text-sm font-semibold mt-0.5 ${
                      customer.curseScanned || item.curseRevealed
                        ? item.curseId
                          ? 'text-[#e05b5d]'
                          : 'text-[#6cc4a7]'
                        : 'text-[#b5a399]'
                    }`}
                  >
                    {customer.curseScanned || item.curseRevealed
                      ? itemCurseLoc
                        ? itemCurseLoc.name
                        : isZh
                        ? '验明无诅咒'
                        : 'Verified Clean'
                      : isZh
                      ? '未知'
                      : 'Unknown'}
                  </div>
                  {item.curseRevealed && itemCurseLoc && (
                    <div className="text-[11px] text-[#fca5a5] leading-snug mt-0.5">
                      {itemCurseLoc.description}
                    </div>
                  )}
                </div>
              </div>

              {/* Inspected Details */}
              {customer.inspected && (
                <div className="rounded-lg bg-[#25171e] px-4 py-2.5 text-xs text-[#f2e8d5] flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong className="text-[#d4a34b]">{isZh ? '特性：' : 'Special:'}</strong>{' '}
                    {itemLoc.specialEffect}
                  </span>
                  <span className="text-[#b5a399]">
                    {isZh
                      ? `市场敏感度：${item.marketSensitivity.toFixed(1)}x`
                      : `Market Sensitivity: ${item.marketSensitivity.toFixed(1)}x`}
                  </span>
                </div>
              )}

              {/* Appraisal Tools Row */}
              {!isFinished && (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onInspect}
                    disabled={customer.inspected}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#25171e] hover:bg-[#33212a] disabled:opacity-45 text-[#f2e8d5] border border-white/10 cursor-pointer disabled:cursor-default whitespace-nowrap"
                  >
                    {customer.inspected
                      ? isZh
                        ? '已查验'
                        : 'Inspected'
                      : isZh
                      ? '免费查验'
                      : 'Inspect (Free)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onAppraise('basic')}
                    disabled={customer.appraisedBasic || state.coins < costs.basic}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#25171e] hover:bg-[#33212a] disabled:opacity-45 text-[#f2e8d5] border border-[#d4a34b]/30 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {isZh ? `基础鉴定 (${costs.basic} 魂币)` : `Appraise (${costs.basic} SC)`}
                  </button>
                  <button
                    type="button"
                    onClick={() => onAppraise('advanced')}
                    disabled={customer.appraisedAdvanced || state.coins < costs.advanced}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#25171e] hover:bg-[#33212a] disabled:opacity-45 text-[#f2e8d5] border border-[#d4a34b]/40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {isZh ? `精密鉴定 (${costs.advanced} 魂币)` : `Advanced Appraise (${costs.advanced} SC)`}
                  </button>
                  <button
                    type="button"
                    onClick={() => onAppraise('curse')}
                    disabled={customer.curseScanned || state.coins < costs.curseScan}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#25171e] hover:bg-[#33212a] disabled:opacity-45 text-[#f2e8d5] border border-[#b83336]/45 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {isZh ? `诅咒扫描 (${costs.curseScan} 魂币)` : `Scan Curse (${costs.curseScan} SC)`}
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* RIGHT: Broker Tactics & Negotiation Controls */}
          <section className="lg:col-span-6 rounded-xl border border-[#d4a34b]/25 bg-[#1b1116]/94 p-5 flex flex-col justify-between gap-4">
            {!isFinished && (
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#b5a399] mb-2">
                  {isZh
                    ? `谈判话术 ${customer.abilityUsed ? '(本位已用)' : '(每位访客限用 1 次)'}`
                    : `Broker Tactics ${customer.abilityUsed ? '(Used)' : '(1 per customer)'}`}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    disabled={customer.abilityUsed}
                    onClick={() => onUseAbility('empathy')}
                    className="px-2.5 py-2 rounded-md text-xs font-medium bg-[#25171e] hover:bg-[#322029] disabled:opacity-40 text-[#f2e8d5] border border-white/10 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {isZh ? '共情安抚' : 'Empathy'}
                  </button>
                  <button
                    type="button"
                    disabled={customer.abilityUsed}
                    onClick={() => onUseAbility('pressure')}
                    className="px-2.5 py-2 rounded-md text-xs font-medium bg-[#25171e] hover:bg-[#322029] disabled:opacity-40 text-[#f2e8d5] border border-white/10 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {isZh ? '威压砍价' : 'Pressure'}
                  </button>
                  <button
                    type="button"
                    disabled={customer.abilityUsed}
                    onClick={() => onUseAbility('loophole')}
                    className="px-2.5 py-2 rounded-md text-xs font-medium bg-[#25171e] hover:bg-[#322029] disabled:opacity-40 text-[#f2e8d5] border border-white/10 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {isZh ? '契约漏洞' : 'Loophole'}
                  </button>
                </div>
              </div>
            )}

            {/* Negotiation & Final Transaction Controls */}
            {!isFinished ? (
              <div className="pt-3 border-t border-white/10 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label htmlFor="counteroffer-range" className="text-xs font-semibold text-[#f2e8d5]">
                    {isZh ? '你的还价：' : 'Your Counteroffer: '}
                    <span className="font-mono-num text-base text-[#d4a34b]">
                      {offerInput} {scUnit}
                    </span>
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[0.65, 0.78, 0.9].map((pct) => {
                      const val = Math.max(10, Math.round(customer.askingPrice * pct));
                      return (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => setOfferInput(val)}
                          className="px-2.5 py-1 rounded text-[11px] font-mono-num bg-[#25171e] hover:bg-[#33212a] text-[#b5a399] hover:text-[#f2e8d5] cursor-pointer"
                        >
                          {Math.round(pct * 100)}% ({val})
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    id="counteroffer-range"
                    type="range"
                    min={10}
                    max={Math.max(20, customer.askingPrice)}
                    value={Math.min(offerInput, Math.max(20, customer.askingPrice))}
                    onChange={(e) => setOfferInput(Number(e.target.value))}
                    className="flex-1 accent-[#d4a34b] cursor-pointer"
                  />
                  <input
                    type="number"
                    aria-label={isZh ? '还价魂币数额' : 'Counteroffer Coins'}
                    min={10}
                    max={state.coins}
                    value={offerInput}
                    onChange={(e) => setOfferInput(Math.max(1, Number(e.target.value) || 1))}
                    className="w-24 px-2.5 py-1.5 rounded-md bg-[#120b0e] border border-white/15 font-mono-num text-sm text-[#f2e8d5]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onCounteroffer(offerInput)}
                      disabled={offerInput > state.coins || offerInput <= 0}
                      className="px-5 py-2.5 rounded-lg bg-[#d4a34b] hover:bg-[#e1b45f] disabled:opacity-45 text-[#120b0e] font-bold text-sm cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      {isZh ? `提出还价 (${offerInput} 魂币)` : `Make Offer (${offerInput} SC)`}
                    </button>
                    <button
                      type="button"
                      onClick={onAcceptDeal}
                      disabled={state.coins < customer.askingPrice}
                      className="px-4 py-2.5 rounded-lg bg-[#2d5e4e] hover:bg-[#387460] disabled:opacity-45 text-[#f2e8d5] font-semibold text-sm cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      {isZh ? `直接收购 (${customer.askingPrice} 魂币)` : `Accept ${customer.askingPrice} SC`}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={onRejectDeal}
                    className="px-4 py-2.5 rounded-lg bg-[#38161a] hover:bg-[#4e1f24] text-[#fca5a5] font-semibold text-sm cursor-pointer whitespace-nowrap"
                  >
                    {isZh ? '谢绝拒收' : 'Reject'}
                  </button>
                </div>
              </div>
            ) : (
              /* Deal Outcome Panel */
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="animate-deal-stamp">
                  <div
                    className={`font-display text-lg font-bold uppercase tracking-wider ${
                      customer.status === 'accepted'
                        ? 'text-[#6cc4a7]'
                        : customer.status === 'walked_out'
                        ? 'text-[#e05b5d]'
                        : 'text-[#b5a399]'
                    }`}
                  >
                    {customer.status === 'accepted'
                      ? isZh
                        ? '契约落印 — 藏品已入金库'
                        : 'Deal Signed — Item Stored in Vault'
                      : customer.status === 'walked_out'
                      ? isZh
                        ? '访客拂袖离去'
                        : 'Customer Walked Out'
                      : isZh
                      ? '已谢绝该报价'
                      : 'Offer Declined'}
                  </div>
                  {customer.status === 'accepted' && (
                    <div className="text-xs text-[#b5a399] mt-0.5 font-mono-num">
                      {isZh
                        ? `实付：${item.purchasePrice} 魂币 · 真实底价：${item.actualValue} 魂币${
                            itemCurseLoc ? ` · 诅咒：${itemCurseLoc.name}` : ' · 无诅咒'
                          }`
                        : `Paid: ${item.purchasePrice} SC · Intrinsic Value: ${item.actualValue} SC${
                            itemCurseLoc ? ` · Curse: ${itemCurseLoc.name}` : ' · No Curse'
                          }`}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {customer.status === 'accepted' && state.lastShareCard && (
                    <button
                      type="button"
                      onClick={onOpenShareCard}
                      className="px-4 py-2.5 rounded-lg bg-[#25171e] hover:bg-[#34222b] text-xs font-semibold text-[#d4a34b] border border-[#d4a34b]/40 cursor-pointer whitespace-nowrap"
                    >
                      {isZh ? '生成成交战报卡' : 'Share Deal Card'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onNextCustomer}
                    className="px-6 py-2.5 rounded-lg bg-[#d4a34b] hover:bg-[#e1b45f] text-[#120b0e] font-bold text-sm cursor-pointer whitespace-nowrap"
                  >
                    {state.currentCustomerIndex + 1 < state.customerQueue.length
                      ? isZh
                        ? '接待下一位访客'
                        : 'Next Visitor'
                      : isZh
                      ? '结束今日营业'
                      : 'End Business Day'}
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

