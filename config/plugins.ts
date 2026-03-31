import type { Core } from '@strapi/strapi';

const config = ({}: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
  graphql: {
    enabled: true,
    config: {
      endpoint: '/graphql',
      landingPage: true,
    },
  },
  mcp: {
    enabled: true,
    config: {
      session: { type: 'memory' },
    },
  },
  i18n: {
    enabled: true,
    config: {
      defaultLocale: 'en',
      locales: ['en', 'sv', 'fi', 'nb', 'nl', 'et', 'lv'],
    },
  },
});

export default config;
