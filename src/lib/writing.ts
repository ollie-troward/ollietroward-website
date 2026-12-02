import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'writing'>;

/** Published posts, newest first. Drafts never reach the build. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('writing', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** ISO date (YYYY-MM-DD) for the git log column. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
