import type {CardTargeting} from '../types/overviewPage'

export interface TargetingContext {
  brand: string
  pricePlan: string
  roles: string[]
}

const BRAND_FIELD_MAP: Record<string, keyof CardTargeting> = {
  Kleer: 'brandKleer',
  eTasku: 'brandETasku',
  Mynt: 'brandMynt',
  One2Pay: 'brandOne2Pay',
  Nordea: 'brandNordea',
  Ampr: 'brandAmpr',
}

const PLAN_FIELD_MAP: Record<string, keyof CardTargeting> = {
  EXTERNAL: 'planExternal',
  ESSENTIAL_2026_MYNT_SE: 'planEssential2026MyntSe',
  ESSENTIAL_2026_MYNT_FI: 'planEssential2026MyntFi',
  ESSENTIAL_2026_MYNT_SE_TIER_1: 'planEssential2026MyntSeTier1',
  ESSENTIAL_2026_MYNT_SE_TIER_2: 'planEssential2026MyntSeTier2',
  PREMIUM_2026_MYNT_SE: 'planPremium2026MyntSe',
  PREMIUM_2026_MYNT_FI: 'planPremium2026MyntFi',
  PREMIUM_2026_MYNT_SE_TIERED: 'planPremium2026MyntSeTiered',
}

const ROLE_FIELD_MAP: Record<string, keyof CardTargeting> = {
  ADMIN: 'roleAdmin',
  ACCOUNTANT: 'roleAccountant',
  CARD_HOLDER: 'roleCardHolder',
}

function hasAnyEnabled(targeting: CardTargeting, fieldMap: Record<string, keyof CardTargeting>): boolean {
  return Object.values(fieldMap).some((field) => targeting[field] === true)
}

function dimensionMatches(
  targeting: CardTargeting,
  fieldMap: Record<string, keyof CardTargeting>,
  values: string[],
): boolean {
  if (!hasAnyEnabled(targeting, fieldMap)) return true
  return values.some((value) => {
    const field = fieldMap[value]
    return field && targeting[field] === true
  })
}

export function isCardVisible(
  targeting: CardTargeting | undefined,
  context: TargetingContext,
): boolean {
  if (!targeting) return false
  if (!dimensionMatches(targeting, BRAND_FIELD_MAP, [context.brand])) return false
  if (!dimensionMatches(targeting, PLAN_FIELD_MAP, [context.pricePlan])) return false
  if (!dimensionMatches(targeting, ROLE_FIELD_MAP, context.roles)) return false
  return true
}
