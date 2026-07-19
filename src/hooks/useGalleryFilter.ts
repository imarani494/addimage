import { useMemo } from 'react';
import { PicsumImage, FilterOption } from '../types';
import { PAGE_SIZE } from '../utils/constants';

/**
 * Applies search + filter to the full image list and
 * returns the paginated slice to render.
 */
export function useGalleryFilter(
  images: PicsumImage[],
  searchQuery: string,
  filter: FilterOption,
  currentPage: number,
): { filtered: PicsumImage[]; visible: PicsumImage[]; hasMore: boolean } {
  const filtered = useMemo(() => {
    let result = images;

    // Apply filter
    if (filter === 'a-m') {
      result = result.filter(
        img => img.author[0]?.toLowerCase() <= 'm',
      );
    } else if (filter === 'n-z') {
      result = result.filter(
        img => img.author[0]?.toLowerCase() > 'm',
      );
    }

    // Apply search (case-insensitive)
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(img => img.author.toLowerCase().includes(q));
    }

    return result;
  }, [images, searchQuery, filter]);

  const visible = useMemo(
    () => filtered.slice(0, currentPage * PAGE_SIZE),
    [filtered, currentPage],
  );

  const hasMore = visible.length < filtered.length;

  return { filtered, visible, hasMore };
}
