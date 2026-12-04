import sharp from 'sharp';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Adds width/height to <img> and <video> tags in stored HTML (stops layout jumps while media loads),
// and lets videos fetch only metadata until they play. Sizes are read from files in /public at build time.
const cache = new Map<string, Promise<{ w: number; h: number } | null>>();
export const size = (src: string) => {
  if (!cache.has(src)) {
    const file = join(process.cwd(), 'public', src);
    cache.set(src, existsSync(file) ? sharp(file).metadata().then((m) => (m.width && m.height ? { w: m.width, h: m.height } : null)).catch(() => null) : Promise.resolve(null));
  }
  return cache.get(src)!;
};

export async function withDims(html: string): Promise<string> {
  const tags = [...html.matchAll(/<(img|video)\b[^>]*>/g)];
  const swaps = await Promise.all(
    tags.map(async (m) => {
      const tag = m[0];
      const kind = m[1];
      let out = tag;
      const ref = kind === 'img' ? tag.match(/\ssrc="(\/[^"]+)"/)?.[1] : tag.match(/\sposter="(\/[^"]+)"/)?.[1];
      if (ref && !/\swidth=/.test(tag)) {
        const d = await size(ref);
        if (d) out = out.replace(/^<(img|video)/, `<$1 width="${d.w}" height="${d.h}"`);
      }
      if (kind === 'video' && !/\spreload=/.test(out)) out = out.replace(/^<video/, '<video preload="metadata"');
      return [tag, out] as const;
    }),
  );
  let result = html;
  for (const [a, b] of swaps) if (a !== b) result = result.replace(a, b);
  return result;
}
