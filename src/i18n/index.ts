import { COLLATERAL_BY_ID } from '../data/collaterals';
import { CURSES } from '../data/curses';
import { CUSTOMERS } from '../data/customers';
import { RANDOM_EVENTS } from '../data/events';
import { FUSION_RECIPES } from '../data/fusions';
import { PLAYSTYLES, UPGRADES } from '../data/upgrades';
import {
  ActiveCustomer,
  ActiveRandomEvent,
  BlackMarketOffer,
  CollateralCategory,
  CollateralDef,
  CurseCategory,
  CurseDef,
  CustomerIdentity,
  CustomerPersonality,
  CustomerTemplate,
  EndingId,
  EventChoice,
  FusionRecipe,
  Language,
  OwnedItem,
  PlaystyleId,
  RandomEventDef,
  Rarity,
  SpecialContract,
  UpgradeDef,
} from '../types/game';
import { COLLATERAL_ZH } from './dataCollaterals';
import { CURSE_ZH, FUSION_ZH } from './dataCursesAndFusions';
import { CUSTOMER_ZH } from './dataCustomers';
import { EVENT_ZH } from './dataEvents';
import {
  BM_TAGLINE_ZH,
  CATEGORY_ZH,
  CONTRACT_ZH,
  CURSE_CATEGORY_ZH,
  ENDING_ZH,
  EVENT_CATEGORY_ZH,
  HEADLINE_ZH,
  IDENTITY_ZH,
  META_PERK_ZH,
  PERSONALITY_ZH,
  PLAYSTYLE_ZH,
  RARITY_ZH,
  translateDynamicText as translateDynamicRaw,
  translateShareCardCurse,
  translateShareCardHeadline,
  translateShareCardVerdict,
  UPGRADE_CATEGORY_ZH,
  UPGRADE_ZH,
} from './ui';

export * from './ui';

export function tCategory(cat: CollateralCategory, lang: Language): string {
  return lang === 'zh' ? CATEGORY_ZH[cat] ?? cat : cat;
}

export function tRarity(rarity: Rarity, lang: Language): string {
  return lang === 'zh' ? RARITY_ZH[rarity] ?? rarity : rarity;
}

export function tCurseCategory(cat: CurseCategory, lang: Language): string {
  return lang === 'zh' ? CURSE_CATEGORY_ZH[cat] ?? cat : cat;
}

export function tIdentity(id: CustomerIdentity, lang: Language): string {
  return lang === 'zh' ? IDENTITY_ZH[id] ?? id : id;
}

export function tPersonality(p: CustomerPersonality, lang: Language): string {
  return lang === 'zh' ? PERSONALITY_ZH[p] ?? p : p;
}

export function tEventCategory(cat: string, lang: Language): string {
  return lang === 'zh' ? EVENT_CATEGORY_ZH[cat] ?? cat : cat;
}

export function tUpgradeCategory(cat: string, lang: Language): string {
  return lang === 'zh' ? UPGRADE_CATEGORY_ZH[cat] ?? cat : cat;
}

// Build fast reverse maps for dynamic text lookups (names/flavors -> zh)
const ITEM_NAME_TO_ZH: Record<string, string> = {};
const FLAVOR_TO_ZH: Record<string, string> = {};
for (const [id, def] of Object.entries(COLLATERAL_BY_ID)) {
  const zh = COLLATERAL_ZH[id];
  if (zh) {
    ITEM_NAME_TO_ZH[def.name] = zh.name;
    FLAVOR_TO_ZH[def.flavorText] = zh.flavorText;
  }
}

const CURSE_NAME_TO_ZH: Record<string, string> = {};
for (const c of CURSES) {
  const zh = CURSE_ZH[c.id];
  if (zh) CURSE_NAME_TO_ZH[c.name] = zh.name;
}

const CUST_NAME_TO_ZH: Record<string, string> = {};
for (const c of CUSTOMERS) {
  const zh = CUSTOMER_ZH[c.id];
  if (zh) CUST_NAME_TO_ZH[c.name] = zh.name;
}

