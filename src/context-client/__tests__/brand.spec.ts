import { afterEach, describe, expect, it, vi } from 'vitest';
import { brand } from '../brand';

afterEach(() => { vi.unstubAllGlobals(); });

describe('brand', () => {
  it('sends only the domain and returns distinct hex codes', async () => {
    const request = vi.fn(async () => Response.json({brand: {colors: {palette:
      ['#00FF00','#00ff00','red','url(file:///a)','<script>',null].map(hex => ({hex}))}}}));
    vi.stubGlobal('fetch', request);
    expect(await brand('twenty.com','key')).toEqual(['#00ff00']);
    expect(request).toHaveBeenCalledExactlyOnceWith('https://api.context.dev/v1/brand', expect.objectContaining({
      redirect: 'error', method: 'POST', body: JSON.stringify({type:'by_domain',domain:'twenty.com'}),
      headers: { Authorization: 'Bearer key', 'Content-Type':'application/json' },
    }));
  });
  it.each([401,429,500])('rejects %i without reflecting the response', async status => {
    vi.stubGlobal('fetch',async () => new Response('secret',{status}));
    await expect(brand('twenty.com','key')).rejects.toThrow('Brand request failed');
  });
  it('caps response size', async () => {
    vi.stubGlobal('fetch',async () => new Response('x'.repeat(524289)));
    await expect(brand('twenty.com','key')).rejects.toThrow('Oversized');
  });
  it('handles missing data', async () => {
    vi.stubGlobal('fetch',async () => Response.json({brand:{colors:null}}));
    expect(await brand('twenty.com','key')).toEqual([]);
  });
});

it('distinguishes a broken contract from a missing palette',async () => {
  vi.stubGlobal('fetch',async () => Response.json({}));
  await expect(brand('twenty.com','key')).rejects.toThrow('Invalid response');
});
it('bounds the request duration',async () => {
  const timeout = vi.spyOn(AbortSignal, 'timeout');
  try {
    vi.stubGlobal('fetch', async () => { throw new DOMException('timeout','TimeoutError'); });
    await expect(brand('twenty.com','key')).rejects.toThrow('timeout');
    expect(timeout).toHaveBeenCalledWith(10000);
  } finally { timeout.mockRestore(); }
});
