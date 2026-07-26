'use client';

import { FormEvent, useState } from 'react';

/**
 * Props for the {@link SearchBar} component.
 */
interface SearchBarProps {
  /** Initial value displayed in the input field. */
  initialValue: string;
  /** Callback fired when the user submits a search. */
  onSearch: (username: string) => void;
}

/**
 * Search input with a submit button for looking up GitHub usernames.
 *
 * Manages its own input state but delegates the search action to the parent
 * via the `onSearch` callback, keeping business logic out of the component.
 */
export function SearchBar({ initialValue, onSearch }: SearchBarProps) {
  const [inputValue, setInputValue] = useState(initialValue);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      onSearch(trimmed);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex gap-3">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter GitHub username..."
          aria-label="GitHub username"
          className="flex-1 px-4 py-3 rounded-lg bg-github-card border border-github-border text-github-text placeholder-github-muted focus:outline-none focus:border-github-accent transition-colors"
        />
        <button
          type="submit"
          className="px-6 py-3 rounded-lg bg-github-accent text-white font-semibold hover:bg-github-accent-hover transition-colors focus:outline-none focus:ring-2 focus:ring-github-accent focus:ring-offset-2 focus:ring-offset-github-bg"
        >
          Search
        </button>
      </div>
    </form>
  );
}
