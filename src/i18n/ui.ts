import {
  CollateralCategory,
  CurseCategory,
  CustomerIdentity,
  CustomerPersonality,
  EndingId,
  Language,
  PlaystyleId,
  Rarity,
} from '../types/game';

export const APP_TITLE_ZH = '灵魂拍卖行：只收奇葩抵押品';
export const APP_TITLE_EN = 'Soul Pawnshop: Weird Collaterals';

export const CATEGORY_ZH: Record<CollateralCategory, string> = {
  Emotion: '情感',
  Memory: '记忆',
  Personality: '人格',
  Habit: '习惯',
  'Social Experience': '社交经历',
  Desire: '欲望',
  Relationship: '关系',
  'Supernatural Defect': '超自然缺陷',
};

export const RARITY_ZH: Record<Rarity, string> = {
  Common: '普通',
  Uncommon: '不凡',
  Rare: '稀有',
  Epic: '史诗',
  Legendary: '传说',
};

export const CURSE_CATEGORY_ZH: Record<CurseCategory, string> = {
  Economic: '财务反噬',
  Market: '市场压制',
  Inventory: '库存占用',
  Negotiation: '谈判干扰',
  Fusion: '炼金扰动',
  Random: '混沌突发',
};

export const IDENTITY_ZH: Record<CustomerIdentity, string> = {
  Human: '凡人',
  'Demon employee': '恶魔社畜',
  'Hell noble': '地狱贵族',
  'Fallen angel': '堕落天使',
  'Failed businessman': '破产商人',
  Collector: '藏家',
  Merchant: '游商',
  Ghost: '幽灵',
  'Cursed traveler': '受诅旅人',
  'Unknown entity': '未知存在',
};

export const PERSONALITY_ZH: Record<CustomerPersonality, string> = {
  Greedy: '贪婪',
  Desperate: '走投无路',
  Shy: '羞怯',
  Arrogant: '傲慢',
  Dishonest: '狡猾说谎',
  Impulsive: '急躁冲动',
  Stubborn: '顽固',
  Mysterious: '神秘莫测',
  Naive: '天真好骗',
  Manipulative: '工于心计',
};

export const EVENT_CATEGORY_ZH: Record<string, string> = {
  Market: '市场波动',
  Financial: '财务稽查',
  Customer: '奇葩访客',
  Curse: '诅咒异动',
  Inventory: '库存奇变',
  'Rare Encounter': '罕见奇遇',
  Opportunity: '天降契机',
  'Special Visitor': '贵客临门',
};

export const UPGRADE_CATEGORY_ZH: Record<string, string> = {
  APPRAISAL: '鉴定增效',
  NEGOTIATION: '谈判威压',
  STORAGE: '库房扩容',
  MARKETING: '客流招揽',
  CURSE_RESEARCH: '诅咒排查',
  FUSION: '合成炼金',
};

export const PLAYSTYLE_ZH: Record<
  PlaystyleId,
  { name: string; tagline: string; bonuses: string[] }
> = {
  collector: {
    name: '奇珍收藏家',
    tagline: '穿梭九层地狱，专猎稀有缺陷与禁忌古玩。',
    bonuses: [
      '稀有、史诗与传说抵押品出现概率 +12%',
      '收购高稀有度藏品时声望提升 +15%',
      '解锁图鉴与通关时额外获得灵魂印记',
    ],
  },
  merchant: {
    name: '冷血奸商',
    tagline: '从每一声叹息、每一段怨恨里榨取最大差价。',
    bonuses: [
      '所有抵押品转手卖价 +15%',
      '谈判议价筹码 +2，开局压价更轻松',
      '开局自带 560 魂币启动资金',
    ],
  },
  alchemist: {
    name: '缺陷炼金师',
    tagline: '把鸡毛蒜皮的人性弱点熔铸成价值连城的诡谲异宝。',
    bonuses: [
      '实验室合成手续费减免 -50%',
      '合成成功率 +18%，且异变率大幅提高',
      '第 1 天即携带起始原料方便试验合成',
    ],
  },
};

export const UPGRADE_ZH: Record<
  string,
  { name: string; description: string; effectPerLevel: string }
