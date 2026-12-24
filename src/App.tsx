import React, { useEffect, useState } from 'react';
import { META_PERKS } from './data/upgrades';
import { APP_TITLE_EN, APP_TITLE_ZH, translateDynamicText } from './i18n';
import { audioEngine } from './systems/AudioSystem';
import {
  acceptCustomerDeal,
  ActionOutcome,
  advanceToNextCustomerOrEvent,
  appraiseCustomerItem,
  buyBlackMarketOffer,
  buyUpgrade,
  cleanseItemCurseAtBank,
  dismissEventAndGoToSummary,
  inspectCustomerItem,
  navigateScreen,
  openPawnshopForBusiness,
  payRentAndAdvanceDay,
  performItemFusion,
  rejectCustomerDeal,
  repayDemonBankLoan,
  resolveRandomEventChoice,
  sellInventoryItem,
  startNewRun,
  submitCounteroffer,
  takeDemonBankLoan,
  useCustomerNegotiationAbility,
} from './systems/GameManager';
import {
  clearRunState,
  loadMetaProgress,
  loadRunState,
  loadSettings,
  resetAllSavedData,
  saveMetaProgress,
  saveRunState,
  saveSettings,
} from './systems/SaveSystem';
import { GameScreen, GameSettings, GameState, MetaProgress, PlaystyleId } from './types/game';
import { BlackMarketView } from './components/BlackMarketView';
import { CollectionView } from './components/CollectionView';
import { CreditsModal } from './components/CreditsModal';
import { DailySummaryView } from './components/DailySummaryView';
import { DemonBankView } from './components/DemonBankView';
import { EndScreenView } from './components/EndScreenView';
import { FusionLabView } from './components/FusionLabView';
import { GameHUD } from './components/GameHUD';
import { HellMapView } from './components/HellMapView';
import { InventoryView } from './components/InventoryView';
import { MainMenu } from './components/MainMenu';
import { MarketView } from './components/MarketView';
import { PawnshopView } from './components/PawnshopView';
import { RandomEventModal } from './components/RandomEventModal';
import { SettingsModal } from './components/SettingsModal';
import { ShareCardModal } from './components/ShareCardModal';
import { UpgradeShopView } from './components/UpgradeShopView';

