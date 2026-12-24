import { FusionRecipe } from '../types/game';

export const FUSION_RECIPES: FusionRecipe[] = [
  {
    id: 'rec_01',
    name: 'The Eternal Unfinished Project',
    ingredientAId: 'col_hab_01', // Endless Procrastination
    ingredientBId: 'col_per_01', // Perfectionism
    resultDefId: 'col_fus_01',
    description: 'Procrastination + Perfectionism = Endless revisions that never ship.',
    bonusValueMultiplier: 1.35,
    curseChance: 0.25,
  },
  {
    id: 'rec_02',
    name: 'The Mirror Demon',
    ingredientAId: 'col_per_02', // Vanity
    ingredientBId: 'col_per_03', // Inferiority Complex
    resultDefId: 'col_fus_02',
    description: 'Vanity + Inferiority Complex = Obsessive reflection that mocks and flatters.',
    bonusValueMultiplier: 1.4,
    curseChance: 0.35,
  },
  {
    id: 'rec_03',
    name: 'The Endless Empty Wallet',
    ingredientAId: 'col_des_02', // Greed
    ingredientBId: 'col_hab_02', // Forgetfulness
    resultDefId: 'col_fus_03',
    description: 'Greed + Forgetfulness = Riches forgotten the instant they touch your pocket.',
    bonusValueMultiplier: 1.35,
    curseChance: 0.35,
  },
  {
    id: 'rec_04',
    name: 'The Professional Eavesdropper',
    ingredientAId: 'col_soc_02', // Social Anxiety
    ingredientBId: 'col_per_06', // Curiosity
    resultDefId: 'col_fus_04',
    description: 'Social Anxiety + Curiosity = Silent mastery of everyone else’s drama.',
    bonusValueMultiplier: 1.3,
    curseChance: 0.25,
  },
  {
    id: 'rec_05',
    name: 'The Paranoia Crystal',
    ingredientAId: 'col_emo_01', // Uncontrollable Jealousy
    ingredientBId: 'col_emo_07', // Insecurity
    resultDefId: 'col_fus_05',
    description: 'Jealousy + Insecurity = Pure green suspicion crystal.',
    bonusValueMultiplier: 1.4,
    curseChance: 0.4,
  },
  {
    id: 'rec_06',
    name: 'The Diplomatic Smokescreen',
    ingredientAId: 'col_soc_03', // Apologize Without Meaning It
    ingredientBId: 'col_per_04', // Pretend Everything Is Fine
    resultDefId: 'col_fus_06',
    description: 'Fake Apology + Everything Is Fine = Corporate Hell perfection.',
    bonusValueMultiplier: 1.3,
    curseChance: 0.2,
  },
  {
    id: 'rec_07',
    name: 'The Midnight Existential Snack',
    ingredientAId: 'col_hab_07', // Midnight Cheese Cravings
    ingredientBId: 'col_emo_03', // 2 AM Existential Dread
    resultDefId: 'col_fus_07',
    description: 'Midnight Cheese + 2 AM Dread = Delicious cosmic gloom.',
    bonusValueMultiplier: 1.45,
    curseChance: 0.15,
  },
  {
    id: 'rec_08',
    name: 'The Phantom Debt Collector',
    ingredientAId: 'col_rel_02', // 300 Years Emotional Debt
    ingredientBId: 'col_per_13', // Petty Grudge Bank
    resultDefId: 'col_fus_08',
    description: 'Emotional Debt + Petty Grudge = Legendary underworld collection engine.',
    bonusValueMultiplier: 1.5,
    curseChance: 0.4,
  },
  {
    id: 'rec_09',
    name: 'The Perpetual Awkward Loop',
    ingredientAId: 'col_soc_08', // Same Direction Goodbye
    ingredientBId: 'col_mem_02', // Waving Back Wrong
    resultDefId: 'col_fus_09',
    description: 'Same-Way Goodbye + Misguided Wave = Infinite sidewalk paralysis.',
    bonusValueMultiplier: 1.4,
    curseChance: 0.2,
  },
  {
    id: 'rec_10',
    name: 'The Sovereign of Bad Decisions',
    ingredientAId: 'col_per_12', // Delusional Optimism
    ingredientBId: 'col_des_01', // Millionaire Without Working
    resultDefId: 'col_fus_10',
    description: 'Delusional Optimism + Lazy Riches = Unstoppable startup energy.',
    bonusValueMultiplier: 1.5,
    curseChance: 0.35,
  },
  {
    id: 'rec_11',
    name: 'The Echoing Heartbreak',
    ingredientAId: 'col_mem_01', // Memory of Being Rejected
    ingredientBId: 'col_rel_01', // Ex-Lover Guilt
    resultDefId: 'col_fus_11',
    description: 'Rejection + Ex Guilt = Symphonic emotional baggage.',
    bonusValueMultiplier: 1.35,
    curseChance: 0.35,
  },
  {
    id: 'rec_12',
    name: 'The Chronos Snooze Stone',
    ingredientAId: 'col_sup_06', // Misplaced Tuesday
    ingredientBId: 'col_hab_03', // Snooze Seventeen Times
    resultDefId: 'col_fus_12',
    description: 'Misplaced Tuesday + Snooze = Temporal rest artifact.',
    bonusValueMultiplier: 1.5,
    curseChance: 0.3,
  },
  {
    id: 'rec_13',
    name: 'Echoed Voicemail Heartbreak',
    ingredientAId: 'col_mem_12', // Unread Voicemail
    ingredientBId: 'col_rel_01', // Ex-Lover Guilt
    resultDefId: 'col_fus_11',
    description: 'Unread Voicemail + Ex Guilt = Haunted midnight audio.',
    bonusValueMultiplier: 1.3,
    curseChance: 0.3,
  },
  {
    id: 'rec_14',
    name: 'Weaponized Office Smokescreen',
    ingredientAId: 'col_soc_06', // Two-Hour Meeting
    ingredientBId: 'col_per_04', // Pretend Everything Is Fine
    resultDefId: 'col_fus_06',
    description: 'Pointless Meeting + Fake Smile = Corporate camouflage.',
    bonusValueMultiplier: 1.3,
    curseChance: 0.2,
  },
  {
    id: 'rec_15',
    name: 'Doomscroll Dread Synthesis',
    ingredientAId: 'col_hab_04', // Doomscrolling
    ingredientBId: 'col_emo_03', // 2 AM Dread
    resultDefId: 'col_fus_07',
    description: 'Doomscrolling + 2 AM Dread = Nocturnal malaise.',
    bonusValueMultiplier: 1.25,
    curseChance: 0.2,
  },
  {
    id: 'rec_16',
    name: 'Unstarted Hobby Project',
    ingredientAId: 'col_hab_10', // Impulsive Hobby Collecting
    ingredientBId: 'col_hab_01', // Endless Procrastination
    resultDefId: 'col_fus_01',
    description: 'Impulsive Hobbies + Procrastination = Attic full of dust.',
    bonusValueMultiplier: 1.3,
    curseChance: 0.25,
  },
  {
    id: 'rec_17',
    name: 'Mirror of Main Characters',
    ingredientAId: 'col_per_08', // Main Character Syndrome
    ingredientBId: 'col_per_02', // Vanity
    resultDefId: 'col_fus_02',
    description: 'Main Character + Vanity = Self-obsessed reflection demon.',
    bonusValueMultiplier: 1.35,
    curseChance: 0.35,
  },
  {
    id: 'rec_18',
    name: 'Lagging Mirror Demon',
    ingredientAId: 'col_sup_09', // Reflection Lags
    ingredientBId: 'col_per_02', // Vanity
    resultDefId: 'col_fus_02',
    description: 'Lagging Reflection + Vanity = Sentient haunted mirror.',
    bonusValueMultiplier: 1.4,
    curseChance: 0.35,
  },
  {
    id: 'rec_19',
    name: 'Spying Gossip Horn',
    ingredientAId: 'col_des_08', // Thirst for Gossip
    ingredientBId: 'col_per_06', // Curiosity
    resultDefId: 'col_fus_04',
    description: 'Gossip Thirst + Curiosity = Ultimate eavesdropping relic.',
    bonusValueMultiplier: 1.3,
    curseChance: 0.2,
  },
  {
    id: 'rec_20',
    name: 'Overdraft Wallet',
    ingredientAId: 'col_des_04', // Fear of Bank App
    ingredientBId: 'col_des_02', // Greed
    resultDefId: 'col_fus_03',
    description: 'Bank App Fear + Greed = Bottomless financial void.',
    bonusValueMultiplier: 1.35,
    curseChance: 0.35,
  },
  {
    id: 'rec_21',
    name: 'Impostor Paranoia Prism',
    ingredientAId: 'col_emo_12', // Impostor Syndrome
    ingredientBId: 'col_emo_01', // Jealousy
    resultDefId: 'col_fus_05',
    description: 'Impostor Syndrome + Jealousy = Hyper-vigilant crystal.',
    bonusValueMultiplier: 1.35,
    curseChance: 0.35,
  },
  {
    id: 'rec_22',
    name: 'Sovereign of Crypto Schemes',
    ingredientAId: 'col_des_12', // Ambition Without Plan
    ingredientBId: 'col_des_01', // Millionaire Without Working
    resultDefId: 'col_fus_10',
    description: 'Blind Ambition + Easy Money = Crown of reckless confidence.',
    bonusValueMultiplier: 1.45,
    curseChance: 0.35,
  },
  {
    id: 'rec_23',
    name: 'Eternal Name-Tag Loop',
    ingredientAId: 'col_soc_10', // Forgetting Names
    ingredientBId: 'col_soc_04', // Elevator Small Talk
    resultDefId: 'col_fus_09',
    description: 'Forgotten Name + Elevator Talk = Endless awkwardness.',
    bonusValueMultiplier: 1.35,
    curseChance: 0.2,
  },
  {
    id: 'rec_24',
    name: 'Conscience of Unspoken Grace',
    ingredientAId: 'col_emo_02', // Last Piece of Conscience
    ingredientBId: 'col_rel_13', // Forgiveness Never Spoken
    resultDefId: 'col_fus_08',
    description: 'Conscience + Forgiveness = Rare moral counterweight.',
    bonusValueMultiplier: 1.45,
    curseChance: 0.15,
  },
  {
    id: 'rec_25',
    name: 'Cursed Conscience Spark',
    ingredientAId: 'col_emo_10', // Ability to Feel Shame
    ingredientBId: 'col_emo_06', // Secondhand Embarrassment
    resultDefId: 'col_fus_05',
    description: 'Shame + Secondhand Cringe = Blinding self-awareness crystal.',
    bonusValueMultiplier: 1.35,
    curseChance: 0.3,
  },
  {
    id: 'rec_26',
    name: 'Bitter Barista Melancholy',
    ingredientAId: 'col_mem_06', // Burnt Coffee Date
    ingredientBId: 'col_hab_07', // Midnight Cheese
    resultDefId: 'col_fus_07',
    description: 'Burnt Coffee + Midnight Cheese = Comfort food for souls.',
    bonusValueMultiplier: 1.4,
    curseChance: 0.1,
  },
  {
    id: 'rec_27',
    name: 'Browser Tab Labyrinth',
    ingredientAId: 'col_hab_08', // 47 Browser Tabs
    ingredientBId: 'col_per_01', // Perfectionism
    resultDefId: 'col_fus_01',
    description: '47 Tabs + Perfectionism = Research that never becomes action.',
    bonusValueMultiplier: 1.35,
    curseChance: 0.25,
  },
  {
    id: 'rec_28',
    name: 'Waiter Slip Loop',
    ingredientAId: 'col_soc_05', // Enjoy Your Meal Too
    ingredientBId: 'col_mem_04', // Calling Teacher Mom
    resultDefId: 'col_fus_09',
    description: 'Waiter Slip + Teacher Mom = Pure condensed cringe.',
    bonusValueMultiplier: 1.4,
    curseChance: 0.2,
  },
  {
    id: 'rec_29',
    name: 'Toxic Crown of Ego',
    ingredientAId: 'col_des_13', // Crown of Unchecked Ego
    ingredientBId: 'col_rel_12', // Toxic Co-Dependency
    resultDefId: 'col_fus_10',
    description: 'Ego Crown + Toxic Bond = Monumental self-sabotage.',
    bonusValueMultiplier: 1.45,
    curseChance: 0.4,
  },
  {
    id: 'rec_30',
    name: 'Floating Shadow Chimera',
    ingredientAId: 'col_sup_01', // Detached Shadow
    ingredientBId: 'col_sup_03', // Gravity Allergy
    resultDefId: 'col_fus_13',
    description: 'Detached Shadow + Gravity Allergy = Weightless occult curio.',
    bonusValueMultiplier: 1.35,
    curseChance: 0.25,
  },
  {
    id: 'rec_31',
    name: 'Ghostly Signal Chimera',
    ingredientAId: 'col_sup_13', // Ghostly Wi-Fi
    ingredientBId: 'col_sup_08', // Elevator Music Aura
    resultDefId: 'col_fus_13',
    description: 'No-Bar Wi-Fi + Elevator Music = Endless hold-music spirit.',
    bonusValueMultiplier: 1.4,
    curseChance: 0.2,
  },
  {
    id: 'rec_32',
    name: 'Unclaimed Destiny Stone',
    ingredientAId: 'col_sup_12', // Unclaimed Destiny Glitch
    ingredientBId: 'col_des_03', // Unfulfilled Dream
    resultDefId: 'col_fus_12',
    description: 'Destiny Glitch + Unfulfilled Dream = Temporal rewrite relic.',
    bonusValueMultiplier: 1.5,
    curseChance: 0.25,
  },
];
