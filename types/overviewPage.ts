export interface CardTargeting {
  brandKleer?: boolean
  brandETasku?: boolean
  brandMynt?: boolean
  brandOne2Pay?: boolean
  brandNordea?: boolean
  brandAmpr?: boolean
  planExternal?: boolean
  planEssential2026MyntSe?: boolean
  planEssential2026MyntFi?: boolean
  planEssential2026MyntSeTier1?: boolean
  planEssential2026MyntSeTier2?: boolean
  planPremium2026MyntSe?: boolean
  planPremium2026MyntFi?: boolean
  planPremium2026MyntSeTiered?: boolean
  roleAdmin?: boolean
  roleAccountant?: boolean
  roleCardHolder?: boolean
}

export interface SectionHeader {
  __component: 'overview.section-header'
  id: number
  title: string
}

export interface OverviewFeature {
  __component: 'overview.feature'
  id: number
  badgeType: 'new' | 'premium'
  badgeText: string
  title: string
  description: unknown[] // Strapi Blocks rich text content
  imageUrl?: string
  route?: string
  modalTitle?: string
  modalDescription?: unknown[] // Strapi Blocks rich text content
  modalVideoUrl?: string
  modalImageUrl?: string
  targeting?: CardTargeting
}

export interface OverviewHelpResource {
  __component: 'overview.help-resource'
  id: number
  title: string
  description: unknown[] // Strapi Blocks rich text content
  avatarUrl?: string
  link?: string
  targeting?: CardTargeting
}

export interface OverviewResource {
  __component: 'overview.resource'
  id: number
  title?: string
  description: unknown[] // Strapi Blocks rich text content
  imageUrl?: string
  link?: string
  targeting?: CardTargeting
}

export type OverviewBlock =
  | SectionHeader
  | OverviewFeature
  | OverviewHelpResource
  | OverviewResource

export interface OverviewPageResponse {
  blocks: OverviewBlock[]
}

/**
 * GraphQL query to fetch the overview page with all dynamic zone blocks.
 * Usage: pass { locale: "en" } as variables.
 */
export const OVERVIEW_PAGE_QUERY = /* GraphQL */ `
  query OverviewPage($locale: I18NLocaleCode) {
    overviewPage(locale: $locale) {
      blocks {
        ... on ComponentOverviewSectionHeader {
          __component
          id
          title
        }
        ... on ComponentOverviewFeature {
          __component
          id
          badgeType
          badgeText
          title
          description
          image { url }
          route
          modalTitle
          modalDescription
          modalVideoUrl
          modalImage { url }
          targeting {
            brandKleer brandETasku brandMynt brandOne2Pay brandNordea brandAmpr
            planExternal planEssential2026MyntSe planEssential2026MyntFi
            planEssential2026MyntSeTier1 planEssential2026MyntSeTier2
            planPremium2026MyntSe planPremium2026MyntFi planPremium2026MyntSeTiered
            roleAdmin roleAccountant roleCardHolder
          }
        }
        ... on ComponentOverviewHelpResource {
          __component
          id
          title
          description
          avatar { url }
          link
          targeting {
            brandKleer brandETasku brandMynt brandOne2Pay brandNordea brandAmpr
            planExternal planEssential2026MyntSe planEssential2026MyntFi
            planEssential2026MyntSeTier1 planEssential2026MyntSeTier2
            planPremium2026MyntSe planPremium2026MyntFi planPremium2026MyntSeTiered
            roleAdmin roleAccountant roleCardHolder
          }
        }
        ... on ComponentOverviewResource {
          __component
          id
          title
          description
          image { url }
          link
          targeting {
            brandKleer brandETasku brandMynt brandOne2Pay brandNordea brandAmpr
            planExternal planEssential2026MyntSe planEssential2026MyntFi
            planEssential2026MyntSeTier1 planEssential2026MyntSeTier2
            planPremium2026MyntSe planPremium2026MyntFi planPremium2026MyntSeTiered
            roleAdmin roleAccountant roleCardHolder
          }
        }
      }
    }
  }
`