export default function App() {
  const [meta, setMeta] = useState<MetaProgress>(() => loadMetaProgress());
  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [savedRun, setSavedRun] = useState<GameState | null>(() => loadRunState());
  const [gameState, setGameState] = useState<GameState | null>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        const res = startNewRun('merchant', false, loadMetaProgress(), {
          autoOpenShop: true,
          showTutorial: false,
        });
        saveMetaProgress(res.meta);
        saveRunState(res.state);
        return res.state;
      }
    }
    return null;
  });

  const [menuSubScreen, setMenuSubScreen] = useState<'none' | 'collection'>('none');
  const [showSettings, setShowSettings] = useState(false);
  const [showCredits, setShowCredits] = useState(false);
  const [showShareCard, setShowShareCard] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const lang = settings.language;

  useEffect(() => {
    audioEngine.applySettings(settings);
    saveSettings(settings);
    document.documentElement.lang = settings.language === 'zh' ? 'zh-CN' : 'en';
    document.title = settings.language === 'zh' ? APP_TITLE_ZH : APP_TITLE_EN;
  }, [settings]);

  // Mirror state machine to document.body.dataset.state for accessibility & automated checks
  useEffect(() => {
    if (!gameState) {
      document.body.dataset.state = 'title';
    } else if (gameState.screen === 'victory' || gameState.screen === 'gameover' || gameState.screen === 'ending') {
      document.body.dataset.state = 'gameover';
    } else {
      document.body.dataset.state = 'playing';
    }
  }, [gameState]);

  const toggleLanguage = () => {
    audioEngine.play('click');
    setSettings((prev) => ({
      ...prev,
      language: prev.language === 'en' ? 'zh' : 'en',
    }));
  };

  const applyOutcome = (outcome: ActionOutcome) => {
    setGameState(outcome.state);
    setMeta(outcome.meta);
    saveMetaProgress(outcome.meta);
    if (outcome.state.runActive) {
      saveRunState(outcome.state);
      setSavedRun(outcome.state);
    } else {
      clearRunState();
      setSavedRun(null);
    }
    if (outcome.sound) {
      audioEngine.play(outcome.sound);
    }
    if (outcome.toast) {
      setToast(outcome.toast);
      window.setTimeout(() => setToast(null), 3200);
    } else {
      setToast(null);
    }
  };

  const handleStartNewGame = (playstyle: PlaystyleId, isDailyChallenge: boolean) => {
    audioEngine.startAmbientPulse();
    const res = startNewRun(playstyle, isDailyChallenge, meta);
    setMenuSubScreen('none');
    applyOutcome(res);
  };

  const handleContinueGame = () => {
    if (!savedRun) return;
    audioEngine.startAmbientPulse();
    audioEngine.play('click');
    setGameState(savedRun);
  };

  const handleBuyMetaPerk = (perkId: string) => {
    const perk = META_PERKS.find((p) => p.id === perkId);
    if (!perk || meta.unlockedPerkIds.includes(perkId) || meta.soulMarks < perk.cost) return;
    const nextMeta: MetaProgress = {
      ...meta,
      soulMarks: meta.soulMarks - perk.cost,
      unlockedPerkIds: [...meta.unlockedPerkIds, perkId],
    };
    setMeta(nextMeta);
    saveMetaProgress(nextMeta);
    audioEngine.play('coin');
  };

  const handleResetAllProgress = () => {
    resetAllSavedData();
    const freshMeta = loadMetaProgress();
    const freshSettings = loadSettings();
    setMeta(freshMeta);
    setSettings(freshSettings);
    setSavedRun(null);
    setGameState(null);
    setShowSettings(false);
  };

  const handleNavigate = (screen: GameScreen) => {
    if (!gameState) return;
    audioEngine.play('click');
    const next = navigateScreen(gameState, screen);
    setGameState(next);
    if (next.runActive) saveRunState(next);
  };

  const rootMotionClass = !settings.animationsEnabled ? 'reduced-motion' : '';
  const localizedToast = toast ? translateDynamicText(toast, lang) : null;

  // MAIN MENU OR MENU COLLECTION
  if (!gameState) {
    return (
      <div className={`min-h-screen flex flex-col bg-[#0f090c] text-[#f2e8d5] ${rootMotionClass}`}>
        {menuSubScreen === 'collection' ? (
          <CollectionView
            lang={lang}
            meta={meta}
            inRun={false}
            onBuyPerk={handleBuyMetaPerk}
            onBack={() => setMenuSubScreen('none')}
          />
        ) : (
          <MainMenu
            lang={lang}
            hasSavedRun={Boolean(savedRun && savedRun.runActive)}
            savedRunDay={savedRun?.day ?? null}
            meta={meta}
            onToggleLanguage={toggleLanguage}
            onStartNewGame={handleStartNewGame}
            onContinueGame={handleContinueGame}
            onOpenCollection={() => {
              audioEngine.play('click');
              setMenuSubScreen('collection');
            }}
            onOpenSettings={() => {
              audioEngine.play('click');
              setShowSettings(true);
            }}
            onOpenCredits={() => {
              audioEngine.play('click');
              setShowCredits(true);
            }}
          />
        )}

        {showSettings && (
          <SettingsModal
            settings={settings}
            onUpdate={setSettings}
            onResetAllProgress={handleResetAllProgress}
            onClose={() => setShowSettings(false)}
          />
        )}
        {showCredits && <CreditsModal lang={lang} onClose={() => setShowCredits(false)} />}
      </div>
    );
  }

  const showHUD = gameState.screen !== 'victory' && gameState.screen !== 'gameover' && gameState.screen !== 'ending';

  return (
    <div className={`min-h-screen flex flex-col bg-[#0f090c] text-[#f2e8d5] ${rootMotionClass}`}>
      {showHUD && (
        <GameHUD
          lang={lang}
          state={gameState}
          onNavigate={handleNavigate}
          onToggleLanguage={toggleLanguage}
          onOpenSettings={() => setShowSettings(true)}
          onReturnMenu={() => {
            saveRunState(gameState);
            setSavedRun(gameState);
            setGameState(null);
          }}
          onDismissBanner={() =>
            setGameState((prev) => (prev ? { ...prev, streamerBanner: null } : null))
          }
        />
      )}

      {gameState.screen === 'pawnshop' && (
        <PawnshopView
          lang={lang}
          state={gameState}
          settings={settings}
          toast={localizedToast}
          onOpenDoors={() => applyOutcome(openPawnshopForBusiness(gameState, meta))}
          onInspect={() => applyOutcome(inspectCustomerItem(gameState, meta))}
          onAppraise={(tier) => applyOutcome(appraiseCustomerItem(gameState, meta, tier))}
          onCounteroffer={(offer) => applyOutcome(submitCounteroffer(gameState, meta, offer))}
          onUseAbility={(ab) => applyOutcome(useCustomerNegotiationAbility(gameState, meta, ab))}
          onAcceptDeal={() => applyOutcome(acceptCustomerDeal(gameState, meta))}
          onRejectDeal={() => applyOutcome(rejectCustomerDeal(gameState, meta))}
          onNextCustomer={() => applyOutcome(advanceToNextCustomerOrEvent(gameState, meta))}
          onNavigate={handleNavigate}
          onOpenShareCard={() => setShowShareCard(true)}
          onDismissTutorial={() =>
            setGameState((prev) =>
              prev ? { ...prev, tutorial: { ...prev.tutorial, active: false, dismissed: true } } : null
            )
          }
        />
      )}

      {gameState.screen === 'inventory' && (
        <InventoryView
          lang={lang}
          state={gameState}
          onSellItem={(id) => applyOutcome(sellInventoryItem(gameState, meta, id))}
          onSelectForFusion={(id) => {
            const next: GameState = {
              ...gameState,
              screen: 'fusion',
              fusionSlotAId: !gameState.fusionSlotAId ? id : gameState.fusionSlotAId,
              fusionSlotBId:
                gameState.fusionSlotAId && gameState.fusionSlotAId !== id
                  ? id
                  : gameState.fusionSlotBId,
            };
            setGameState(next);
          }}
          onNavigate={handleNavigate}
        />
      )}

      {gameState.screen === 'market' && (
        <MarketView
          lang={lang}
          state={gameState}
          onSellItem={(id) => applyOutcome(sellInventoryItem(gameState, meta, id))}
          onNavigate={handleNavigate}
        />
      )}

      {gameState.screen === 'fusion' && (
        <FusionLabView
          lang={lang}
          state={gameState}
          meta={meta}
          toast={localizedToast}
          onSetSlots={(a, b) =>
            setGameState((prev) => (prev ? { ...prev, fusionSlotAId: a, fusionSlotBId: b } : null))
          }
          onFuse={(a, b) => applyOutcome(performItemFusion(gameState, meta, a, b))}
          onNavigate={handleNavigate}
        />
      )}

      {gameState.screen === 'map' && <HellMapView lang={lang} state={gameState} onNavigate={handleNavigate} />}

      {gameState.screen === 'black_market' && (
        <BlackMarketView
          lang={lang}
          state={gameState}
          toast={localizedToast}
          onBuyOffer={(offerId) => applyOutcome(buyBlackMarketOffer(gameState, meta, offerId))}
          onNavigate={handleNavigate}
        />
      )}

      {gameState.screen === 'bank' && (
        <DemonBankView
          lang={lang}
          state={gameState}
          toast={localizedToast}
          onTakeLoan={(amt) => applyOutcome(takeDemonBankLoan(gameState, meta, amt))}
          onRepayLoan={(amt) => applyOutcome(repayDemonBankLoan(gameState, meta, amt))}
          onCleanseCurse={(id) => applyOutcome(cleanseItemCurseAtBank(gameState, meta, id))}
          onNavigate={handleNavigate}
        />
      )}

      {gameState.screen === 'upgrades' && (
        <UpgradeShopView
          lang={lang}
          state={gameState}
          toast={localizedToast}
          onBuyUpgrade={(id) => applyOutcome(buyUpgrade(gameState, meta, id))}
          onNavigate={handleNavigate}
        />
      )}

      {gameState.screen === 'collection' && (
        <CollectionView
          lang={lang}
          meta={meta}
          inRun={true}
          onBuyPerk={handleBuyMetaPerk}
          onBack={() => handleNavigate('pawnshop')}
        />
      )}

      {gameState.screen === 'daily_summary' && (
        <DailySummaryView
          lang={lang}
          state={gameState}
          onPayRentAndContinue={() => applyOutcome(payRentAndAdvanceDay(gameState, meta))}
        />
      )}

      {(gameState.screen === 'victory' || gameState.screen === 'gameover' || gameState.screen === 'ending') && (
        <EndScreenView
          lang={lang}
          mode={gameState.screen === 'gameover' ? 'gameover' : 'victory'}
          state={gameState}
          meta={meta}
          onPlayAgain={() => handleStartNewGame(gameState.playstyle, gameState.isDailyChallenge)}
          onMainMenu={() => setGameState(null)}
          onOpenCollection={() => handleNavigate('collection')}
        />
      )}

      {gameState.activeEvent && (
        <RandomEventModal
          lang={lang}
          event={gameState.activeEvent}
          coins={gameState.coins}
          onChoose={(choice) => applyOutcome(resolveRandomEventChoice(gameState, meta, choice))}
          onContinue={() => applyOutcome(dismissEventAndGoToSummary(gameState, meta))}
        />
      )}

      {showShareCard && gameState.lastShareCard && (
        <ShareCardModal lang={lang} card={gameState.lastShareCard} onClose={() => setShowShareCard(false)} />
      )}

      {showSettings && (
        <SettingsModal
          settings={settings}
          onUpdate={setSettings}
          onResetAllProgress={handleResetAllProgress}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}

