import { defineApplication } from 'twenty-sdk/define';

import {
  APP_DESCRIPTION,
  APP_DISPLAY_NAME,
  APPLICATION_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineApplication({
  universalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  displayName: APP_DISPLAY_NAME,
  description: APP_DESCRIPTION,
  author: 'MENGUEDAVIS',
  category: 'Marketing',
  logo: 'public/logo.png',
  galleryImages: ['public/preview.png'],
  websiteUrl: 'https://github.com/MENGUEDAVIS/context-brand-palette',
  issueReportUrl: 'https://github.com/MENGUEDAVIS/context-brand-palette/issues',
  termsUrl: 'https://github.com/MENGUEDAVIS/context-brand-palette/blob/main/SETUP.md',
  emailSupport: 'davis@neftransit.net',
  applicationVariables: {
    CONTEXT_DEV_API_KEY: {
      universalIdentifier: '08d31b4c-6c64-4346-9f82-0107663fafd1',
      label: 'Context.dev API key',
      description: 'Used only for confirmed domain palette requests.',
      isSecret: true,
      isRequired: true,
    },
  },
});
