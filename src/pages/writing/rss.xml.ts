import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '../../data/site';
import { getPublishedPosts } from '../../lib/writing';

export const GET: APIRoute = async (context) => {
  const posts = await getPublishedPosts();
  return rss({
    title: `${site.name}: writing`,
    description: site.description,
    site: context.site ?? 'https://ollietroward.com',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      categories: [post.data.category, ...(post.data.tags ?? [])],
      link: `/writing/${post.id}`,
    })),
    customData: '<language>en-gb</language>',
    // Match the site's URLs, which never end in a slash.
    trailingSlash: false,
  });
};
