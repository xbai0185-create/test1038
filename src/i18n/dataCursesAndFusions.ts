export interface CurseTranslation {
  name: string;
  description: string;
  flavorText: string;
}

export const CURSE_ZH: Record<string, CurseTranslation> = {
  // ECONOMIC (8)
  curse_endless_regret: {
    name: '无尽追悔',
    description: '每晚在脑海反复回放陈年糗事，令你失神流失 35 灵魂币。',
    flavorText: '恶魔服务员祝你受刑愉快时，你为什么要顺嘴回一句“你也是”？',
  },
  curse_impulse_checkout: {
    name: '凌晨三点冲动下单',
    description: '每晚花掉 20 灵魂币签收你完全不记得买过的黑曜石神秘包裹。',
    flavorText: '十四个装饰骷髅头和一把人体工学草叉。',
  },
  curse_subscription_hell: {
    name: '遗忘的灵魂自动续费',
    description: '每晚自动扣款 45 灵魂币，支付灵薄狱健身房的僵尸会员费。',
    flavorText: '如需退订，请于凌晨 3:01 至 3:02 亲临第七层地狱柜台办理。',
  },
  curse_phantom_tax: {
    name: '追溯型罪孽税务稽查',
    description: '官僚小恶魔每晚强制征收 65 灵魂币，理由是“未申报的叹气行为”。',
    flavorText: '第 666-B 号表格三百年前就该交了。',
  },
  curse_tip_guilt: {
    name: '强迫性高额小费',
    description: '面对诅咒平板电脑死活点不下“不给小费”，每晚多花 18 灵魂币。',
    flavorText: '收银恶魔正死死盯着你的手指呢。',
  },
  curse_ex_nostalgia: {
    name: '突然开始想念前任',
    description: '每晚消耗 30 灵魂币写根本不该发出去的深夜地狱短信草稿，并损失 1 点声望。',
    flavorText: '还记得他们当年怎么刷爆你信用分的吗？奇怪，今晚居然觉得有点迷人。',
  },
  curse_crypto_bro: {
    name: '硫磺币死忠接盘侠',
    description: '每晚亏掉 40 灵魂币，用来死守某种早已归零的冥界空气币。',
    flavorText: '只要我不卖出，就不算亏对吧？',
  },
  curse_greed_aura: {
    name: '强迫症贪欲',
    description: '出售藏品价格提升 +12%，但每晚需花 30 灵魂币疏通各种打点费。',
    flavorText: '账本上金光闪闪，荷包却不知怎么一直在漏水。',
  },

  // MARKET (8)
  curse_emotion_crash: {
    name: '情感麻木',
    description: '存放在库房期间，「情绪」类藏品转售价值降低 18%。',
    flavorText: '顾客对着瓶装心碎一脸木然地发呆。',
  },
  curse_memory_rot: {
    name: '失忆迷雾',
    description: '存放在库房期间，「记忆」类藏品转售价值降低 15%。',
    flavorText: '连你自己都忘了把它塞在哪个架子上了。',
  },
  curse_cringe_contagion: {
    name: '社死传染源',
    description: '存放期间，「社交经历」类藏品转售价值降低 14%。',
    flavorText: '方圆三米内的所有人都会突然想起自己中学最丑的发型。',
  },
  curse_habit_relapse: {
    name: '破灭的新年决心',
    description: '存放期间，「习惯」类藏品转售价值降低 15%。',
    flavorText: '“周一就改，下个周一一定开始。”',
  },
  curse_ego_deflation: {
    name: '谦卑降维术',
    description: '存放期间，「性格」类藏品转售价值降低 16%。',
    flavorText: '突如其来的自知之明彻底砸穿了虚荣的溢价。',
  },
  curse_desire_drought: {
    name: '佛系冷漠霾',
    description: '存放期间，「欲望」类藏品转售价值降低 18%。',
    flavorText: '既然躺在黑曜石地板上免费又舒服，干嘛还想要东西呢？',
  },
  curse_ghosting_aura: {
    name: '永恒已读不回光环',
    description: '存放期间，「人际关系」类藏品转售价值降低 20%。',
    flavorText: '买家看了一眼报价后，安静地倒退着走出了门。',
  },
  curse_mundane_veil: {
    name: '官僚平庸之幕',
    description: '存放期间，「超自然缺陷」类藏品转售价值降低 22%。',
    flavorText: '能把上古不可名状之物变成一张潮湿的报税单。',
  },

  // INVENTORY (7)
  curse_bloated_ego: {
    name: '膨胀的行李',
    description: '持有期间在黑曜石库房额外占用 1 个格位。',
    flavorText: '这件缺陷拒绝与低阶创伤挤在同一个货架。',
  },
  curse_mansion_of_guilt: {
    name: '建筑级厚重内疚',
    description: '因情绪体积过于庞大，额外占用 2 个库房格位。',
    flavorText: '它要求拥有专属天鹅绒围栏和道歉铭牌。',
  },
  curse_hoarder_ghost: {
    name: '恋旧杂物囤积灵',
    description: '额外占用 1 个格位，塞满了“以后说不定用得上”的破罐子盖。',
    flavorText: '那个空了的悲伤小瓶子以后总归派得上用场嘛！',
  },
  curse_loud_whisper: {
    name: '刻薄窃窃私语',
    description: '额外占用 1 个货架格位，并每晚损耗 1 点声望。',
    flavorText: '待在展示柜里对你的站姿指指点点。',
  },
  curse_sticky_residue: {
    name: '灵质果酱黏液',
    description: '额外占用 1 个格位，且每晚要花 12 灵魂币买抹布清理柜台。',
    flavorText: '柜子里的每件物品现在都闻起来像过期悔恨。',
  },
  curse_shelf_jealousy: {
    name: '独占欲展示柜',
    description: '额外占用 1 个格位，并令来访顾客的耐心上限降低 1。',
    flavorText: '只要你多看一眼别的顾客手里的东西，它就在柜子里嘶嘶作响。',
  },
  curse_unfoldable_pride: {
    name: '折不起来的骄傲',
    description: '额外占用 1 个格位，并使鉴定准确度下降 10%。',
    flavorText: '死活不肯放进鉴定卡尺里测量。',
  },

  // NEGOTIATION (7)
  curse_social_anxiety: {
    name: '重度社交恐惧',
    description: '因为你一直回避眼神接触，顾客初始耐心减少 1 点。',
    flavorText: '你在心里排练了六遍“你好”，结果张嘴说成了“请多包涵”。',
  },
  curse_false_confidence: {
    name: '盲目自信迷障',
    description: '鉴定准确度降低 22%，让估值产生危险的虚高偏差。',
    flavorText: '你百分之百笃定这只被诅咒的臭袜子能卖出天价。',
  },
  curse_foot_in_mouth: {
    name: '毫无滤镜的实话实说',
    description: '每晚损失 2 点声望，且顾客耐心降低 1 点。',
    flavorText: '你一不小心当面告诉一位地狱贵族他左右两只角长得不太对称。',
  },
  curse_awkward_silence: {
    name: '震耳欲聋的冷场沉默',
    description: '讲价期间顾客耐心降低 1 点。',
    flavorText: '没人说话时，落地大摆钟的滴答声响得像在敲鼓。',
  },
  curse_bad_breath_aura: {
    name: '硫磺口臭光环',
    description: '每晚损失 1 点声望，并削减挑剔访客 1 点耐心。',
    flavorText: '宛如烤大蒜混合破碎承诺的芬芳。',
  },
  curse_math_blindness: {
    name: '小数点飘移症',
    description: '核算市场价值时，鉴定准确度降低 18%。',
    flavorText: '刚才是 400 还是 40.0 来着？算了先签字吧。',
  },
  curse_reputation_rot: {
    name: '来自地狱的差评轰炸',
    description: '通过地狱口碑传播，每晚固定损失 3 点声望。',
    flavorText: '一星差评：掌柜闻起来像绝望，还把我童年记忆狠狠压价。',
  },

  // FUSION (7)
  curse_unstable_alchemy: {
    name: '不稳定炼金共振',
    description: '存放于库房期间，合成失败风险增加 +15%。',
    flavorText: '大锅在沸腾溢锅前还会阴阳怪气地吐槽你几句。',
  },
  curse_perfectionist_stall: {
    name: '分析瘫痪症',
    description: '合成失败风险 +10%，同时增加 8% 的鉴定误差。',
    flavorText: '等等——刚才搅拌是按顺时针还是按存在主义顺时针来着？',
  },
  curse_chaotic_catalyst: {
    name: '狂野异变催化',
    description: '合成失败风险增加 +12%，更容易引出失控的结果。',
    flavorText: '能把严谨配方炼成尖叫的茶壶。',
  },
  curse_volatile_guilt: {
    name: '焦灼的良知',
    description: '合成失败风险 +18%，且每晚流失 15 灵魂币。',
    flavorText: '隐约散发着焦头发和狡辩推诿的气息。',
  },
  curse_contaminated_vial: {
    name: '交叉污染的旧创伤',
    description: '实验室全体合成失败风险提高 +8%。',
    flavorText: '有人上次用完蒸馏瓶没把陈年怨气洗干净。',
  },
  curse_bitter_sediment: {
    name: '怨念沉淀渣',
    description: '合成失败风险 +14%，且「习惯」类市场售价 -10%。',
    flavorText: '顽固地粘在每一口炼金坩埚锅底。',
  },
  curse_paradox_ash: {
    name: '悖论余烬',
    description: '存放期间合成失败风险增加 +22%。',
    flavorText: '这些灰烬坚称自己在生火之前就已经存在了。',
  },

  // RANDOM (7)
  curse_bad_luck: {
    name: '高浓度厄运体',
    description: '负面随机事件风险 +20%，且每晚破财 15 灵魂币。',
    flavorText: '连黑猫看到你都要绕道走，免得被你的倒霉现场吓到。',
  },
  curse_memory_echo: {
    name: '记忆回响错乱',
    description: '诡异事件概率 +12%，且鉴定结果产生 10% 模糊偏差。',
    flavorText: '刚才这位客人十分钟前是不是已经站在这里过了？',
  },
  curse_jinxed_bell: {
    name: '招灾门铃',
    description: '招来奇葩事故（负面事件 +18%）且每晚损失 1 点声望。',
    flavorText: '门铃每次一响，走进来的家伙手里都抱着个诡异湿透的纸箱。',
  },
  curse_murphys_ledger: {
    name: '墨菲的账本墨水',
    description: '坏事概率飙升 +25%，并每晚流失 25 灵魂币。',
    flavorText: '凡是可能出搞笑幺蛾子的地方，就一定会出幺蛾子。',
  },
  curse_poltergeist_intern: {
    name: '捣蛋鬼实习生',
    description: '混乱事件风险 +10%，且用订书机神龛多占掉 1 个仓库格位。',
    flavorText: '零薪水、看不见，还会按尖叫分贝重新排列你的账簿。',
  },
  curse_glitch_in_limbo: {
    name: '现实打嗝故障',
    description: '混乱事件风险 +15%，并令鉴定误差增加 12%。',
    flavorText: '每周二你的柜台都会短暂变成一滩燕麦粥。',
  },
  curse_hellhound_magnet: {
    name: '流浪地狱犬磁石',
    description: '每晚赔付 22 灵魂币咬坏家具费，并增加 +15% 事件混乱度。',
    flavorText: '三个脑袋，零服从训练。',
  },
};

