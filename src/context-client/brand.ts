const limit = 512 * 1024;

export const brand = async (domain: string, key: string): Promise<string[]> => {
  const response = await fetch('https://api.context.dev/v1/brand', {
    method: 'POST',
    redirect: 'error',
    signal: AbortSignal.timeout(10000),
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'by_domain', domain }),
  });
  if (!response.ok || !response.body) {
    await response.body?.cancel();
    throw new Error('Brand request failed');
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let json = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) throw new Error('Oversized response');
      json += decoder.decode(value, { stream: true });
    }
    json += decoder.decode();
  } finally {
    await reader.cancel();
    reader.releaseLock();
  }
  const result = JSON.parse(json);
  if (!result?.brand || !('colors' in result.brand)) throw new Error('Invalid response');
  const palette = result.brand.colors?.palette;
  if (palette == null) return [];
  if (!Array.isArray(palette)) throw new Error('Invalid palette');
  const colors = new Set<string>();
  for (const item of palette.slice(0, 64)) {
    if (typeof item?.hex === 'string' && /^#[0-9a-f]{6}$/i.test(item.hex)) {
      colors.add(item.hex.toLowerCase());
    }
  }
  return Array.from(colors).slice(0, 12);
};
