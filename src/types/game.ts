export type GameScreen =
  | 'menu'
  | 'pawnshop'
  | 'inventory'
  | 'market'
  | 'fusion'
  | 'black_market'
  | 'bank'
  | 'map'
  | 'upgrades'
  | 'collection'
  | 'daily_summary'
  | 'victory'
  | 'gameover'
  | 'ending'
  | 'settings'
  | 'credits';

export type DayStage = 'morning' | 'business' | 'night';

export type PlaystyleId = 'collector' | 'merchant' | 'alchemist';

export type CollateralCategory =
  | 'Emotion'
  | 'Memory'
  | 'Personality'
  | 'Habit'
  | 'Social Experience'
  | 'Desire'
  | 'Relationship'
  | 'Supernatural Defect';

export type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary';

export type CurseCategory =
  | 'Economic'
  | 'Market'
  | 'Inventory'
  | 'Negotiation'
  | 'Fusion'
  | 'Random';

export type CustomerIdentity =
  | 'Human'
  | 'Demon employee'
  | 'Hell noble'
  | 'Fallen angel'
  | 'Failed businessman'
  | 'Collector'
  | 'Merchant'
  | 'Ghost'
  | 'Cursed traveler'
  | 'Unknown entity';

export type CustomerPersonality =
  | 'Greedy'
  | 'Dishonest'
  | 'Shy'
  | 'Arrogant'
  | 'Impulsive'
  | 'Stubborn'
  | 'Desperate'
  | 'Manipulative'
  | 'Naive'
  | 'Mysterious';

export type UpgradeCategory =
  | 'APPRAISAL'
  | 'NEGOTIATION'
  | 'STORAGE'
  | 'MARKETING'
  | 'CURSE_RESEARCH'
  | 'FUSION';

export type EndingId =
  | 'ending_a_richest'
  | 'ending_b_collector'
  | 'ending_c_contracts'
  | 'ending_d_bankrupt';

export interface CurseEffect {
  dailyCoinLoss?: number;
  marketCategory?: CollateralCategory;
  marketPenaltyPct?: number;
  extraStorageSlots?: number;
  patiencePenalty?: number;
  appraisalAccuracyPenalty?: number;
  fusionFailureBonus?: number;
  badEventChanceBonus?: number;
  sellBonusPct?: number;
  reputationDrain?: number;
}

export interface CurseDef {
  id: string;
  name: string;
  category: CurseCategory;
  severity: 1 | 2 | 3;
  description: string;
  flavorText: string;
  effect: CurseEffect;
}

export interface CollateralDef {
  id: string;
  name: string;
  description: string;
  category: CollateralCategory;
  rarity: Rarity;
  baseValue: number;
  marketSensitivity: number; // 0.5 to 2.0
  specialEffect: string;
  fusionTags: string[];
  flavorText: string;
  defaultCurseChance: number; // 0 to 1
  preferredCurseIds?: string[];
  fusionOnly?: boolean;
}

export interface OwnedItem {
  instanceId: string;
  defId: string;
  name: string;
  description: string;
  category: CollateralCategory;
  rarity: Rarity;
  baseValue: number;
  actualValue: number; // true intrinsic value with instance variance
  purchasePrice: number;
  marketSensitivity: number;
  specialEffect: string;
  flavorText: string;
  fusionTags: string[];
  curseId: string | null;
  curseRevealed: boolean;
  appraisedTier: 0 | 1 | 2; // 0 = unappraised, 1 = basic, 2 = advanced
  estimatedValue: number | null;
  acquiredDay: number;
  fromCustomerName?: string;
}

export interface CustomerTemplate {
  id: string;
  name: string;
  title: string;
  identity: CustomerIdentity;
  personality: CustomerPersonality;
  motivation: string;
  negotiationDifficulty: number; // 1 to 10
  patienceMax: number; // 2 to 5
  portraitKey: string;
  greetings: string[];
  acceptLines: string[];
  rejectLines: string[];
  angryLines: string[];
  hintLines: string[];
  preferredCategories: CollateralCategory[];
  specialTrait: string;
  unlockRequirement?: string;
}

export interface ActiveCustomer {
  templateId: string;
  name: string;
  title: string;
  identity: CustomerIdentity;
  personality: CustomerPersonality;
  motivation: string;
  negotiationDifficulty: number;
  patience: number;
  patienceMax: number;
  portraitKey: string;
  specialTrait: string;
  dialogue: string;
  mode: 'pawning' | 'buying'; // usually customer pawns item to player, rarely buys back
  offeredItem: OwnedItem; // item being presented (hidden fields until inspected/appraised)
  askingPrice: number;
  initialAskingPrice: number;
  minAcceptablePrice: number; // hidden target price
  inspected: boolean;
  appraisedBasic: boolean;
  appraisedAdvanced: boolean;
  curseScanned: boolean;
  abilityUsed: boolean;
  negotiationAttempts: number;
  lyingAboutValue: boolean;
  lyingAboutCurse: boolean;
  status: 'active' | 'accepted' | 'rejected' | 'walked_out';
}

export interface FusionRecipe {
  id: string;
  name: string;
  ingredientAId: string; // specific collateral def ID
  ingredientBId: string;
  resultDefId: string;
  description: string;
  bonusValueMultiplier: number;
  curseChance: number;
}

