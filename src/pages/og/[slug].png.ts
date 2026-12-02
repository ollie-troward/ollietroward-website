import type { APIRoute, GetStaticPaths } from 'astro';
import { categoryInfo } from '../../data/categories';
import { site } from '../../data/site';
import { getPublishedPosts } from '../../lib/writing';
import { renderOgImage } from '../../lib/og';

interface Props {
  prompt: string;
  title: string;
  tag?: { label: string; colour: string };
}

export const getStaticPaths = (async () => {
  const posts = await getPublishedPosts();
  return [
    { params: { slug: 'default' }, props: { prompt: 'whoami', title: `${site.name}. ${site.headline}` } },
    ...posts.map((post) => ({
      params: { slug: post.id },
      props: {
        prompt: `cat writing/${post.id}.md`,
        title: post.data.title,
        tag: { label: post.data.category, colour: categoryInfo[post.data.category].colour },
      },
    })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute<Props> = async ({ props }) => {
  const png = await renderOgImage(props);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
