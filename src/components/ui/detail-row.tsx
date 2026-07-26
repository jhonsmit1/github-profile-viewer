import { ReactNode } from 'react';

/**
 * Props for the {@link DetailRow} component.
 */
interface DetailRowProps {
  /** SVG icon rendered at the start of the row. */
  icon: ReactNode;
  /** Descriptive label for the detail. */
  label: string;
  /** The detail value — can be text or a link element. */
  value: ReactNode;
}

/**
 * A single row in the profile details section.
 *
 * Displays an icon, a label, and a value in a horizontal layout.
 * Purely presentational — receives all data via props.
 */
export function DetailRow({ icon, label, value }: DetailRowProps) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-github-muted flex-shrink-0">{icon}</span>
      <span className="text-github-muted">{label}:</span>
      <span className="text-github-text truncate">{value}</span>
    </div>
  );
}
