const STORAGE_KEY = 'heritage-quiz-daily-count';
const DATE_KEY = 'heritage-quiz-daily-date';

/** Optional: anonymous local completion counter for footer display. */
export function useOptionalStats(enabled: boolean) {
  const today = new Date().toISOString().slice(0, 10);

  const readCount = (): number => {
    if (!enabled || typeof localStorage === 'undefined') return 0;
    const storedDate = localStorage.getItem(DATE_KEY);
    if (storedDate !== today) {
      localStorage.setItem(DATE_KEY, today);
      localStorage.setItem(STORAGE_KEY, '0');
      return 0;
    }
    return Number(localStorage.getItem(STORAGE_KEY) ?? 0);
  };

  const increment = () => {
    if (!enabled || typeof localStorage === 'undefined') return;
    const storedDate = localStorage.getItem(DATE_KEY);
    if (storedDate !== today) {
      localStorage.setItem(DATE_KEY, today);
      localStorage.setItem(STORAGE_KEY, '1');
      return;
    }
    const next = readCount() + 1;
    localStorage.setItem(STORAGE_KEY, String(next));
  };

  return { count: readCount(), increment };
}
