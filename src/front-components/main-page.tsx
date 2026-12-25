import { useRef, useState } from 'react';
import { MetadataApiClient } from 'twenty-client-sdk/metadata';
import { defineFrontComponent } from 'twenty-sdk/define';
import { Heading, Text } from 'twenty-ui/primitives/typography';
import { themeCssVariables as theme } from 'twenty-ui/theme';
import { Button, Input } from 'twenty-ui/primitives/input';

import {
  APP_DISPLAY_NAME,
  MAIN_PAGE_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  PREVIEW_ID,
} from 'src/constants/universal-identifiers';

const MainPage = () => {
  const [domain, setDomain] = useState('');
  const [message, setMessage] = useState('');
  const [colors, setColors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const running = useRef(false);

  const preview = async () => {
    if (running.current || !domain.trim()) return;
    running.current = true;
    setBusy(true);
    setMessage('Looking up colors…');
    setColors([]);
    try {
      const client = new MetadataApiClient();
      const { findManyLogicFunctions } = await client.query({
        findManyLogicFunctions: { id: true, universalIdentifier: true },
      });
      const fn = findManyLogicFunctions.find((item) => item.universalIdentifier === PREVIEW_ID);
      if (!fn) throw new Error();
      const { executeOneLogicFunction: response } = await client.mutation({
        executeOneLogicFunction: {
          __args: { input: { id: fn.id, payload: { domain, confirmed: true } } },
          data: true, error: true,
        },
      });
      const data = response.data;
      if (response.error || !Array.isArray(data?.colors) ||
        !data.colors.every((color: unknown) => typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color)) ||
        typeof data.message !== 'string') throw new Error();
      setMessage(data.message);
      setColors(data.colors);
    } catch {
      setMessage('Could not load the palette. Check the app configuration.');
    } finally {
      setBusy(false);
      running.current = false;
    }
  };

  return (
    <main style={{ maxWidth: 560, margin: 'auto', padding: theme.spacing[4], display: 'grid', gap: theme.spacing[3] }}>
      <Heading>Brand palette</Heading>
      <Text>Enter a public domain to find colors for your next presentation.</Text>
      <label>Public domain<Input aria-label="Public domain" placeholder="twenty.com" disabled={busy}
        value={domain} onChange={(event) => {
          setDomain(event.target.value);
          setMessage('');
          setColors([]);
        }} /></label>
      <Text>Preview sends this domain to Context.dev using your workspace key and may use credits. No CRM records are changed.</Text>
      <Button loading={busy} disabled={busy || !domain.trim()} onClick={preview}>
        Preview colors
      </Button>
      <Text role="status">{message}</Text>
      {colors.map((color) => (
        <div key={color} style={{ display: 'flex', gap: theme.spacing[4], alignItems: 'center', marginBottom: theme.spacing[2] }}>
          <span aria-hidden="true" style={{ width: 88, height: 32, borderRadius: theme.border.radius.md, backgroundColor: color }} />
          <code style={{ userSelect: 'all' }}>{color}</code>
        </div>
      ))}
    </main>
  );
};

export default defineFrontComponent({
  universalIdentifier: MAIN_PAGE_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: APP_DISPLAY_NAME,
  description: 'Preview a public company color palette.',
  component: MainPage,
});
