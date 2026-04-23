import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LocalBiz Directory — Find & List Local Businesses',
  description: 'Discover and list local businesses in your community. Browse by name, contact info and more.',
  keywords: 'local business, directory, small business, community',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
