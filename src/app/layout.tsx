// Root layout for the application
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { getInitialContent } from '@/lib/getInitialContent';
import ClientLayout from '@/components/ClientLayout';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Golden Bar & Restaurant',
  description: 'Experience the finest dining and entertainment in town',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Get initial content for SSR
  const content = getInitialContent();

  return (
    <html lang="en">
      <body className={inter.className}>
        <ClientLayout initialContent={content}>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}

