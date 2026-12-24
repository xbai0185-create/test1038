export interface EventChoiceZh {
  label: string;
  description: string;
  resultText: string;
}

export interface EventZhEntry {
  title: string;
  description: string;
  choices: Record<string, EventChoiceZh>;
}

export const EVENT_ZH: Record<string, EventZhEntry> = {
  evt_01_shadow_pawn: {
    title: '离体的影子来敲门',
    description: '一个惊慌失措的男人试图典当自己的影子，而那团影子正礼貌地趴在天花板上挥手。',
    choices: {
      buy_shadow: {
        label: '花 90 魂币买下影子',
        description: '将一件“稀有”超自然缺陷收入库房。',
        resultText: '你把影子钉进天鹅绒盒子里。一笔轻松的利润正在招手。',
      },
      decline_shadow: {
        label: '把他们一并赶出门',
        description: '避免奇怪的午夜麻烦（声望 +2）。',
        resultText: '街坊传开口碑，说你这家当铺尊重最基本的光学定律。',
      },
    },
  },
  evt_02_rent_hike: {
    title: '地狱房租突击审计',
    description: '恶魔房东拍下一张冒火羊皮纸：因“环境烛烟污染”，今晚房产税暴涨。',
    choices: {
      accept_hike: {
        label: '嘟囔着记下房租 +45',
        description: '今晚应付房租增加 45 魂币。',
        resultText: '恶魔狂笑着离开，在你的账本上踩了一串煤灰脚印。',
      },
      bribe_auditor: {
        label: '桌下塞 25 魂币打点',
        description: '立刻支付 25 魂币，维持今晚房租不变。',
        resultText: '审计员眨了眨眼，在记录板上写下“未观测到任何蜡烛”。',
      },
    },
  },
  evt_03_collector_legend: {
    title: '天鹅绒斗篷贵客',
    description: '一位匿名藏家打开黄铜公文箱，里面嗡嗡共鸣着一件“传说”级凡人缺陷。',
    choices: {
      purchase_legend: {
        label: '当场支付 320 魂币买断',
        description: '必定获得一件传说级抵押品。',
        resultText: '公文箱咔哒合上。一件传说级异宝此刻正静卧在你的天鹅绒垫上！',
      },
      decline_legend: {
        label: '账面太紧，无福消受',
        description: '保住现金流，并因待客之道获得 +3 声望。',
        resultText: '藏家轻轻颔首致意，转身消散在硫磺薄雾中。',
      },
    },
  },
  evt_04_talking_item: {
    title: '库房藏品开始顶嘴',
    description: '储藏架上的某件东西清了清嗓子，开始大声点评你的定价策略。',
    choices: {
      bribe_silence: {
        label: '喂它一颗 20 魂币薄荷糖',
        description: '支付 20 魂币让架子安静，并净化 1 个随机诅咒。',
        resultText: '它心满意足地打了个嗝，不再向外散发霉运。',
      },
      let_rant: {
        label: '留着给客人当脱口秀看',
        description: '客人们觉得笑死了（声望 +3），不过流言也随之传开。',
        resultText: '两个小鬼还为它吐槽你发型的段子鼓掌叫好。',
      },
    },
  },
  evt_05_returning_customer: {
    title: '顾客上门要求记忆退款',
    description: '一位瞪大双眼的凡人折返店里，声称没了初中尴尬记忆后生活莫名空虚。',
    choices: {
      charge_nostalgia_fee: {
        label: '卖他一碗鸡汤话术（魂币 +75）',
        description: '收取一笔情感疏导咨询费。',
        resultText: '他钱包轻了 75 魂币，却迷糊觉得“黑历史确实塑造人格”。',
      },
      kind_counsel: {
        label: '免费给予温言宽慰（声望 +5）',
        description: '在整片街区赢取善意口碑。',
        resultText: '他感激涕零，并在“地狱点评”上给你留了五星好评。',
      },
    },
  },
  evt_06_jealousy_boom: {
    title: '舞会季引爆嫉妒狂潮',
    description: '大公年度假面舞会开幕！地狱里的每位贵族现在都在疯抢瓶装“情感”。',
    choices: {
      ride_wave: {
        label: '修改黑板牌价（情感 +30%）',
        description: '今日情感类大盘暴涨 +30%。',
        resultText: '贵族们疯狂囤积小肚鸡肠的嫉妒，情感类估值一飞冲天！',
      },
    },
  },
  evt_07_pawn_boss: {
    title: '打工人试图典当自家老板',
    description: '一名满头大汗的恶魔文员拖进一只保温杯，里面塞着个还在大喊大叫的中层主管。',
    choices: {
      buy_thermos: {
        label: '花 110 魂币买下这个“缺陷”',
        description: '获得一件稀有物品（或许附带轻微诅咒）。',
        resultText: '那只保温杯直到现在还在货架上嘶吼“周一记得对齐颗粒度”。',
      },
      refuse_hr: {
        label: '礼貌拒绝违反劳动法的交易',
        description: '因合法合规经营赢得 +4 声望。',
        resultText: '哪怕是地狱，大体上也是讲一点劳动法的。',
      },
    },
  },
  evt_08_shady_contract: {
    title: '无署名黑曜石信封',
    description: '一个由静电构成的存在把一份用发光红墨水写就的肥差契约推过你的柜台。',
    choices: {
      sign_blind: {
        label: '不看条款直接签字（魂币 +160，诅咒 +1）',
        description: '立得横财，但细则条款相当可疑。',
        resultText: '金币如雨倾泻上桌——与此同时，一道新诅咒死死扒住了你的库房！',
      },
      shred_it: {
        label: '塞进烛火里烧掉',
        description: '稳妥行事（声望 +2）。',
        resultText: '升腾的青烟短暂拼出“胆小鬼”三个字，随即消散。',
      },
    },
  },
  evt_09_mitosis: {
    title: '抵押品突发有丝分裂',
    description: '你库房里的某件情绪缺陷戏太多了，居然直接一分为二变成两份一模一样的复制品！',
    choices: {
      keep_twin: {
        label: '给双胞胎藏品登记入库！',
        description: '若库房尚有空位，将复制一件随机已拥有物品。',
        resultText: '双倍戏剧性，双倍转手利润！',
      },
    },
  },
  evt_10_anonymous_gift: {
    title: '匿名天鹅绒包裹',
    description: '有人在你店门口留下一只系着丝带的包裹，纸条写着：“谢谢你收走我 2016 年剪坏刘海的记忆。”',
    choices: {
      open_gift: {
        label: '拆开谢礼（魂币 +85 与不凡物品）',
        description: '笑纳这份感激之情。',
        resultText: '里面装着一袋魂币和一件“不凡”级奇珍！',
      },
    },
  },
  evt_11_memory_buyback: {
    title: '阔绰幽灵寻觅童年气息',
    description: '一位贵族幽灵只为闻一口瓶装怀旧味道，就肯掏出高价。',
    choices: {
      host_tasting: {
        label: '举办 30 秒记忆品鉴会（魂币 +110）',
        description: '立收一笔体面的顾问咨询费。',
        resultText: '幽灵喜极而泣，临走前留下丰厚小费。',
      },
    },
  },
  evt_12_meteor_flaw: {
    title: '坠落的社死流星',
    description: '一块散发微光的宇宙级尴尬碎片轻轻砸落到你的店门雨棚上。',
    choices: {
      claim_meteor: {
        label: '扛上货架陈列（史诗物品）',
        description: '获得一件史诗级抵押奇物。',
        resultText: '房梁压得吱呀作响，但那抹史诗级微光简直就是白花花的利润！',
      },
    },
  },
  evt_13_market_crash: {
    title: '欲望指数突然崩盘',
    description: '第二层爆红的一位冥想大师成功忽悠上万人发誓 24 小时“无欲无求”。',
    choices: {
      adjust_desire: {
        label: '硬扛低谷行情（欲望 -25%）',
        description: '今日欲望类下跌 25%——正是逢低抄底的好时机！',
        resultText: '欲望报价暂时跳水。聪明的商人都在此时吸货。',
      },
    },
  },
  evt_14_rival_shop: {
    title: '对街开了家同行快闪店',
    description: '“平价罪孽特快专营”挂起霓虹横幅，公然嘲笑你店里的老式天平。',
    choices: {
      undercut_promo: {
        label: '花 40 魂币发传单反击（声望 +6）',
        description: '把街区客人抢回来。',
        resultText: '街坊一致认为那家霓虹新店闻起来像廉价塑料味。',
      },
      ignore_rival: {
        label: '冷眼旁观不予理会（声望 -4）',
        description: '省下魂币，熬死对手。',
        resultText: '今天有几个闲逛的客人顺脚跑去对街瞧了瞧。',
      },
    },
  },
  evt_15_stolen_soul_claim: {
    title: '盗魂乌龙风波',
    description: '一位暴怒的旅人闯进店里大吼，说有人未经许可典当了他的完整灵魂。',
    choices: {
      prove_ledger: {
        label: '亮出逐项明细账本（声望 +4）',
        description: '证明你只收性格缺陷，从不收完整灵魂。',
        resultText: '他眯眼看完账本后尴尬道歉，还留下小费（魂币 +35）。',
      },
      bribe_quiet: {
        label: '退 50 魂币息事宁人',
        description: '迅速平息门前围观闹剧。',
        resultText: '他一边嘟囔着一边转身离开。',
      },
    },
  },
  evt_16_candle_wax_jackpot: {
    title: '柜台夹层藏有私房钱',
    description: '你在刮除桃花心木柜台上的旧蜡油时，一只暗格啪地弹了出来！',
    choices: {
      pocket_stash: {
        label: '笑纳 95 魂币',
        description: '破产的前任店主居然忘了他的应急小金库。',
        resultText: '九十五枚古旧魂币叮当清脆地落进收银抽屉。',
      },
    },
  },
  evt_17_habit_craze: {
    title: '自律邪教席卷灵薄狱',
    description: '全城都在抢购别人的坏“习惯”，就为了在仪式篝火里当众烧掉。',
    choices: {
      hike_habit: {
        label: '立刻上调习惯类标价（习惯 +28%）',
        description: '今日习惯类价格飙升 +28%。',
        resultText: '就连拖延症此刻都卖得像刚出炉的硫磺煎饼一样抢手！',
      },
    },
  },
  evt_18_exorcist_visit: {
    title: '平价驱咒游僧路过',
    description: '一位云游僧侣提出只收便宜工本费，用圣盐帮你擦洗一件闹鬼藏品。',
    choices: {
      hire_monk: {
        label: '支付 60 魂币净化 1 道诅咒',
        description: '永久净化你库房中一件受诅咒的物品。',
        resultText: '货架上传出一声微弱尖啸，随即那件遗物变得洁净透亮。',
      },
      decline_monk: {
        label: '留着圣盐预算过日子',
        description: '省下你的魂币。',
        resultText: '僧侣耸耸肩，顺着鹅卵石街道继续往前走去。',
      },
    },
  },
  evt_19_tax_rebate: {
    title: '对你有利的记账笔误',
    description: '地狱国库在核算你的破产纾困金时，不小心点错了一位小数点。',
    choices: {
      cash_rebate: {
        label: '立刻兑现这 120 魂币退税',
        description: '趁官僚们还没回过神来赶紧落袋。',
        resultText: '盖章、兑现、塞进柜台底下，一气呵成。',
      },
    },
  },
  evt_20_ghost_party: {
    title: '午夜幽灵开放日',
    description: '七位维多利亚幽灵穿过你的钥匙孔飘进来，围着你的“记忆”藏品啧啧称奇。',
    choices: {
      boost_memory: {
        label: '奉茶并上调记忆价格（记忆 +25%）',
        description: '记忆行情上涨 +25%，且声望 +3。',
        resultText: '幽灵们向来迷恋带点怀旧悲剧味儿的货色。',
      },
    },
  },
  evt_21_cringe_viral: {
    title: '黑历史在地狱全网爆火',
    description: '一位恶魔网红昨晚剪辑发布的《凡人社死瞬间合集》点击破百万。',
    choices: {
      ride_cringe: {
        label: '主推社交经历藏品（社交 +32%）',
        description: '社交经历类价格跳涨 +32%。',
        resultText: '今天全地狱都在追逐原汁原味的社死感！',
      },
    },
  },
  evt_22_hellhound_chew: {
    title: '流浪地狱犬闯入库房',
    description: '一只三头小狗溜达进柜台后面，正流着口水打量你架上的藏品。',
    choices: {
      toss_biscuit: {
        label: '买 30 魂币硫磺饼干打发它（声望 +4）',
        description: '保住库房库存，同时赢得街坊爱宠好感。',
        resultText: '三个狗头一齐欢快地摇起尾巴。',
      },
      shoo_dog: {
        label: '把它撵出去（有风险损失 1 件随机物品）',
        description: '省下 30 魂币，祈祷它嘴下留情。',
        resultText: '它撒腿狂奔冲出大门——中间那个狗嘴里正死死叼着你一件藏品！',
      },
    },
  },
  evt_23_noble_tip: {
    title: '地狱贵族颇为赏识',
    description: '路过的大公赞叹你那架黄铜天平包浆温润，随手甩来一袋金币。',
    choices: {
      bow_politely: {
        label: '行礼收下 80 魂币与 +3 声望',
        description: '经典老派贵族打赏。',
        resultText: '“记得勤剪烛芯，店主。”',
      },
    },
  },
  evt_24_supernatural_eclipse: {
    title: '第四层上空降下赤红日食',
    description: '诡异的紫色闪电在天空噼啪炸响，极大地激活了各类“超自然缺陷”。',
    choices: {
      attune_eclipse: {
        label: '高调摆出诡异遗物（超自然 +35%）',
        description: '超自然缺陷价格飙升 +35%。',
        resultText: '神秘学买家在门外排起了绕街长龙！',
      },
    },
  },
  evt_25_rent_discount: {
    title: '消防合规特别奖励',
    description: '今天早上你竟然真的清扫了硫磺烟囱，检查员当场惊呆。',
    choices: {
      claim_rebate: {
        label: '今晚房租立减 40 魂币',
        description: '实打实的房租减免！',
        resultText: '三百年来头一家通过检查的合规铺面。',
      },
    },
  },
  evt_26_relationship_gossip: {
    title: '大天使分手绯闻传遍八卦栏',
    description: '地狱小报头版沸腾，瞬间拉爆“关系”类藏品需求。',
    choices: {
      capitalize_drama: {
        label: '橱窗主推关系类藏品（关系 +26%）',
        description: '关系类估值暴涨 +26%。',
        resultText: '心碎八卦比冰镇硫磺柠檬水还好卖。',
      },
    },
  },
  evt_27_personality_auction: {
    title: '人格移植风潮',
    description: '为了应付周五的绩效面谈，小鬼们都在疯狂借用自信与毒舌人格。',
    choices: {
      raise_personality: {
        label: '标红推荐人格库存（人格 +25%）',
        description: '人格类价格上涨 +25%。',
        resultText: '冷嘲热讽与顽固自信眼下都卖得出天价。',
      },
    },
  },
  evt_28_curse_leak: {
    title: '隔壁诅咒罐子漏液了',
    description: '一位粗心的炼金术士把霉运废液洒进了两店共用的巷子排水沟。',
    choices: {
      mop_drain: {
        label: '花 35 魂币买盐粉封堵地漏',
        description: '把诅咒隔绝在店门之外。',
        resultText: '危机化解，就是地板闻起来隐约有点酸黄瓜味。',
      },
      ignore_leak: {
        label: '无视这股怪味（获得 1 个随机诅咒）',
        description: '省点钱，自担风险。',
        resultText: '某种看不见的东西在你展示柜里打了个喷嚏。',
      },
    },
  },
  evt_29_lucky_coin: {
    title: '双面人头魂币',
    description: '一位顾客临出门时掉落了一枚沉甸甸的古旧硬币。',
    choices: {
      keep_coin: {
        label: '往收银箱里记入 65 魂币',
        description: '在冥界，捡到就算你的。',
        resultText: '比寻常黄铜币还要亮上三分。',
      },
    },
  },
  evt_30_broken_scale: {
    title: '黄铜天平校准偏移',
    description: '你的鉴定天平吱嘎乱响，必须抹点深渊润滑油才肯消停。',
    choices: {
      oil_scale: {
        label: '花 25 魂币买正经保养油',
        description: '维持店铺专业度（声望 +2）。',
        resultText: '天平复归无声平衡，精确至毫厘。',
      },
    },
  },
  evt_31_streamer_auction: {
    title: '冥界怪诞大巴扎',
    description: '一支流浪剧团开价大甩卖，推出一只神秘天鹅绒盲盒箱。',
    choices: {
      buy_mystery_crate: {
        label: '买下神秘箱（130 魂币 → 稀有物品）',
        description: '保底开出一件稀有级抵押品。',
        resultText: '箱盖掀开，里面正闪耀着一件崭新的稀有级人类缺陷！',
      },
      pass_crate: {
        label: '礼貌摆手谢绝',
        description: '保留手中现金流。',
        resultText: '剧团跑着调唱着歌推车走远了。',
      },
    },
  },
  evt_32_memory_slump: {
    title: '忘川河雾漫入街区',
    description: '厚重的白雾从忘川河飘散而来，压低了“记忆”类商品的价格。',
    choices: {
      log_dip: {
        label: '更新账本行情（记忆 -20%）',
        description: '今日记忆类走低——正适合低价吃进。',
        resultText: '记忆类报价降温，给了投机买家抄底窗口。',
      },
    },
  },
  evt_33_emotion_slump: {
    title: '第一层斯多葛冷漠研讨会',
    description: '哲学家们联合宣布，在明天早上之前流露“情感”一律属于过时行为。',
    choices: {
      log_stoic: {
        label: '静候风潮过去（情感 -20%）',
        description: '今日情感类行情下跌 -20%。',
        resultText: '趁着情感便宜先攒点货，等明早反弹就赚了。',
      },
    },
  },
  evt_34_press_interview: {
    title: '《硫磺公报》上门专访',
    description: '一位记者小鬼举着炭笔问你，为什么会有人愿意典当童年社死回忆。',
    choices: {
      witty_quote: {
        label: '抛出一段机智金句（声望 +7）',
        description: '大幅提升大众口碑。',
        resultText: '“万事万物皆有价码——糟糕决定更是如此。”直接登上头版！',
      },
      sponsored_ad: {
        label: '顺便把店门雨棚广告位卖了（魂币 +85）',
        description: '要实惠不要面子（声望 -2）。',
        resultText: '门外多了一条丑横幅，不过你的钱袋子沉甸甸的。',
      },
    },
  },
  evt_35_angelic_drop: {
    title: '被海关没收的光环碎片',
    description: '一名笨手笨脚的小天使躲避缉私时掉下一件“不凡”遗物。',
    choices: {
      shelter_relic: {
        label: '不动声色收进柜台（不凡物品）',
        description: '白捡一件不凡物品。',
        resultText: '稳稳当当塞进了中层货架。',
      },
    },
  },
  evt_36_night_shift_tip: {
    title: '夜班渡船夫小额兑换',
    description: '卡戎的表弟顺路来把凡人口袋里翻出的零碎杂物换成零花钱。',
    choices: {
      trade_coins: {
        label: '撮合这笔兑换（魂币 +55）',
        description: '轻松赚一笔中介差价。',
        resultText: '午夜钟响前白赚一笔快钱。',
      },
    },
  },
  evt_37_alchemy_surge: {
    title: '炼金学徒打翻的实验品',
    description: '一个灰头土脸的学生赶着上课，把两团普通失败品留在了桌上。',
    choices: {
      keep_scraps: {
        label: '收下这批普通合成素材',
        description: '免费获得一件普通物品。',
        resultText: '正好拿去缺陷实验室当融合原料。',
      },
    },
  },
  evt_38_candle_boom: {
    title: '街区氛围照明优胜奖',
    description: '地区审美督察对你店里浓郁的哥特烛光氛围赞不绝口。',
    choices: {
      accept_award: {
        label: '领取 50 魂币奖金与 +3 声望',
        description: '硫磺巷最佳店面格调。',
        resultText: '小鬼信使专门送来一块精致的黄铜奖牌。',
      },
    },
  },
  evt_39_curse_bargain: {
    title: '吞咒蟾蜍现身柜台',
    description: '一只圆滚滚的黑曜石蟾蜍表示，只要 45 魂币就帮你舔干净库房里一道诅咒。',
    choices: {
      feed_toad: {
        label: '付 45 魂币请它净化 1 道诅咒',
        description: '移除库存中某件物品上的诅咒。',
        resultText: '“滋溜！”蟾蜍打了个紫色小饱嗝，一蹦一跳地走了。',
      },
      pet_toad: {
        label: '只是摸摸蟾蜍脑袋（声望 +2）',
        description: '免费吸蟾解压。',
        resultText: '手感出奇地像天鹅绒一样滑顺。',
      },
    },
  },
  evt_40_social_dip: {
    title: '宅家周拉开帷幕',
    description: '全街区的人突然决定窝在室内，拒绝任何眼神交流。',
    choices: {
      note_hermit: {
        label: '预计社交需求暂时走冷（社交 -18%）',
        description: '今日社交经历下跌 -18%。',
        resultText: '正好低价囤点社交奇闻。',
      },
    },
  },
  evt_41_habit_dip: {
    title: '灵薄狱新年立 Flag 周',
    description: '大约在接下来的 48 小时里，每个人都发誓自己已经彻底戒掉了坏习惯。',
    choices: {
      note_resolution: {
        label: '记下习惯类回落（习惯 -20%）',
        description: '今日习惯类报价下滑 -20%（很快就会反弹）。',
        resultText: '等周五大家纷纷破戒时就又涨回来了。',
      },
    },
  },
  evt_42_bank_audit_fee: {
    title: '恶魔银行账户维护费',
    description: '银行以“曾在黑曜石附近呼吸空气”为由收取一笔行政杂费。',
    choices: {
      pay_fee: {
        label: '乖乖缴纳 30 魂币',
        description: '躲不开的冥界官僚收费。',
        resultText: '至少那张收费回执还挺有浮雕质感的。',
      },
    },
  },
  evt_43_vip_referral: {
    title: '口口相传的热潮',
    description: '三位满意的幽灵昨晚在降灵俱乐部里大力夸赞你的秤童叟无欺。',
    choices: {
      welcome_wave: {
        label: '获得 +6 声望',
        description: '好名声瞬间传开！',
        resultText: '店门铜铃再次响起时，听起来都透着底气。',
      },
    },
  },
  evt_44_relic_crate_rare: {
    title: '送错地址的大公包裹',
    description: '快递员把一只上锁的天鹅绒箱落在了你后门，封条上印着“严禁典当”。',
    choices: {
      keep_crate: {
        label: '留着这件不凡奇物（声望 -2）',
        description: '白得一件不凡物品，传出轻微闲话。',
        resultText: '按《硫磺贸易法》第九条，谁捡到归谁。',
      },
      return_crate: {
        label: '原封退还失主（魂币 +70，声望 +4）',
        description: '从信使公会手里领一笔拾金不昧酬金。',
        resultText: '大公家的老管家亲自递来一笔体面的谢礼。',
      },
    },
  },
  evt_45_desire_boom: {
    title: '彩票狂热席卷第三层',
    description: '小鬼们正整箱整箱地扫货瓶装野心与一夜暴富白日梦！',
    choices: {
      promote_desire: {
        label: '主推欲望专区（欲望 +30%）',
        description: '欲望类价格上涨 +30%。',
        resultText: '贪婪的买家把你的柜台挤得水泄不通！',
      },
    },
  },
  evt_46_relationship_dip: {
    title: '炼狱前任停战协议',
    description: '无数前任们难得达成默契，一整个下午都没互相发骚扰消息。',
    choices: {
      log_peace: {
        label: '记录关系类走软（关系 -18%）',
        description: '关系类市场回调 -18%。',
        resultText: '正是低价吃进感情纠葛库存的好时候。',
      },
    },
  },
  evt_47_personality_dip: {
    title: '自我消融正念静修会',
    description: '半个街区去听了正念讲座，此刻全都显得心平气和到可疑。',
    choices: {
      log_chill: {
        label: '记下人格类走低（人格 -18%）',
        description: '今日人格类下跌 -18%。',
        resultText: '明天大家只要一堵车就会恢复原样了。',
      },
    },
  },
  evt_48_supernatural_dip: {
    title: '现实稳定日',
    description: '官僚们一口气修复了三个小型时空裂隙，让超自然缺陷需求暂歇。',
    choices: {
      log_patch: {
        label: '记录市场风平浪静（超自然 -18%）',
        description: '今日超自然缺陷走低 -18%。',
        resultText: '地狱上空难得风和日丽——至少能撑到明天又有人捅娄子为止。',
      },
    },
  },
  evt_49_imp_tip_jar: {
    title: '小费罐满溢而出',
    description: '你在小费罐上贴了张纸条“凑钱赎回我的尊严”，客人们笑得纷纷掏钱。',
    choices: {
      empty_jar: {
        label: '清点收获 45 魂币',
        description: '黑色幽默也能换钱花。',
        resultText: '四十五枚亮闪闪的魂币，外加一颗纽扣。',
      },
    },
  },
  evt_50_mystery_vault_echo: {
    title: '柜台忆起了更好的往昔',
    description: '一缕温暖的金色微光从桃花心木纹理间升起，抚平了满屋紧绷的气息。',
    choices: {
      absorb_warmth: {
        label: '净化 1 道诅咒并获得 +4 声望',
        description: '地狱中难得一见的柔和恩赐。',
        resultText: '整间当铺顿时变得轻盈、干净，甚至莫名多了一丝希望。',
      },
    },
  },
};
