import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Creator Path App',
  description: 'Visual path mapping for creators, researchers, and educators',
  keywords: ['creator', 'path', 'research', 'planning', 'visualization'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <body className="font-sans">
        <div className="min-h-screen bg-base-100">{children}</div>
      </body>
    </html>
  );
}