export interface EventChoice {
  id: string;
  label: string;
  description: string;
  outcomeType: 'coins' | 'reputation' | 'item' | 'curse' | 'market' | 'rent' | 'mixed';
  coinDelta?: number;
  reputationDelta?: number;
  rentDelta?: number;
  marketCategory?: CollateralCategory;
  marketDeltaPct?: number;
  grantRarity?: Rarity;
  removeRandomCurse?: boolean;
  addRandomCurse?: boolean;
  duplicateRandomItem?: boolean;
  loseRandomItem?: boolean;
  resultText: string;
}

export interface RandomEventDef {
  id: string;
  title: string;
  category:
    | 'Customer'
    | 'Market'
    | 'Financial'
    | 'Curse'
    | 'Inventory'
    | 'Special Visitor'
    | 'Rare Encounter'
    | 'Opportunity';
  rarity: 'common' | 'uncommon' | 'rare' | 'streamer';
  description: string;
  choices: EventChoice[];
}

export interface ActiveRandomEvent {
  eventId: string;
  title: string;
  category: RandomEventDef['category'];
  rarity: RandomEventDef['rarity'];
  description: string;
  choices: EventChoice[];
  resolvedText: string | null;
}

export interface MarketCategoryState {
  category: CollateralCategory;
  multiplier: number; // e.g., 1.25 for +25%
  previousMultiplier: number;
  trend: 'up' | 'down' | 'stable';
  history: number[];
}

export interface MarketState {
  day: number;
  headline: string;
  categories: Record<CollateralCategory, MarketCategoryState>;
}

export interface UpgradeDef {
  id: string;
  category: UpgradeCategory;
  name: string;
  description: string;
  maxLevel: number;
  baseCost: number;
  costStep: number;
  effectPerLevel: string;
  requiredShopLevel?: number;
}

export interface BlackMarketOffer {
  offerId: string;
  item: OwnedItem;
  price: number;
  sold: boolean;
  tagline: string;
}

export interface SpecialContract {
  id: string;
  title: string;
  client: string;
  description: string;
  targetType: 'sell_count' | 'own_rarity' | 'fuse_count' | 'reach_coins';
  targetValue: number;
  targetRarity?: Rarity;
  progress: number;
  rewardCoins: number;
  rewardReputation: number;
  penaltyCoins: number;
  deadlineDay: number;
  completed: boolean;
  failed: boolean;
}

export interface DailyLog {
  day: number;
  revenue: number;
  expenses: number;
  rentPaid: number;
  curseCost: number;
  netProfit: number;
  itemsAcquired: number;
  itemsSold: number;
  itemsFused: number;
  cursesTriggered: string[];
  reputationDelta: number;
  eventsOccurred: string[];
}

export interface TransactionRecord {
  id: string;
  day: number;
  type: 'buy' | 'sell' | 'fuse' | 'black_market' | 'rent' | 'loan' | 'event';
  itemName: string;
  price: number;
  actualValue: number;
  profitOrDelta: number;
  curseName: string | null;
  customerName?: string;
  label: string;
}

export interface ShareCardData {
  headline: string;
  itemName: string;
  purchasePrice: number;
  actualValue: number;
  curseText: string;
  verdict: string;
  day: number;
}

export type Language = 'en' | 'zh';

export interface GameSettings {
  language: Language;
  musicVolume: number;
  sfxVolume: number;
  textSpeed: 'slow' | 'normal' | 'instant';
  animationsEnabled: boolean;
  streamerMode: boolean;
}

export interface MetaProgress {
  soulMarks: number;
  totalRuns: number;
  victories: number;
  discoveredItemIds: string[];
  discoveredCurseIds: string[];
  discoveredRecipeIds: string[];
  encounteredCustomerIds: string[];
  unlockedEndingIds: EndingId[];
  unlockedPerkIds: string[];
  bestNetWorth: number;
  dailyChallengeCompletedDates: string[];
}

export interface TutorialState {
  active: boolean;
  step: number; // 0..8
  dismissed: boolean;
}

export interface StreamerBanner {
  id: string;
  title: string;
  subtitle: string;
  tone: 'gold' | 'crimson' | 'cursed';
}

export interface GameState {
  version: number;
  runActive: boolean;
  screen: GameScreen;
  day: number;
  maxDays: number;
  stage: DayStage;
  playstyle: PlaystyleId;
  isDailyChallenge: boolean;
  dailySeedStr: string;
  rngState: number;

  coins: number;
  debt: number;
  debtLimit: number;
  reputation: number; // 0..100
  shopLevel: number; // 1..5
  rentDue: number;

  inventory: OwnedItem[];
  baseCapacity: number;
  upgrades: Record<string, number>; // upgradeId -> level

  market: MarketState;
  customerQueue: ActiveCustomer[];
  currentCustomerIndex: number;
  blackMarketOffers: BlackMarketOffer[];
  activeContracts: SpecialContract[];
  completedContractsCount: number;

  activeEvent: ActiveRandomEvent | null;
  dailyLog: DailyLog;
  historyLogs: DailyLog[];
  transactions: TransactionRecord[];
  lastShareCard: ShareCardData | null;
  streamerBanner: StreamerBanner | null;
  tutorial: TutorialState;

  endingId: EndingId | null;
  gameOverReason: string | null;
  totalItemsSold: number;
  totalItemsFused: number;
  totalDealsDone: number;
  fusionSlotAId: string | null;
  fusionSlotBId: string | null;
  lastFusionOutcome: {
    success: boolean;
    mutated: boolean;
    item: OwnedItem | null;
    message: string;
  } | null;
  lastSavedAt: string | null;
}
