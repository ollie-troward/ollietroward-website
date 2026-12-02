import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const font = (path: string) => readFile(require.resolve(path));

const fonts = Promise.all([
  font('@fontsource/inter/files/inter-latin-600-normal.woff'),
  font('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff'),
]);

interface OgOptions {
  prompt: string;
  title: string;
  tag?: { label: string; colour: string };
}

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

/** 1200 × 630 Open Graph card in the Terminal Revival style. */
export async function renderOgImage({ prompt, title, tag }: OgOptions): Promise<Buffer> {
  const [inter, mono] = await fonts;
  const row = { display: 'flex', width: 1040, fontFamily: 'JetBrains Mono', fontSize: 28 };
  const tree = h('div', { width: 1200, height: 630, display: 'flex', flexDirection: 'column', background: '#0E1116' }, [
    h('div', { width: 1200, height: 8, background: '#7EE787' }),
    h(
      'div',
      {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: 1200,
        height: 622,
        padding: '64px 80px',
        color: '#E6EDF3',
        fontFamily: 'Inter',
      },
      [
        h('div', { ...row, fontSize: 30, color: '#AEB7C2' }, [
          h('span', { color: '#7EE787', marginRight: 16 }, '$'),
          h('span', {}, prompt),
        ]),
        h('div', { display: 'flex', width: 1040, fontSize: title.length > 60 ? 56 : 68, lineHeight: 1.1, letterSpacing: '-0.02em' }, title),
        h('div', { ...row, justifyContent: 'space-between', color: '#8B949E' }, [
          h('span', { color: '#E6EDF3' }, '~/ollie_'),
          h('span', { color: tag?.colour ?? '#8B949E' }, tag ? `#${tag.label}` : 'ollietroward.com'),
        ]),
      ],
    ),
  ]);

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Inter', data: inter, weight: 600, style: 'normal' },
      { name: 'JetBrains Mono', data: mono, weight: 400, style: 'normal' },
    ],
  });
  return sharp(Buffer.from(svg)).png().toBuffer();
}
