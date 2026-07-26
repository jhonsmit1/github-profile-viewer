import { GithubUser } from '@/types/github-user';
import { StatItem } from '@/components/ui/stat-item';
import { DetailRow } from '@/components/ui/detail-row';
import {
  BuildingIcon,
  CalendarIcon,
  LinkIcon,
  LocationIcon,
  RefreshIcon,
  TwitterIcon,
} from '@/components/icons';

/**
 * Props for the {@link ProfileCard} component.
 */
interface ProfileCardProps {
  /** The GitHub user data to display. */
  user: GithubUser;
}

/**
 * Displays a complete GitHub user profile card.
 *
 * Renders the user's avatar, name, bio, stats (repos, followers, following),
 * and additional details (company, location, blog, etc.). Purely presentational
 * — all data is received via the `user` prop.
 */
export function ProfileCard({ user }: ProfileCardProps) {
  const createdDate = new Date(user.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const updatedDate = new Date(user.updatedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="bg-github-card border border-github-border rounded-2xl overflow-hidden shadow-xl">
      {/* Header section with avatar */}
      <header className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 p-8 flex flex-col items-center">
        <img
          src={user.avatarUrl}
          alt={`${user.username}'s avatar`}
          className="w-32 h-32 rounded-full border-4 border-github-border shadow-lg"
          width={128}
          height={128}
        />
        <h2 className="mt-4 text-2xl font-bold text-white">
          {user.name || user.username}
        </h2>
        <a
          href={user.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-github-accent hover:text-github-accent-hover transition-colors mt-1"
        >
          @{user.username}
        </a>
        {user.bio && (
          <p className="mt-3 text-github-muted text-center max-w-md">
            {user.bio}
          </p>
        )}
      </header>

      {/* Stats section */}
      <div className="grid grid-cols-3 border-b border-github-border">
        <StatItem label="Repositories" value={user.publicRepos} />
        <StatItem label="Followers" value={user.followers} />
        <StatItem label="Following" value={user.following} />
      </div>

      {/* Details section */}
      <div className="p-6 space-y-3">
        {user.company && (
          <DetailRow
            icon={<BuildingIcon />}
            label="Company"
            value={user.company}
          />
        )}
        {user.location && (
          <DetailRow
            icon={<LocationIcon />}
            label="Location"
            value={user.location}
          />
        )}
        {user.blog && (
          <DetailRow
            icon={<LinkIcon />}
            label="Blog"
            value={
              <a
                href={
                  user.blog.startsWith('http')
                    ? user.blog
                    : `https://${user.blog}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="text-github-accent hover:text-github-accent-hover transition-colors"
              >
                {user.blog}
              </a>
            }
          />
        )}
        {user.twitterUsername && (
          <DetailRow
            icon={<TwitterIcon />}
            label="Twitter"
            value={
              <a
                href={`https://twitter.com/${user.twitterUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-github-accent hover:text-github-accent-hover transition-colors"
              >
                @{user.twitterUsername}
              </a>
            }
          />
        )}
        <DetailRow icon={<CalendarIcon />} label="Joined" value={createdDate} />
        <DetailRow
          icon={<RefreshIcon />}
          label="Last updated"
          value={updatedDate}
        />
      </div>

      {/* Action button */}
      <div className="px-6 pb-6">
        <a
          href={user.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-3 text-center rounded-lg bg-github-accent text-white font-semibold hover:bg-github-accent-hover transition-colors"
        >
          View on GitHub
        </a>
      </div>
    </article>
  );
}
