/**
 * Props for the {@link ErrorMessage} component.
 */
interface ErrorMessageProps {
  /** The error message to display to the user. */
  message: string;
}

/**
 * Displays an error message with a warning icon.
 *
 * Used when the API returns an error or the network request fails.
 * Purely presentational — receives the message via props.
 */
export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="text-center py-10" role="alert">
      <div className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-red-900/30 border border-red-800 text-github-danger">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 flex-shrink-0"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
        <span>{message}</span>
      </div>
    </div>
  );
}
