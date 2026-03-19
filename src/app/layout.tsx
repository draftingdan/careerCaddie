import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CareerCaddie - Land Your Next Role',
  description:
    'CareerCaddie brings structure, clarity, and momentum to your job search. Manage applications, track progress, and achieve results with our intelligent job search platform.',
  keywords:
    'job search, career, job applications, tracking, placement, caddie',
  openGraph: {
    title: 'CareerCaddie - Land Your Next Role',
    description:
      'CareerCaddie brings structure, clarity, and momentum to your job search.',
    type: 'website',
    url: 'https://careercaddie.tech',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
