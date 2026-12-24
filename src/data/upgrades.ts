import { EndingId, PlaystyleId, UpgradeDef } from '../types/game';

export interface PlaystyleConfig {
  id: PlaystyleId;
  name: string;
  tagline: string;
  startingCoins: number;
  bonuses: string[];
  rareWeightBonus: number;
  buyDiscountPct: number;
  sellBonusPct: number;
  negotiationBonus: number;
  fusionDiscountPct: number;
  fusionSuccessBonus: number;
  mutationBonus: number;
}

export const PLAYSTYLES: Record<PlaystyleId, PlaystyleConfig> = {
  collector: {
    id: 'collector',
    name: 'Collector',
    tagline: 'Hunts rare flaws and forbidden curiosities across the Nine Circles.',
    startingCoins: 500,
    bonuses: [
      '+12% chance for Rare, Epic & Legendary collateral',
      '+15% Reputation gain on rare acquisitions',
      'Bonus Soul Marks from Encyclopedia discoveries',
    ],
    rareWeightBonus: 0.12,
    buyDiscountPct: 0,
    sellBonusPct: 4,
    negotiationBonus: 1,
    fusionDiscountPct: 0,
    fusionSuccessBonus: 0,
    mutationBonus: 0,
  },
  merchant: {
    id: 'merchant',
    name: 'Merchant',
    tagline: 'Squeezes profit out of every sigh, grudge, and questionable memory.',
    startingCoins: 560,
    bonuses: [
      '+15% resale value on all collateral',
      '+2 Negotiation leverage & better opening offers',
      'Starts with 560 Soul Coins',
    ],
    rareWeightBonus: 0,
    buyDiscountPct: 8,
    sellBonusPct: 15,
    negotiationBonus: 2,
    fusionDiscountPct: 0,
    fusionSuccessBonus: 0,
    mutationBonus: 0,
  },
  alchemist: {
    id: 'alchemist',
    name: 'Defect Alchemist',
    tagline: 'Melts petty human weaknesses into monstrously valuable hybrids.',
    startingCoins: 500,
    bonuses: [
      '-50% Fusion service cost in the Lab',
      '+18% Fusion success rate & higher mutation odds',
      'Defect Research Lab unlocked from Day 1',
    ],
    rareWeightBonus: 0.04,
    buyDiscountPct: 0,
    sellBonusPct: 5,
    negotiationBonus: 0,
    fusionDiscountPct: 50,
    fusionSuccessBonus: 18,
    mutationBonus: 15,
  },
};

export const UPGRADES: UpgradeDef[] = [
  {
    id: 'upg_appraisal_lens',
    category: 'APPRAISAL',
    name: 'Brimstone Loupe',
    description: 'Sharpens appraisal lenses to narrow the gap between estimated and actual value.',
    maxLevel: 4,
    baseCost: 110,
    costStep: 90,
    effectPerLevel: '+14% appraisal accuracy & -20% appraisal fees',
  },
  {
    id: 'upg_negotiation_charisma',
    category: 'NEGOTIATION',
    name: 'Silver-Tongued Contract Ink',
    description: 'Improves counteroffer acceptance odds and grants extra customer patience.',
    maxLevel: 4,
    baseCost: 120,
    costStep: 95,
    effectPerLevel: '+10% haggle leverage & +1 patience every 2 levels',
  },
  {
    id: 'upg_storage_vault',
    category: 'STORAGE',
    name: 'Expanded Obsidian Vault',
    description: 'Adds reinforced mahogany shelves for storing more weird collateral.',
    maxLevel: 5,
    baseCost: 100,
    costStep: 80,
    effectPerLevel: '+2 inventory capacity slots per level',
  },
  {
    id: 'upg_marketing_neon',
    category: 'MARKETING',
    name: 'Hellfire Window Lantern',
    description: 'Draws wealthier visitors, collectors, and higher-rarity collateral to your door.',
    maxLevel: 4,
    baseCost: 130,
    costStep: 105,
    effectPerLevel: '+8% rare collateral odds & +1 extra daily customer at Lv 2/4',
  },
  {
    id: 'upg_curse_ward',
    category: 'CURSE_RESEARCH',
    name: 'Salt-and-Sulphur Scanner',
    description: 'Reveals hidden curses cheaply and softens nightly curse penalties.',
    maxLevel: 4,
    baseCost: 115,
    costStep: 85,
    effectPerLevel: '-25% Curse Scan cost & -15% nightly curse drain per level',
  },
  {
    id: 'upg_fusion_cauldron',
    category: 'FUSION',
    name: 'Abyssal Alembic',
    description: 'Stabilizes Defect Research Lab fusions and boosts mutation profit potential.',
    maxLevel: 4,
    baseCost: 140,
    costStep: 110,
    effectPerLevel: '+10% fusion success & +10% fused item value per level',
  },
];

export interface MetaPerkDef {
  id: string;
  name: string;
  cost: number;
  description: string;
}

export const META_PERKS: MetaPerkDef[] = [
  {
    id: 'perk_seed_capital',
    name: 'Inherited Petty Cash',
    cost: 40,
    description: 'Start every new run with +120 Soul Coins.',
  },
  {
    id: 'perk_extra_shelf',
    name: 'Secret Basement Crate',
    cost: 55,
    description: 'Start every new run with +2 inventory capacity.',
  },
  {
    id: 'perk_curse_sense',
    name: 'Sixth Sense for Bad Vibes',
    cost: 70,
    description: 'Start every run with Curse Research Lv 1 already installed.',
  },
  {
    id: 'perk_vip_bell',
    name: 'Infernal VIP Registry',
    cost: 90,
    description: 'Start every run with +12 Reputation and Marketing Lv 1.',
  },
];

export interface EndingDef {
  id: EndingId;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  soulMarksReward: number;
}

export const ENDINGS: Record<EndingId, EndingDef> = {
  ending_a_richest: {
    id: 'ending_a_richest',
    code: 'ENDING A',
    title: "Hell's Richest Pawnbroker",
    subtitle: 'Gold outweighs guilt in every ledger.',
    description:
      'You cleared the seven-day trial with overflowing coffers. Demon bankers now ask you for liquidity, and mortal sins trade at a 40% markup under your brass awning.',
    soulMarksReward: 85,
  },
  ending_b_collector: {
    id: 'ending_b_collector',
    code: 'ENDING B',
    title: 'The Great Collector',
    subtitle: 'Curator of humanity’s finest neuroses.',
    description:
      'Your shelves hold rare, epic, and legendary flaws whispered about across the Abyss. Archdemons book private tours just to admire your bottled social embarrassment.',
    soulMarksReward: 95,
  },
  ending_c_contracts: {
    id: 'ending_c_contracts',
    code: 'ENDING C',
    title: 'Master of Contracts',
    subtitle: 'Fine print is sharper than any pitchfork.',
    description:
      'Through shrewd negotiations, completed demonic contracts, and spotless reputation, you turned a bankrupt corner shop into Hell’s most influential brokerage.',
    soulMarksReward: 90,
  },
  ending_d_bankrupt: {
    id: 'ending_d_bankrupt',
    code: 'ENDING D',
    title: 'The Legendary Bankrupt',
    subtitle: 'Too absurd to fail, too broke to ignore.',
    description:
      'You barely scraped past Day 7 with comical debts and questionable trades—yet Hell’s gossip papers crowned you a folk hero of terrible business comedy.',
    soulMarksReward: 65,
  },
};
