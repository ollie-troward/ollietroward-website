import { site } from '../data/site';
import type { Post } from './writing';

const origin = 'https://ollietroward.com';
export const personId = `${origin}/#person`;

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    url: `${origin}/`,
    image: `${origin}/og/default.png`,
    jobTitle: 'Engineering Leader',
    sameAs: [site.links.linkedin, site.links.github, site.links.linktree],
  };
}

export function blogPostingSchema(post: Post) {
  const url = `${origin}/writing/${post.id}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.data.title,
    description: post.data.summary,
    datePublished: post.data.date.toISOString(),
    dateModified: (post.data.updated ?? post.data.date).toISOString(),
    url,
    mainEntityOfPage: url,
    image: `${origin}/og/${post.id}.png`,
    articleSection: post.data.category,
    keywords: post.data.tags,
    inLanguage: 'en-GB',
    author: { '@type': 'Person', '@id': personId, name: site.name, url: `${origin}/` },
  };
}