> = {
  upg_appraisal_lens: {
    name: '硫磺精密放大镜',
    description: '打磨鉴定镜片，大幅缩小估算区间与真实市场价值之间的误差。',
    effectPerLevel: '每级提升 +14% 鉴定精准度并降低 -20% 鉴定费',
  },
  upg_negotiation_charisma: {
    name: '银舌契约墨水',
    description: '提高对方接受还价的概率，并增加顾客忍耐耐心上限。',
    effectPerLevel: '每级 +10% 谈判说服力，且每 2 级 +1 顾客耐心',
  },
  upg_storage_vault: {
    name: '黑曜石扩建金库',
    description: '加装加固桃花心木展架，用来堆放更多奇葩抵押品。',
    effectPerLevel: '每级额外增加 +2 格库房容量',
  },
  upg_marketing_neon: {
    name: '狱火橱窗灯笼',
    description: '招徕更阔绰的贵客、藏家与更高稀有度奇珍登门。',
    effectPerLevel: '每级 +8% 稀有品出现率，Lv2/4 额外 +1 每日访客',
  },
  upg_curse_ward: {
    name: '圣盐与硫磺扫描仪',
    description: '以更低代价识破隐藏诅咒，并削弱每晚的诅咒反噬扣费。',
    effectPerLevel: '每级 -25% 诅咒扫描费，且 -15% 夜间诅咒损耗',
  },
  upg_fusion_cauldron: {
    name: '深渊炼金蒸馏釜',
    description: '稳定缺陷研究实验室的合成反应，并推高异变产物的溢价潜力。',
    effectPerLevel: '每级 +10% 合成成功率，且融合产物基础价值 +10%',
  },
};

export const META_PERK_ZH: Record<string, { name: string; description: string }> = {
  perk_seed_capital: {
    name: '祖传零花私房钱',
    description: '每次开启新局时额外自带 +120 魂币。',
  },
  perk_extra_shelf: {
    name: '地下室秘密货箱',
    description: '每次开启新局时初始库存上限 +2 格。',
  },
  perk_curse_sense: {
    name: '晦气第六感',
    description: '每次开启新局自带 Lv 1 诅咒排查设施。',
  },
  perk_vip_bell: {
    name: '地狱贵宾名录',
    description: '每次开启新局初始声望 +12，并自带 Lv 1 客流推广。',
  },
};

export const ENDING_ZH: Record<
  EndingId,
  { code: string; title: string; subtitle: string; description: string }
> = {
  ending_a_richest: {
    code: '结局 A',
    title: '地狱首富典当大亨',
    subtitle: '在每一本账簿里，黄金都比良心更有分量。',
    description:
      '你顶着满满当当的金库熬过了七天试炼。恶魔银行家如今反过来找你借流动性资金，凡人罪孽挂在你家黄铜招牌下统统溢价 40% 成交。',
  },
  ending_b_collector: {
    code: '结局 B',
    title: '绝世大收藏家',
    subtitle: '全人类最精妙神经质的策展人。',
    description:
      '你的货架上陈列着整片深渊都在耳语传颂的稀有、史诗与传说级缺陷。大恶魔们甚至提前预约私人包场，只为一睹你瓶装社死记忆的芳容。',
  },
  ending_c_contracts: {
    code: '结局 C',
    title: '契约主宰者',
    subtitle: '密密麻麻的小字条款，比任何三叉戟都要锋利。',
    description:
      '凭借精明谈判、如期履约的恶魔订单与无可挑剔的行业口碑，你把一家破产街角小店做成了地狱最具话语权的经纪巨头。',
  },
  ending_d_bankrupt: {
    code: '结局 D',
    title: '传奇破产王',
    subtitle: '荒唐到不会倒闭，穷困到举世瞩目。',
    description:
      '你背着滑稽可笑的债务、靠着一串匪夷所思的交易惊险蹭过了第七天——而地狱八卦小报竟把你捧成了黑色幽默商界民间英雄。',
  },
};

export const HEADLINE_ZH: Record<string, string> = {
  'Circle 4 Nobles Crave Fresh Regret After Royal Banquet':
    '皇家宴会落幕，第四层贵族狂热求购新鲜悔恨',
  'Underworld Bureaucrats Panic-Buy Pretend Competence':
    '冥界官僚恐慌性抢购“假装很懂业务”的自信缺陷',
  'Lethe Mist Depresses Nostalgia Futures Across Limbo':
    '忘川迷雾笼罩灵薄狱，怀旧记忆期货全线承压',
  'Demon Clerks Trade Sleepless Habits at Record Premiums':
    '恶魔文员以创纪录高价高溢价转手失眠与熬夜习惯',
  'Midnight Gossip Fuels Volatile Relationship Index':
    '午夜八卦绯闻引爆情感关系指数剧烈震荡',
  'Supernatural Anomalies Spike Near Obsidian Exchange':
    '黑曜石交易所附近异象频发，超自然缺陷行情走俏',
  'Brimstone Investors Hedge Against Social Embarrassment':
    '硫磺街机构大举购入社交社死合约以对冲形象风险',
};

