/**
 * Skeleton loading placeholder for the profile card.
 *
 * Renders an animated pulse layout mimicking the final profile card shape.
 * Improves perceived performance by giving users visual feedback while data
 * is being fetched from the API.
 */
export function ProfileSkeleton() {
  return (
    <div
      className="bg-github-card border border-github-border rounded-2xl overflow-hidden shadow-xl animate-pulse"
      aria-busy="true"
      aria-label="Loading profile"
    >
      {/* Header skeleton */}
      <div className="bg-gradient-to-r from-blue-900/10 to-purple-900/10 p-8 flex flex-col items-center">
        <div className="w-32 h-32 rounded-full bg-github-border" />
        <div className="mt-4 h-7 w-40 bg-github-border rounded" />
        <div className="mt-2 h-5 w-28 bg-github-border rounded" />
      </div>

      {/* Stats skeleton */}
      <div className="grid grid-cols-3 border-b border-github-border">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="py-5 text-center border-r last:border-r-0 border-github-border"
          >
            <div className="h-7 w-10 bg-github-border rounded mx-auto" />
            <div className="mt-2 h-4 w-20 bg-github-border rounded mx-auto" />
          </div>
        ))}
      </div>

      {/* Details skeleton */}
      <div className="p-6 space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="h-4 w-4 bg-github-border rounded" />
            <div className="h-4 w-24 bg-github-border rounded" />
            <div className="h-4 w-32 bg-github-border rounded" />
          </div>
        ))}
      </div>

      {/* Button skeleton */}
      <div className="px-6 pb-6">
        <div className="h-12 bg-github-border rounded-lg" />
      </div>
    </div>
  );
}