const RECIPE_NAME_TO_ZH: Record<string, string> = {};
for (const r of FUSION_RECIPES) {
  const zh = FUSION_ZH[r.id];
  if (zh) RECIPE_NAME_TO_ZH[r.name] = zh.name;
}

const EVENT_TITLE_TO_ZH: Record<string, string> = {};
for (const e of RANDOM_EVENTS) {
  const zh = EVENT_ZH[e.id];
  if (zh) EVENT_TITLE_TO_ZH[e.title] = zh.title;
}

export function translateItemName(name: string, lang: Language, defId?: string): string {
  if (lang === 'en') return name;
  if (defId && COLLATERAL_ZH[defId]) {
    if (name.startsWith('Mutated ')) {
      const baseName = name.slice('Mutated '.length);
      const baseZh = ITEM_NAME_TO_ZH[baseName] ?? COLLATERAL_ZH[defId].name;
      return `异变·${baseZh}`;
    }
    if (ITEM_NAME_TO_ZH[name]) return ITEM_NAME_TO_ZH[name];
    // Generic Chimera / Fused fallback
    let m = name.match(/^Radiant (.+)-(.+) Anomaly$/);
    if (m) {
      const catA = CATEGORY_ZH[m[1] as CollateralCategory] ?? m[1];
      const catB = CATEGORY_ZH[m[2] as CollateralCategory] ?? m[2];
      return `辉光「${catA}×${catB}」异变体`;
    }
    m = name.match(/^Fused (.+) & (.+)$/);
    if (m) {
      return `融合体「${m[1]} × ${m[2]}」`;
    }
    if (name === COLLATERAL_BY_ID[defId]?.name) {
      return COLLATERAL_ZH[defId].name;
    }
  }
  if (ITEM_NAME_TO_ZH[name]) return ITEM_NAME_TO_ZH[name];
  if (name.startsWith('Mutated ')) {
    const rest = name.slice('Mutated '.length);
    return `异变·${ITEM_NAME_TO_ZH[rest] ?? rest}`;
  }
  const radMatch = name.match(/^Radiant (.+)-(.+) Anomaly$/);
  if (radMatch) {
    const catA = CATEGORY_ZH[radMatch[1] as CollateralCategory] ?? radMatch[1];
    const catB = CATEGORY_ZH[radMatch[2] as CollateralCategory] ?? radMatch[2];
    return `辉光「${catA}×${catB}」异变体`;
  }
  const fusMatch = name.match(/^Fused (.+) & (.+)$/);
  if (fusMatch) {
    return `融合体「${fusMatch[1]} × ${fusMatch[2]}」`;
  }
  return name;
}

export function localizeCollateralDef(def: CollateralDef, lang: Language) {
  if (lang === 'en') {
    return {
      name: def.name,
      description: def.description,
      specialEffect: def.specialEffect,
      flavorText: def.flavorText,
    };
  }
  const zh = COLLATERAL_ZH[def.id];
  if (!zh) {
    return {
      name: def.name,
      description: def.description,
      specialEffect: def.specialEffect,
      flavorText: def.flavorText,
    };
  }
  return zh;
}

export function localizeOwnedItem(item: OwnedItem, lang: Language) {
  if (lang === 'en') {
    return {
      name: item.name,
      description: item.description,
      specialEffect: item.specialEffect,
      flavorText: item.flavorText,
      fromCustomerName: item.fromCustomerName,
    };
  }
  const zh = COLLATERAL_ZH[item.defId];
  return {
    name: translateItemName(item.name, lang, item.defId),
    description: zh?.description ?? item.description,
    specialEffect: zh?.specialEffect ?? item.specialEffect,
    flavorText: zh?.flavorText ?? item.flavorText,
    fromCustomerName:
      item.fromCustomerName === 'Hell Black Market'
        ? '地狱黑市'
        : CUST_NAME_TO_ZH[item.fromCustomerName ?? ''] ??
          EVENT_TITLE_TO_ZH[item.fromCustomerName ?? ''] ??
          item.fromCustomerName,
  };
}

