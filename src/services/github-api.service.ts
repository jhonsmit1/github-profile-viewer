import { GithubUser, ApiError } from '@/types/github-user';

/**
 * Base URL of the NestJS backend API deployed on AWS Lambda.
 *
 * In production this points to the API Gateway endpoint. For local development
 * you can override it via the `NEXT_PUBLIC_API_BASE_URL` environment variable.
 */
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  'https://bn7i8i8n39.execute-api.us-east-1.amazonaws.com/dev';

/**
 * Service layer responsible for communicating with the GitHub Profile API.
 *
 * This is the frontend's equivalent to the backend's infrastructure adapter:
 * it handles all HTTP concerns and maps responses into domain types consumed
 * by the presentation layer.
 */
export class GithubApiService {
  /**
   * Fetches a GitHub user profile from the backend API.
   *
   * @param username The GitHub login to look up.
   * @returns The user's public profile data.
   * @throws {Error} With a descriptive message when the request fails.
   */
  static async getUser(username: string): Promise<GithubUser> {
    const response = await fetch(
      `${API_BASE_URL}/user/${encodeURIComponent(username)}`,
    );

    if (!response.ok) {
      const error: ApiError = await response.json();
      throw new Error(error.message || `Failed to fetch user "${username}"`);
    }

    return response.json() as Promise<GithubUser>;
  }
}
