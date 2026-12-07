import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Published posts, newest first. Drafts are included in `npm run dev` only. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => (import.meta.env.PROD ? !data.draft : true));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** `readTime` from frontmatter, or estimated at ~230 words per minute. */
export function readTime(post: Post): string {
  if (post.data.readTime) return post.data.readTime;
  const words = (post.body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 230))} min`;
}

/** YYYY-MM-DD, in UTC so dates don't shift by timezone. */
export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