export function localizeCurse(curse: CurseDef, lang: Language) {
  if (lang === 'en') {
    return { name: curse.name, description: curse.description, flavorText: curse.flavorText };
  }
  return CURSE_ZH[curse.id] ?? {
    name: curse.name,
    description: curse.description,
    flavorText: curse.flavorText,
  };
}

export function localizeCurseName(name: string, lang: Language): string {
  if (lang === 'en') return name;
  return CURSE_NAME_TO_ZH[name] ?? name;
}

export function localizeFusion(recipe: FusionRecipe, lang: Language) {
  if (lang === 'en') {
    return { name: recipe.name, description: recipe.description };
  }
  return FUSION_ZH[recipe.id] ?? { name: recipe.name, description: recipe.description };
}

export function localizeCustomerTemplate(tpl: CustomerTemplate, lang: Language) {
  if (lang === 'en') {
    return {
      name: tpl.name,
      title: tpl.title,
      motivation: tpl.motivation,
      specialTrait: tpl.specialTrait,
    };
  }
  const zh = CUSTOMER_ZH[tpl.id];
  if (!zh) {
    return {
      name: tpl.name,
      title: tpl.title,
      motivation: tpl.motivation,
      specialTrait: tpl.specialTrait,
    };
  }
  return {
    name: zh.name,
    title: zh.title,
    motivation: zh.motivation,
    specialTrait: zh.specialTrait,
  };
}

export function localizeActiveCustomer(cust: ActiveCustomer, lang: Language) {
  if (lang === 'en') {
    return {
      name: cust.name,
      title: cust.title,
      motivation: cust.motivation,
      specialTrait: cust.specialTrait,
      dialogue: cust.dialogue,
    };
  }
  const zh = CUSTOMER_ZH[cust.templateId];
  let dialogue = cust.dialogue;
  if (zh?.lines[cust.dialogue]) {
    dialogue = zh.lines[cust.dialogue];
  } else if (FLAVOR_TO_ZH[cust.dialogue]) {
    dialogue = FLAVOR_TO_ZH[cust.dialogue];
  } else {
    dialogue = translateDynamicText(cust.dialogue, lang);
  }
  return {
    name: zh?.name ?? cust.name,
    title: zh?.title ?? cust.title,
    motivation: zh?.motivation ?? cust.motivation,
    specialTrait: zh?.specialTrait ?? cust.specialTrait,
    dialogue,
  };
}

export function localizeEventDef(def: RandomEventDef, lang: Language) {
  if (lang === 'en') {
    return { title: def.title, description: def.description };
  }
  const zh = EVENT_ZH[def.id];
  return {
    title: zh?.title ?? def.title,
    description: zh?.description ?? def.description,
  };
}

export function localizeEventInstance(evt: ActiveRandomEvent, lang: Language) {
  if (lang === 'en') {
    return {
      title: evt.title,
      description: evt.description,
      resolvedText: evt.resolvedText,
    };
  }
  const zh = EVENT_ZH[evt.eventId];
  let resolvedText = evt.resolvedText;
  if (resolvedText && zh) {
    // Try matching choice resultText + optional suffix
    for (const c of Object.values(zh.choices)) {
      const origChoice = RANDOM_EVENTS.find((e) => e.id === evt.eventId)?.choices.find(
        (oc) => resolvedText === oc.resultText || resolvedText?.startsWith(oc.resultText)
      );
      if (origChoice) {
        const zhChoice = zh.choices[origChoice.id];
        if (zhChoice) {
          const tail = resolvedText.slice(origChoice.resultText.length);
          if (!tail) {
            resolvedText = zhChoice.resultText;
          } else {
            resolvedText = translateDynamicText(`${zhChoice.resultText}${tail}`, lang);
          }
          break;
        }
      }
    }
  }
  return {
    title: zh?.title ?? evt.title,
    description: zh?.description ?? evt.description,
    resolvedText,
  };
}

