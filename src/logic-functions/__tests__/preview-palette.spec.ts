import { afterEach, expect, it, vi } from 'vitest';
import preview from '../preview-palette';
const runPreview = preview.config.handler as (args: { domain: string; confirmed: boolean }) => Promise<unknown>;

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
it('rejects private addresses, URLs, missing consent and missing key before fetching', async () => {
  const request = vi.fn();
  vi.stubGlobal('fetch',request);
  vi.stubEnv('CONTEXT_DEV_API_KEY','');
  await runPreview({domain:'twenty.com',confirmed:true});
  vi.stubEnv('CONTEXT_DEV_API_KEY','secret');
  await runPreview({domain:'twenty.com',confirmed:false});
  for (const domain of ['localhost','foo.internal','127.0.0.1','x.y.local','x.y/path','https://example.com','admin@corp.com','abc.org?q=foo','abc.com\nBad: header']) {
    await runPreview({domain,confirmed:true});
  }
  expect(request).not.toHaveBeenCalled();
});
it('masks transport errors',async () => {
  vi.stubEnv('CONTEXT_DEV_API_KEY','sensitive');
  vi.stubGlobal('fetch',async () => { throw new Error('sensitive'); });
  const result = await runPreview({domain:'twenty.com',confirmed:true});
  expect(JSON.stringify(result)).not.toContain('sensitive');
});

it('exposes only palette values for a confirmed domain', async () => {
  vi.stubEnv('CONTEXT_DEV_API_KEY','secret');
  const request = vi.fn(async () => Response.json({
    brand: { colors: { palette: [{ hex: '#1234AB' }] }, company: 'private' },
  }));
  vi.stubGlobal('fetch', request);
  expect(await runPreview({ domain: ' TWENTY.com ', confirmed: true })).toEqual({
    colors: ['#1234ab'], message: 'twenty.com',
  });
  expect(request).toHaveBeenCalledTimes(1);
});
