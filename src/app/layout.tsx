import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GitHub Profile Viewer',
  description:
    'Frontend application that displays GitHub user profiles consuming a custom NestJS API',
};

/**
 * Root layout for the application.
 *
 * Sets the HTML lang attribute for accessibility and renders global styles.
 * This is the top-level wrapper required by the Next.js App Router.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
