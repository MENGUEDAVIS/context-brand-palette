import { defineLogicFunction } from 'twenty-sdk/define';

import { PREVIEW_ID } from 'src/constants/universal-identifiers';
import { brand } from 'src/context-client/brand';

const handler = async (params: { domain: string; confirmed: boolean }) => {
  const domain = typeof params?.domain === 'string' ? params.domain.trim().toLowerCase() : '';
  if (params?.confirmed !== true || domain.length > 253 ||
      !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(domain) ||
      /\.(?:local|localhost|internal|test|invalid|example|home|corp|arpa|onion)$/.test(domain)) {
    return { colors: [], message: 'Confirm a public domain without a URL path.' };
  }
  const key = process.env.CONTEXT_DEV_API_KEY?.trim();
  if (!key) return { colors: [], message: 'Configure the Context.dev key first.' };
  try {
    const colors = await brand(domain, key);
    return { colors, message: colors.length ? domain : 'No palette found.' };
  } catch {
    return { colors: [], message: 'Lookup failed. Check your key and quota before retrying.' };
  }
};

export default defineLogicFunction({
  universalIdentifier: PREVIEW_ID,
  name: 'preview-palette',
  description: 'Request the brand colors of a confirmed public domain.',
  timeoutSeconds: 15,
  handler,
});
