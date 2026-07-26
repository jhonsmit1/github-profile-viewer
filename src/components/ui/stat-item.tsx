/**
 * Props for the {@link StatItem} component.
 */
interface StatItemProps {
  /** Numeric value to display prominently. */
  value: number;
  /** Descriptive label shown below the value. */
  label: string;
}

/**
 * Displays a single numeric statistic with its label.
 *
 * Used within the profile card to show repos, followers, and following counts.
 * Purely presentational — receives all data via props.
 */
export function StatItem({ value, label }: StatItemProps) {
  return (
    <div className="py-5 text-center border-r last:border-r-0 border-github-border">
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-github-muted mt-1">{label}</p>
    </div>
  );
}
