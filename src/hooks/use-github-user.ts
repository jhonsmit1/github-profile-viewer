'use client';

import { useCallback, useEffect, useState } from 'react';
import { GithubUser } from '@/types/github-user';
import { GithubApiService } from '@/services/github-api.service';

/**
 * Possible states of the async fetch operation.
 *
 * Using a discriminated union ensures the consuming component handles every
 * state explicitly, avoiding impossible states (e.g. error + data).
 */
export type FetchStatus = 'idle' | 'loading' | 'success' | 'error';

/**
 * Return shape of the {@link useGithubUser} hook.
 */
export interface UseGithubUserResult {
  user: GithubUser | null;
  status: FetchStatus;
  error: string | null;
  refetch: (username: string) => void;
}

/**
 * Custom hook that orchestrates the fetching of a GitHub user profile.
 *
 * This is the frontend equivalent of an application use case: it contains
 * the data-fetching logic and state management, keeping components purely
 * presentational.
 *
 * @param initialUsername The GitHub login to fetch on mount.
 * @returns An object with the user data, loading/error state, and a refetch function.
 */
export function useGithubUser(initialUsername: string): UseGithubUserResult {
  const [user, setUser] = useState<GithubUser | null>(null);
  const [status, setStatus] = useState<FetchStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const fetchUser = useCallback(async (username: string) => {
    setStatus('loading');
    setError(null);

    try {
      const data = await GithubApiService.getUser(username);
      setUser(data);
      setStatus('success');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(message);
      setUser(null);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    void fetchUser(initialUsername);
  }, [initialUsername, fetchUser]);

  return { user, status, error, refetch: (u) => void fetchUser(u) };
}