export const CONTRACT_ZH: Record<string, { title: string; client: string; description: string }> = {
  con_liquidator: {
    title: '清仓变现定额令',
    client: '恶魔财政部',
    description: '在第 7 天结束前累计售出至少 6 件抵押品。',
  },
  con_alchemist: {
    title: '奇美拉炼金公会委托',
    client: '缺陷研究协会',
    description: '在第 7 天前于实验室完成至少 2 次缺陷融合。',
  },
  con_tycoon: {
    title: '黑曜石储备金基准',
    client: '玛门银行第 9 分行',
    description: '在第 7 天前手中持有至少 900 魂币流动现金。',
  },
};

export const BM_TAGLINE_ZH: Record<string, string> = {
  'Fell off a Cerberus cargo cart': '刚从三头犬货运车上“掉”下来的',
  'No questions, no receipts': '不许打听来路，不开发票',
  'Slightly radioactive with regret': '略带悔恨辐射，拿稳了',
  'Auctioned by an anonymous archduke': '某位匿名大公秘密托卖的尾货',
};

export function translateShareCardHeadline(headline: string, lang: Language): string {
  if (lang === 'en') return headline;
  if (headline === "TODAY'S WORST DEAL") return '今日最冤大头亏本单';
  if (headline === "TODAY'S GREATEST STEAL") return '今日血赚惊天捡漏';
  if (headline === "TODAY'S PAWNSHOP DEAL") return '今日典当成交记录';
  return headline;
}

export function translateShareCardVerdict(verdict: string, lang: Language): string {
  if (lang === 'en') return verdict;
  if (verdict === 'LEGENDARY FINANCIAL DISASTER.') return '堪称地狱金融史上的传奇灾难。';
  if (verdict === 'DEMONS ARE TAKING NOTES.') return '连旁观恶魔都在拿小本本记笔记。';
  if (verdict === 'SOLID HELLISH TRADE.') return '非常扎实稳健的地狱买卖。';
  return verdict;
}

export function translateShareCardCurse(curseText: string, lang: Language): string {
  if (lang === 'en') return curseText;
  if (curseText === 'NONE (MIRACULOUSLY CLEAN).') return '无（奇迹般干净无瑕）';
  if (curseText === 'MYSTERIOUS CURSE.') return '神秘诅咒。';
  return curseText;
}

