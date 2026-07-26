'use client';

import { useState } from 'react';
import { useGithubUser } from '@/hooks/use-github-user';
import { ProfileCard } from '@/components/profile/profile-card';
import { ProfileSkeleton } from '@/components/profile/profile-skeleton';
import { SearchBar } from '@/components/ui/search-bar';
import { ErrorMessage } from '@/components/ui/error-message';

/** Default GitHub username loaded on the initial render. */
const DEFAULT_USERNAME = 'jhonsmit1';

/**
 * Home page — orchestrates the profile viewer feature.
 *
 * Acts as the "controller" of the frontend: wires the {@link useGithubUser}
 * hook (application logic) with purely presentational components. It does not
 * contain business logic itself, only rendering decisions based on the hook's
 * state.
 */
export default function HomePage() {
  const [username, setUsername] = useState(DEFAULT_USERNAME);
  const { user, status, error } = useGithubUser(username);

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white mb-2">
            GitHub Profile Viewer
          </h1>
          <p className="text-github-muted text-lg">
            Explore GitHub profiles
          </p>
        </header>

        {/* Search */}
        <SearchBar initialValue={DEFAULT_USERNAME} onSearch={setUsername} />

        {/* Content — conditional rendering based on fetch status */}
        {status === 'loading' && <ProfileSkeleton />}
        {status === 'error' && error && <ErrorMessage message={error} />}
        {status === 'success' && user && <ProfileCard user={user} />}
      </div>

    </main>
  );
}