export function localizeEventChoice(eventId: string, choice: EventChoice, lang: Language) {
  if (lang === 'en') {
    return {
      label: choice.label,
      description: choice.description,
      resultText: choice.resultText,
    };
  }
  const zh = EVENT_ZH[eventId]?.choices[choice.id];
  return zh ?? {
    label: choice.label,
    description: choice.description,
    resultText: choice.resultText,
  };
}

export function localizePlaystyle(id: PlaystyleId, lang: Language) {
  const base = PLAYSTYLES[id];
  if (lang === 'en') return { name: base.name, tagline: base.tagline, bonuses: base.bonuses };
  return PLAYSTYLE_ZH[id];
}

export function localizeUpgrade(def: UpgradeDef, lang: Language) {
  if (lang === 'en') {
    return {
      name: def.name,
      description: def.description,
      effectPerLevel: def.effectPerLevel,
    };
  }
  return UPGRADE_ZH[def.id] ?? {
    name: def.name,
    description: def.description,
    effectPerLevel: def.effectPerLevel,
  };
}

export function localizeMetaPerk(perkId: string, fallbackName: string, fallbackDesc: string, lang: Language) {
  if (lang === 'en') return { name: fallbackName, description: fallbackDesc };
  return META_PERK_ZH[perkId] ?? { name: fallbackName, description: fallbackDesc };
}

export function localizeEnding(
  id: EndingId,
  fallback: { code: string; title: string; subtitle: string; description: string },
  lang: Language
) {
  if (lang === 'en') return fallback;
  return ENDING_ZH[id] ?? fallback;
}

export function localizeMarketHeadline(headline: string, lang: Language): string {
  if (lang === 'en') return headline;
  return HEADLINE_ZH[headline] ?? headline;
}

export function localizeContract(contract: SpecialContract, lang: Language) {
  if (lang === 'en') {
    return {
      title: contract.title,
      client: contract.client,
      description: contract.description,
    };
  }
  return CONTRACT_ZH[contract.id] ?? {
    title: contract.title,
    client: contract.client,
    description: contract.description,
  };
}

export function localizeBlackMarketOffer(offer: BlackMarketOffer, lang: Language) {
  if (lang === 'en') return { tagline: offer.tagline };
  return { tagline: BM_TAGLINE_ZH[offer.tagline] ?? offer.tagline };
}

export function localizeShareCard(
  card: {
    headline: string;
    itemName: string;
    purchasePrice: number;
    actualValue: number;
    curseText: string;
    verdict: string;
    day: number;
  },
  lang: Language
) {
  if (lang === 'en') return card;
  // itemName is uppercased English in state
  let matchedItemName = card.itemName;
  for (const [enName, zhName] of Object.entries(ITEM_NAME_TO_ZH)) {
    if (enName.toUpperCase() === card.itemName) {
      matchedItemName = zhName;
      break;
    }
  }
  let matchedCurse = translateShareCardCurse(card.curseText, lang);
  if (matchedCurse === card.curseText) {
    for (const c of CURSES) {
      if (c.description.toUpperCase() === card.curseText) {
        matchedCurse = CURSE_ZH[c.id]?.description ?? card.curseText;
        break;
      }
    }
  }
  return {
    ...card,
    headline: translateShareCardHeadline(card.headline, lang),
    itemName: matchedItemName,
    curseText: matchedCurse,
    verdict: translateShareCardVerdict(card.verdict, lang),
  };
}

export function translateDynamicText(text: string, lang: Language): string {
  return translateDynamicRaw(text, lang, {
    translateItemName: (n) => translateItemName(n, lang),
    translateCurseName: (n) => localizeCurseName(n, lang),
    translateCustomerName: (n) => (lang === 'zh' ? CUST_NAME_TO_ZH[n] ?? n : n),
    translateFlavor: (f) => (lang === 'zh' ? FLAVOR_TO_ZH[f] ?? f : f),
    translateRecipeName: (r) => (lang === 'zh' ? RECIPE_NAME_TO_ZH[r] ?? r : r),
    translateEventTitle: (t) => (lang === 'zh' ? EVENT_TITLE_TO_ZH[t] ?? t : t),
  });
}

// Keep UPGRADES imported so unused-check stays happy if tree-shaken
void UPGRADES;