export function translateDynamicText(
  text: string,
  lang: Language,
  helpers?: {
    translateItemName?: (name: string) => string;
    translateCurseName?: (name: string) => string;
    translateCustomerName?: (name: string) => string;
    translateFlavor?: (flavor: string) => string;
    translateRecipeName?: (name: string) => string;
    translateEventTitle?: (title: string) => string;
  }
): string {
  if (lang === 'en' || !text) return text;

  const exactMap: Record<string, string> = {
    'Sulphur residue flares violet! Hidden curse unmasked.': '硫磺试纸骤然燃起紫焰！隐藏诅咒已显形。',
    'The scanner sputters ambiguously—curse traces remain faint.': '扫描仪噼啪作响含糊不清——诅咒残留依然微弱。',
    'Salt crystal stays clear. No active curse detected.': '圣盐结晶保持清澈。未检测到活跃诅咒。',
    'Insulting! Keep your dusty coins—I am taking my business elsewhere!':
      '真是羞辱人！留着你那沾灰的破钱吧——我上别家做生意去了！',
    'Enough haggling. I am done here.': '扯皮到此为止，这单我不谈了。',
    'They nervously adjust the wrapping—something cursed twitches inside.':
      '对方紧张地拢了拢包装纸——里面似乎有某种受诅之物抽动了一下。',
    'You pour them warm brimstone tea and listen patiently. They soften their stance and lower their price!':
      '你为对方斟上一杯温热的硫磺茶，静心倾听苦衷。对方态度软化并下调了要价！',
    'You tap the Hell Ledger sternly. They flinch and slash their asking price!':
      '你冷面敲响地狱总账本。对方心头一凛，当即大砍一截开价！',
    'They glare right back through your intimidation attempt—patience wears thin!':
      '对方毫不怯场，迎着你的施压瞪了回来——耐心所剩无几！',
    'You cite Clause 13-B of the Abyssal Pawn Code—forcing them to reveal a hidden curse and cut the price!':
      '你援引《深渊典当法》第 13-B 条——迫使对方当场供出隐藏诅咒并让价！',
    'You cite Clause 13-B of the Abyssal Pawn Code, trimming 15% off their demand.':
      '你援引《深渊典当法》第 13-B 条，硬生生削去了对方 15% 的开价。',
    'The alembic hisses violently and cools into a lump of Alchemical Slag!':
      '蒸馏釜剧烈喷汽，最终冷却成了一块炼金废渣！',
    'Not enough Soul Coins for appraisal fee.': '魂币不足，无法支付本次鉴定费用。',
    'Offer exceeds your available Soul Coins.': '你的出价超出了当前持有的魂币数。',
    'Not enough Soul Coins to buy this collateral!': '魂币不足，买不起这件抵押品！',
    'They pack up their strange artifact and step back into the brimstone alley.':
      '对方收起奇异物品，转身退回了硫磺弥漫的小巷。',
    'Not enough Soul Coins for that option.': '魂币不足，无法选择该项。',
    'Reputation fell to 0. Even the ghosts refuse to cross your threshold.':
      '声望跌至 0 点。现在连孤魂野鬼都不愿踏进你的门槛。',
    'Item not found in vault.': '金库中未找到该物品。',
    'Select two distinct items to fuse.': '请选择两件不同的物品进行合成。',
    'Both selected items must be in your vault.': '选中的两件物品必须都位于你的金库内。',
    'Upgrade already at max level.': '该设施升级已达最高等级。',
    'Insufficient Soul Coins.': '魂币不足。',
    'Vault full! Free space or upgrade Storage.': '金库已满！请先腾出空位或升级库房容量。',
    'Sold to Hell Market': '售往地狱自由市场',
    'LEGENDARY COLLATERAL ACQUIRED!': '传说级抵押品收入囊中！',
    'CATASTROPHIC OVERPAY + CURSE!': '天价踩坑 + 喜提诅咒！',
    'RARE UNDERWORLD ENCOUNTER!': '罕见冥界奇遇触发！',
    'ALCHEMICAL MUTATION SURGE!': '炼金异变大爆发！',
  };

  if (exactMap[text]) return exactMap[text];

  // Composite / dynamic patterns
  let m: RegExpMatchArray | null;

  // Appraisal messages
  m = text.match(/^Deep loupe scan narrows true resale range to (\d+)–(\d+) Soul Coins\.$/);
  if (m) return `精密放大镜将真实转手区间锁定在 ${m[1]}–${m[2]} 魂币之间。`;

  m = text.match(/^Rough estimate places resale around (\d+) Soul Coins \(±(\d+)%\)\.$/);
  if (m) return `粗略估算转手价值约 ${m[1]} 魂币（误差 ±${m[2]}%）。`;

  // Negotiation counter messages
  m = text.match(/^"Come on, meet me halfway at (\d+) Soul Coins and we shake on it\."$/);
  if (m) return `“行了，各退一步折中 ${m[1]} 魂币，咱俩拍板成交吧。”`;

  m = text.match(/^Watch yourself—(\d+) is way too low\. Best I can move to right now is (\d+) coins\.$/);
  if (m) return `注意分寸——${m[1]} 也太离谱了。我现在最多让步到 ${m[2]} 魂币。`;

  m = text.match(/^Hmm, (\d+) won’t cover my underworld bills\. How about (\d+) Soul Coins\?$/);
  if (m) return `嗯，${m[1]} 根本不够付地狱账单啊。${m[2]} 魂币怎么样？`;

  // Revealed hint suffix
  m = text.match(/^(.+) \(They nervously adjust the wrapping—something cursed twitches inside\.\)$/);
  if (m) {
    const inner = translateDynamicText(m[1], lang, helpers);
    return `${inner}（对方紧张地拢了拢包装纸——里面似乎有受诅之物动了一下。）`;
  }

  // Inspect with lie
  m = text.match(/^(.+) \("Clean as a whistle, I swear!"\)$/);
  if (m) {
    const flavor = helpers?.translateFlavor ? helpers.translateFlavor(m[1]) : m[1];
    return `${flavor}（“干净得跟哨子一样，我发誓绝无问题！”）`;
  }

  // Accept dialogue
  m = text.match(/^"Pleasure doing business! Keep (.+) out of direct sunlight\."$/);
  if (m) {
    const itemName = helpers?.translateItemName ? helpers.translateItemName(m[1]) : m[1];
    return `“合作愉快！记得让【${itemName}】远离阳光直射。”`;
  }

  // Fusion messages
  m = text.match(/^MUTATION SURGE! (.+) crystallized with 35% bonus purity!$/);
  if (m) {
    const recipe = helpers?.translateRecipeName ? helpers.translateRecipeName(m[1]) : m[1];
    return `异变激涌！『${recipe}』凝结出额外 35% 纯度结晶！`;
  }
  m = text.match(/^Recipe Discovered: (.+)!$/);
  if (m) {
    const recipe = helpers?.translateRecipeName ? helpers.translateRecipeName(m[1]) : m[1];
    return `解锁新配方：『${recipe}』！`;
  }
  m = text.match(/^Alchemical Mutation! Your defects merged into (.+)!$/);
  if (m) {
    const title = helpers?.translateItemName ? helpers.translateItemName(m[1]) : m[1];
    return `炼金异变！你的两份缺陷融合诞生了【${title}】！`;
  }
  m = text.match(/^Synthesis complete! Created (.+)\.$/);
  if (m) {
    const title = helpers?.translateItemName ? helpers.translateItemName(m[1]) : m[1];
    return `合成完成！炼出了【${title}】。`;
  }

  // Toasts with numbers
  m = text.match(/^Vault full \((\d+)\/(\d+) slots\)! Sell items or upgrade Storage first\.$/);
  if (m) return `金库已满（${m[1]}/${m[2]} 格）！请先出售藏品或升级库房容量。`;

  m = text.match(/^Need (\d+) Soul Coins for fusion catalyst\.$/);
  if (m) return `合成催化剂需要 ${m[1]} 魂币。`;

  m = text.match(/^Need (\d+) Soul Coins\.$/);
  if (m) return `需要 ${m[1]} 魂币。`;

  m = text.match(/^Cannot exceed Demon Bank debt cap of (\d+) coins\.$/);
  if (m) return `总欠款不可超过恶魔银行 ${m[1]} 魂币的授信上限。`;

  m = text.match(/^Curse purification costs (\d+) Soul Coins\.$/);
  if (m) return `诅咒净化仪式需要 ${m[1]} 魂币。`;

  // Streamer banner subtitles & tx labels
  m = text.match(/^(.+) entered your vault for (\d+) Soul Coins\.$/);
  if (m) {
    const name = helpers?.translateItemName ? helpers.translateItemName(m[1]) : m[1];
    return `【${name}】以 ${m[2]} 魂币入驻你的金库。`;
  }
  m = text.match(/^Paid (\d+) coins for (.+) \(worth (\d+)\) \+ (.+)!$/);
  if (m) {
    const itemName = helpers?.translateItemName ? helpers.translateItemName(m[2]) : m[2];
    const curseName = helpers?.translateCurseName ? helpers.translateCurseName(m[4]) : m[4];
    return `花 ${m[1]} 魂币买下【${itemName}】（实际仅值 ${m[3]}），还附赠【${curseName}】！`;
  }
  m = text.match(/^(.+) forged in the Defect Lab!$/);
  if (m) {
    const itemName = helpers?.translateItemName ? helpers.translateItemName(m[1]) : m[1];
    return `【${itemName}】在缺陷实验室熔铸诞生！`;
  }
  m = text.match(/^Bought from (.+)$/);
  if (m) {
    const cust = helpers?.translateCustomerName ? helpers.translateCustomerName(m[1]) : m[1];
    return `向 ${cust} 收购`;
  }

  // Event resolution suffixes
  m = text.match(/^(.+) \(Vault full—immediately brokered for \+(\d+) coins!\)$/);
  if (m) {
    return `${m[1]}（金库已满——已当场代售折现 +${m[2]} 魂币！）`;
  }
  m = text.match(/^(.+) Cleansed: (.+)\.$/);
  if (m) {
    const cName = helpers?.translateCurseName ? helpers.translateCurseName(m[2]) : m[2];
    return `${m[1]} 已净化诅咒：【${cName}】。`;
  }
  m = text.match(/^(.+) \(Your vault was already curse-free!\)$/);
  if (m) {
    return `${m[1]}（你的金库原本就干干净净，毫无诅咒！）`;
  }

  // Game Over reasons
  m = text.match(
    /^Failed to pay Day (\d+) rent of (\d+) Soul Coins \(had (\d+)\)\. The Demon Landlord repossessed your brass scales\.$/
  );
  if (m) {
    return `未能缴清第 ${m[1]} 天房租 ${m[2]} 魂币（当时仅余 ${m[3]}）。恶魔房东已查封没收你的黄铜天平。`;
  }
  m = text.match(/^Debt \((\d+) Soul Coins\) exceeded Demon Bank’s limit of (\d+)\.$/);
  if (m) {
    return `总债务（${m[1]} 魂币）突破恶魔银行 ${m[2]} 魂币极限红线。`;
  }

  // Fallback check if text itself is an event title
  if (helpers?.translateEventTitle) {
    const evt = helpers.translateEventTitle(text);
    if (evt !== text) return evt;
  }

  return text;
}
