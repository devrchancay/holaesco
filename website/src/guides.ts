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
