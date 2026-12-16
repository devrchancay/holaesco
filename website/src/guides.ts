import { getCollection, type CollectionEntry } from 'astro:content';

export type Guide = CollectionEntry<'guides'>;

/** Path of the guides index. */
export const GUIDES_PATH = '/guias/';

/** Every guide, newest first; guides published the same day are ordered by title. */
export async function getGuides(): Promise<Guide[]> {
  const guides = await getCollection('guides');
  return guides.sort((first, second) => {
    const byDate = second.data.publishedAt.getTime() - first.data.publishedAt.getTime();
    if (byDate !== 0) {
      return byDate;
    }
    return first.data.title.localeCompare(second.data.title);
  });
}

/** Path of a guide's page. */
export function getGuidePath(guide: Guide): string {
  return `${GUIDES_PATH}${guide.id}/`;
}

/**
 * Name for structured data: the visible title ends in a period by house style,
 * but a breadcrumb or collection name in search results reads better without it.
 */
export function toStructuredName(title: string): string {
  return title.replace(/\.$/, '');
}
