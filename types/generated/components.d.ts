import type { Schema, Struct } from '@strapi/strapi';

export interface OverviewCardTargeting extends Struct.ComponentSchema {
  collectionName: 'components_overview_card_targetings';
  info: {
    description: 'Targeting configuration for card visibility based on brand, price plan, and role';
    displayName: 'Card Targeting';
    icon: 'filter';
  };
  attributes: {
    brandAmpr: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    brandETasku: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    brandKleer: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    brandMynt: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    brandNordea: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    brandOne2Pay: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    planEssential2026MyntFi: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    planEssential2026MyntSe: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    planEssential2026MyntSeTier1: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    planEssential2026MyntSeTier2: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    planExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    planPremium2026MyntFi: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    planPremium2026MyntSe: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    planPremium2026MyntSeTiered: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    roleAccountant: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    roleAdmin: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    roleCardHolder: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
  };
}

export interface OverviewFeature extends Struct.ComponentSchema {
  collectionName: 'components_overview_features';
  info: {
    description: 'Feature card with badge, modal content, and targeting';
    displayName: 'Feature';
    icon: 'star';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    badgeType: Schema.Attribute.Enumeration<['new', 'premium']> &
      Schema.Attribute.Required;
    description: Schema.Attribute.Blocks & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    modalDescription: Schema.Attribute.Blocks;
    modalImage: Schema.Attribute.Media<'images'>;
    modalTitle: Schema.Attribute.String;
    modalVideoUrl: Schema.Attribute.String;
    route: Schema.Attribute.Enumeration<
      ['APPROVAL_POLICY', 'PER_DIEM', 'MILEAGE', 'OUTLAY']
    >;
    targeting: Schema.Attribute.Component<'overview.card-targeting', false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface OverviewHelpResource extends Struct.ComponentSchema {
  collectionName: 'components_overview_help_resources';
  info: {
    description: 'Help resource card with avatar and link';
    displayName: 'Help Resource';
    icon: 'question-circle';
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images'>;
    description: Schema.Attribute.Blocks & Schema.Attribute.Required;
    link: Schema.Attribute.String;
    targeting: Schema.Attribute.Component<'overview.card-targeting', false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface OverviewResource extends Struct.ComponentSchema {
  collectionName: 'components_overview_resources';
  info: {
    description: 'Resource card with image and link';
    displayName: 'Resource';
    icon: 'link';
  };
  attributes: {
    description: Schema.Attribute.Blocks & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    link: Schema.Attribute.String;
    targeting: Schema.Attribute.Component<'overview.card-targeting', false>;
    title: Schema.Attribute.String;
  };
}

export interface OverviewSectionHeader extends Struct.ComponentSchema {
  collectionName: 'components_overview_section_headers';
  info: {
    description: 'A section title to separate groups of content';
    displayName: 'Section Header';
    icon: 'heading';
  };
  attributes: {
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface TemplatesBulletPoint extends Struct.ComponentSchema {
  collectionName: 'components_templates_bullet_points';
  info: {
    description: 'A feature bullet point with optional highlight';
    displayName: 'Bullet Point';
    icon: 'check';
  };
  attributes: {
    highlighted: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'overview.card-targeting': OverviewCardTargeting;
      'overview.feature': OverviewFeature;
      'overview.help-resource': OverviewHelpResource;
      'overview.resource': OverviewResource;
      'overview.section-header': OverviewSectionHeader;
      'templates.bullet-point': TemplatesBulletPoint;
    }
  }
}
