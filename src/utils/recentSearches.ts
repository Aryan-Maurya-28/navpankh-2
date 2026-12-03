// LocalStorage helper for NavPankh Recent Searches (Last 3 queries)

export const RECENT_SEARCHES_KEY = 'navpankh_recent_searches';
export const MAX_RECENT_SEARCHES = 3;

export function getRecentSearches(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed
          .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
          .map(item => item.trim())
          .slice(0, MAX_RECENT_SEARCHES);
      }
    }
  } catch (e) {
    console.error('Failed to get recent searches from localStorage', e);
  }
  return [];
}

export function saveRecentSearch(query: string): string[] {
  const trimmed = query.trim();
  if (!trimmed || typeof window === 'undefined') return getRecentSearches();
  try {
    const current = getRecentSearches();
    const filtered = current.filter(item => item.toLowerCase() !== trimmed.toLowerCase());
    const updated = [trimmed, ...filtered].slice(0, MAX_RECENT_SEARCHES);
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to save recent search to localStorage', e);
    return [];
  }
}

export function removeRecentSearchFromStorage(queryToRemove: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const current = getRecentSearches();
    const updated = current.filter(item => item.toLowerCase() !== queryToRemove.toLowerCase());
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to remove recent search from localStorage', e);
    return [];
  }
}

export function clearRecentSearchesFromStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(RECENT_SEARCHES_KEY);
  } catch (e) {
    console.error('Failed to clear recent searches from localStorage', e);
  }
}
