import { useCallback, useEffect, useState } from 'react';
import { ApiError, FreePage, contentApi, messageFor } from '@/api';

const OFF: FreePage = { published: false, title: null, intro: null, exercises: [] };

// Shared by the page, its exercises and the sign-in screen, so moving between
// them does not go back to a spinner.
let lastPublished: FreePage | null = null;

/** The page anyone can open without an account. Null until the API has answered. */
export function useFreePage() {
  const [page, setPage] = useState<FreePage | null>(lastPublished);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const next = await contentApi.freePage();
      lastPublished = next.published ? next : null;
      setPage(next);
    } catch (err) {
      // An API from before the free page turns the request away. To a visitor that is the page being off.
      if (err instanceof ApiError && err.status >= 400 && err.status < 500) setPage(OFF);
      else setError(messageFor(err));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { page, error, reload: load };
}