export interface FusionTranslation {
  name: string;
  description: string;
}

export const FUSION_ZH: Record<string, FusionTranslation> = {
  rec_01: {
    name: '永恒烂尾工程',
    description: '拖延症 + 完美主义 = 永远改不完也永远交不了稿的无限修改。',
  },
  rec_02: {
    name: '魔镜魅影',
    description: '虚荣心 + 自卑情结 = 一边吹捧一边嘲讽你的病态镜灵。',
  },
  rec_03: {
    name: '无底空钱包',
    description: '贪婪 + 健忘症 = 刚进兜就彻底忘了花哪儿去的财富黑洞。',
  },
  rec_04: {
    name: '职业吃瓜潜听者',
    description: '社交恐惧 + 好奇心 = 默默掌握全场八卦的终极吃瓜大师。',
  },
  rec_05: {
    name: '偏执疑心水晶',
    description: '嫉妒心 + 不安全感 = 纯粹的翠绿猜忌结晶。',
  },
  rec_06: {
    name: '外交官烟雾弹',
    description: '虚假道歉 + 一切都好 = 地狱职场话术巅峰。',
  },
  rec_07: {
    name: '午夜存在主义宵夜',
    description: '半夜碎芝士 + 凌晨两点的恐慌 = 美味又忧郁的宇宙夜宵。',
  },
  rec_08: {
    name: '幽灵催债引擎',
    description: '情感债务 + 记仇本 = 传奇级冥界追债机器。',
  },
  rec_09: {
    name: '永恒尴尬死循环',
    description: '同路道别 + 错位挥手 = 无限持续的人行道卡死僵局。',
  },
  rec_10: {
    name: '糟糕决策之主权冠冕',
    description: '盲目乐观 + 不劳而获 = 势不可挡的盲创商业能量。',
  },
  rec_11: {
    name: '回响心碎晶簇',
    description: '被拒绝记忆 + 前任愧疚 = 交响乐级别的情感包袱。',
  },
  rec_12: {
    name: '时序贪睡之石',
    description: '丢失的星期二 + 贪睡闹钟 = 掌控时间线休眠的秘宝。',
  },
  rec_13: {
    name: '回响语音信箱心碎',
    description: '未听语音 + 前任愧疚 = 闹鬼的午夜声波记忆。',
  },
  rec_14: {
    name: '武器级职场烟雾弹',
    description: '无意义长会 + 假笑面具 = 企业级职场隐身迷彩。',
  },
  rec_15: {
    name: '刷屏恐慌合成体',
    description: '熬夜刷手机 + 凌晨恐慌 = 浓稠的深夜抑郁雾气。',
  },
  rec_16: {
    name: '永远没开始的爱好工程',
    description: '三分钟热度 + 拖延症 = 堆满灰尘的阁楼杂物箱。',
  },
  rec_17: {
    name: '主角妄想魔镜',
    description: '主角光环妄想 + 虚荣心 = 极致自恋的魔镜精灵。',
  },
  rec_18: {
    name: '延迟倒影魔镜',
    description: '慢两秒的倒影 + 虚荣心 = 拥有自我意识的闹鬼镜。',
  },
  rec_19: {
    name: '窃听八卦号角',
    description: '八卦渴求 + 好奇心 = 终极听墙角神器。',
  },
  rec_20: {
    name: '透支空钱包',
    description: '不敢看银行App + 贪婪 = 无底金融黑洞。',
  },
  rec_21: {
    name: '冒牌疑心棱镜',
    description: '冒牌者综合征 + 嫉妒心 = 过度警觉的多疑水晶。',
  },
  rec_22: {
    name: '空气币暴富冠冕',
    description: '盲目野心 + 躺赢暴富梦 = 鲁莽自信之王冠。',
  },
  rec_23: {
    name: '忘名社交死循环',
    description: '三秒忘名 + 电梯尴尬闲聊 = 永无止境的社交僵局。',
  },
  rec_24: {
    name: '未言之宽恕的良知',
    description: '仅存良心 + 未言宽恕 = 罕见的道德平衡神物。',
  },
  rec_25: {
    name: '受咒羞耻心火花',
    description: '羞耻心 + 二手社死 = 令人目眩的自我反省结晶。',
  },
  rec_26: {
    name: '苦涩咖啡师之忧郁',
    description: '焦苦咖啡 + 半夜芝士 = 慰藉幽魂的深夜套餐。',
  },
  rec_27: {
    name: '标签页迷宫工程',
    description: '47个标签页 + 完美主义 = 永远停留在“查资料”的行动瘫痪。',
  },
  rec_28: {
    name: '嘴瓢礼貌死循环',
    description: '回服务员“您也是” + 喊老师“妈” = 高纯度浓缩社死。',
  },
  rec_29: {
    name: '病态自负王冠',
    description: '傲慢王冠 + 病态依赖 = 史诗级自我拆台圣物。',
  },
  rec_30: {
    name: '浮空黑影奇美拉',
    description: '离家出走的影子 + 重力过敏 = 失重状态的秘术奇物。',
  },
  rec_31: {
    name: '幽灵信号奇美拉',
    description: '零格信号Wi-Fi + 电梯背景音 = 永恒电话等待音之灵。',
  },
  rec_32: {
    name: '无主天命之石',
    description: '命运故障 + 未竟梦想 = 改写人生时间线的稀世神石。',
  },
};
