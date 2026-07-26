/**
 * Domain representation of a GitHub user profile.
 *
 * Mirrors the shape returned by the backend API (`GET /user/:username`).
 * Field names are camelCase, matching the backend's {@link GithubUserDto}.
 */
export interface GithubUser {
  username: string;
  name: string | null;
  bio: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  avatarUrl: string;
  htmlUrl: string;
  company: string | null;
  location: string | null;
  blog: string | null;
  twitterUsername: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Error contract returned by the backend when a request fails.
 *
 * Every error from the API is normalized by its global exception filter into
 * this consistent shape.
 */
export interface ApiError {
  statusCode: number;
  message: string;
  path: string;
  timestamp: string;
}
